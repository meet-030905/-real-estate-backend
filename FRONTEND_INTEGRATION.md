# Frontend Integration Guide

Complete guide for connecting your frontend (User/Admin/Broker panels) to this Real Estate Backend.

---

## Table of Contents
1. [Quick Setup](#quick-setup)
2. [Environment Configuration](#environment-configuration)
3. [API Service Setup](#api-service-setup)
4. [Authentication Flow](#authentication-flow)
5. [Code Examples](#code-examples)
6. [Error Handling](#error-handling)

---

## Quick Setup

### Step 1: Configure API Base URL

**Development:**
```javascript
const API_BASE_URL = 'http://localhost:5000';
```

**Production** (after deploying to Render):
```javascript
const API_BASE_URL = 'https://your-app-name.onrender.com';
```

### Step 2: Enable CORS (Already configured in backend)

Backend already has CORS enabled for all origins. In production, you may want to restrict this.

---

## Environment Configuration

### For Next.js / React

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
# or for production
NEXT_PUBLIC_API_URL=https://your-app-name.onrender.com
```

### For Vite / React

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000
# or for production
VITE_API_URL=https://your-app-name.onrender.com
```

---

## API Service Setup

### Create API Service File (`services/api.js`)

```javascript
// services/api.js

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class APIService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Set auth token
  setToken(token) {
    localStorage.setItem('token', token);
  }

  // Remove auth token
  removeToken() {
    localStorage.removeItem('token');
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // GET request
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  // POST request
  async post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  // PUT request
  async put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

export default new APIService();
```

---

## Authentication Flow

### 1. Register User

```javascript
import api from './services/api';

const register = async (userData) => {
  try {
    const response = await api.post('/api/auth/register', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role, // 'user', 'broker', or 'admin'
      phone: userData.phone,
    });

    // Save token
    api.setToken(response.token);
    
    // Save user data to localStorage
    localStorage.setItem('user', JSON.stringify(response.user));

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};
```

### 2. Login

```javascript
const login = async (email, password) => {
  try {
    const response = await api.post('/api/auth/login', {
      email,
      password,
    });

    // Save token
    api.setToken(response.token);
    
    // Save user data
    localStorage.setItem('user', JSON.stringify(response.user));

    return response;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
```

### 3. Logout

```javascript
const logout = () => {
  api.removeToken();
  localStorage.removeItem('user');
  // Redirect to login page
  window.location.href = '/login';
};
```

### 4. Check Authentication

```javascript
const isAuthenticated = () => {
  return !!api.getToken();
};

const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

const getUserRole = () => {
  const user = getCurrentUser();
  return user?.role || null;
};
```

---

## Code Examples

### Example 1: Get All Properties (Public)

```javascript
const getProperties = async (filters = {}) => {
  try {
    // Build query string
    const params = new URLSearchParams();
    
    if (filters.propertyType) params.append('propertyType', filters.propertyType);
    if (filters.city) params.append('city', filters.city);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.bedrooms) params.append('bedrooms', filters.bedrooms);

    const queryString = params.toString();
    const endpoint = queryString 
      ? `/api/properties?${queryString}` 
      : '/api/properties';

    const response = await api.get(endpoint);
    return response.properties;
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
};

// Usage:
const properties = await getProperties({ 
  city: 'Mumbai', 
  propertyType: 'sell',
  minPrice: 1000000,
  maxPrice: 10000000
});
```

### Example 2: Create Property (Broker Only)

```javascript
const createProperty = async (propertyData) => {
  try {
    const response = await api.post('/api/properties', {
      title: propertyData.title,
      description: propertyData.description,
      price: propertyData.price,
      location: {
        address: propertyData.address,
        city: propertyData.city,
        state: propertyData.state,
        pincode: propertyData.pincode,
      },
      propertyType: propertyData.propertyType, // 'sell' or 'rent'
      category: propertyData.category, // 'apartment', 'villa', 'commercial'
      bedrooms: propertyData.bedrooms,
      bathrooms: propertyData.bathrooms,
      area: propertyData.area,
      amenities: propertyData.amenities, // Array of strings
      images: propertyData.images, // Array of image URLs
    });

    return response.property;
  } catch (error) {
    console.error('Error creating property:', error);
    throw error;
  }
};
```

### Example 3: Approve Property (Admin Only)

```javascript
const approveProperty = async (propertyId) => {
  try {
    const response = await api.put(
      `/api/admin/properties/${propertyId}/verify`
    );
    return response.property;
  } catch (error) {
    console.error('Error approving property:', error);
    throw error;
  }
};
```

### Example 4: Get Pending Properties (Admin Only)

```javascript
const getPendingProperties = async () => {
  try {
    const response = await api.get('/api/admin/properties/pending');
    return response.properties;
  } catch (error) {
    console.error('Error fetching pending properties:', error);
    throw error;
  }
};
```

### Example 5: Get Broker's Properties

```javascript
const getMyProperties = async () => {
  try {
    const response = await api.get('/api/properties/broker/my-properties');
    return response.properties;
  } catch (error) {
    console.error('Error fetching my properties:', error);
    throw error;
  }
};
```

---

## Error Handling

### Global Error Handler

```javascript
// utils/errorHandler.js

export const handleAPIError = (error) => {
  if (error.message.includes('401') || error.message.includes('Unauthorized')) {
    // Token expired or invalid
    api.removeToken();
    localStorage.removeItem('user');
    window.location.href = '/login';
    return 'Session expired. Please login again.';
  }

  if (error.message.includes('403') || error.message.includes('Forbidden')) {
    return 'You do not have permission to perform this action.';
  }

  if (error.message.includes('404')) {
    return 'Resource not found.';
  }

  if (error.message.includes('500')) {
    return 'Server error. Please try again later.';
  }

  return error.message || 'An unexpected error occurred.';
};
```

### Usage in Components

```javascript
import { handleAPIError } from './utils/errorHandler';

const MyComponent = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getProperties();
      // Handle success
    } catch (err) {
      const errorMessage = handleAPIError(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {loading && <div>Loading...</div>}
      {/* Your content */}
    </div>
  );
};
```

---

## React Hooks Examples

### useAuth Hook

```javascript
// hooks/useAuth.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    api.setToken(response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
    return response;
  };

  const logout = () => {
    api.removeToken();
    localStorage.removeItem('user');
    setUser(null);
  };

  const register = async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    api.setToken(response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
    return response;
  };

  return { user, loading, login, logout, register };
};
```

### useProperties Hook

```javascript
// hooks/useProperties.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export const useProperties = (filters = {}) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, [JSON.stringify(filters)]);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams(filters);
      const endpoint = `/api/properties?${params.toString()}`;
      const response = await api.get(endpoint);
      setProperties(response.properties);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createProperty = async (propertyData) => {
    const response = await api.post('/api/properties', propertyData);
    setProperties([...properties, response.property]);
    return response.property;
  };

  return { properties, loading, error, createProperty, refetch: fetchProperties };
};
```

---

## Protected Routes

### Example: Protecting Admin Routes

```javascript
// components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;

// Usage:
<Route 
  path="/admin/*" 
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>
```

---

## Complete API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Properties (Public)
- `GET /api/properties` - Get all approved properties
- `GET /api/properties/:id` - Get single property

### Properties (Broker)
- `POST /api/properties` - Create property (requires broker token)
- `PUT /api/properties/:id` - Update property (requires broker token)
- `DELETE /api/properties/:id` - Delete property (requires broker token)
- `GET /api/properties/broker/my-properties` - Get broker's properties

### Admin
- `GET /api/admin/properties` - Get all properties (all statuses)
- `GET /api/admin/properties/pending` - Get pending properties
- `PUT /api/admin/properties/:id/verify` - Approve property
- `PUT /api/admin/properties/:id/reject` - Reject property
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

---

## Response Format

### Success Response
```javascript
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "token": "jwt_token_here" // Only for auth endpoints
}
```

### Error Response
```javascript
{
  "success": false,
  "message": "Error message here"
}
```

---

## Testing Checklist

Before connecting your frontend:

- [ ] Backend server is running
- [ ] You can access `http://localhost:5000` in browser
- [ ] You've tested endpoints with Thunder Client/Postman
- [ ] You have valid tokens for each role (admin, broker, user)
- [ ] CORS is properly configured

---

## Next Steps

1. **Create your frontend panels** (User/Admin/Broker)
2. **Use the API service** from above
3. **Implement authentication** flow
4. **Add protected routes** based on user roles
5. **Deploy both** frontend and backend

---

## Need Help?

Check the following files:
- `API_TESTING.md` - Detailed API examples
- `README.md` - Project overview
- `TROUBLESHOOTING.md` - Common issues

---

**Happy Coding! 🚀**
