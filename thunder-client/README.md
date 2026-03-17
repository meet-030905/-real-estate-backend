# Real Estate API - Thunder Client Collection

This directory contains Thunder Client collections for easy API testing.

## How to Use

1. **Install Thunder Client** extension in VS Code
2. **Import Collection**:
   - Open Thunder Client sidebar
   - Click "Collections"
   - Click "Menu" (⋮) → "Import"
   - Select `thunder-collection_Real-Estate-API.json`

3. **Set Environment Variables**:
   - Click "Env" tab
   - Create new environment "Local"
   - Add variables:
     ```json
     {
       "baseUrl": "http://localhost:5000",
       "adminToken": "",
       "brokerToken": "",
       "userToken": ""
     }
     ```

4. **Test Workflow**:
   - Start with "Auth" folder → Register/Login
   - Copy tokens from responses
   - Paste tokens into environment variables
   - Test other endpoints

## Collection Structure

```
Real Estate API/
├── 🔐 Auth/
│   ├── Register Admin
│   ├── Register Broker
│   ├── Register User
│   └── Login
├── 🏠 Properties/
│   ├── Get All Properties
│   ├── Get Single Property
│   ├── Create Property (Broker)
│   ├── Update Property (Broker)
│   ├── Delete Property (Broker)
│   └── Get My Properties (Broker)
├── 👑 Admin/
│   ├── Get All Properties
│   ├── Get Pending Properties
│   ├── Approve Property
│   ├── Reject Property
│   ├── Get All Users
│   └── Delete User
└── 👤 User Profile/
    ├── Get Profile
    └── Update Profile
```

## Tips

- Use `{{baseUrl}}` for all API endpoints
- Use `{{adminToken}}`, `{{brokerToken}}`, `{{userToken}}` for authorization
- Check "Tests" tab for automatic token extraction
- Use "Env" dropdown to switch between Local/Production environments
