# Adding More Properties to Seeder

## Quick Guide to Add More Surat Properties

### Method 1: Add to Seeder File

1. **Open**: `d:\real-estate-backend\seeders\seedData.js`

2. **Find the `sampleProperties` array** (around line 37)

3. **Add new property objects** before the closing `]` (before line 144)

### Example - Add More Surat Properties:

```javascript
{
    title: '1BHK Apartment in Varachha',
    description: 'Compact 1BHK perfect for students or working professionals near VR Mall.',
    price: 15000,
    location: {
        address: '201, Shyam Residency, Varachha',
        city: 'Surat',
        state: 'Gujarat',
        pincode: '395006',
    },
    propertyType: 'rent',
    category: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    amenities: ['Parking', 'Water Supply', 'Security'],
    images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    ],
    status: 'approved',
},
{
    title: 'Luxury Penthouse in Althan',
    description: 'Premium penthouse with terrace garden and city views.',
    price: 25000000,
    location: {
        address: 'Penthouse-1, Sky Heights, Althan',
        city: 'Surat',
        state: 'Gujarat',
        pincode: '395017',
    },
    propertyType: 'sell',
    category: 'apartment',
    bedrooms: 4,
    bathrooms: 4,
    area: 3500,
    amenities: ['Parking', 'Lift', 'Gym', 'Swimming Pool', 'Security', 'Power Backup', 'Terrace Garden'],
    images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    ],
    status: 'approved',
},
{
    title: 'Commercial Space in Katargam',
    description: 'Ground floor commercial space ideal for showroom or retail.',
    price: 80000,
    location: {
        address: 'Shop 5-6, Trade Center, Katargam',
        city: 'Surat',
        state: 'Gujarat',
        pincode: '395004',
    },
    propertyType: 'rent',
    category: 'commercial',
    bedrooms: 0,
    bathrooms: 2,
    area: 2000,
    amenities: ['Parking', 'Power Backup', 'Security', 'AC'],
    images: [
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2',
    ],
    status: 'approved',
},
```

4. **Re-run the seeder**:

```cmd
cd d:\real-estate-backend
npm run seed
```

**Warning**: This will **delete all existing data** and replace with the new seeded data!

---

## Method 2: Use Broker Panel (Recommended)

1. Start servers: `START.bat`
2. Login as broker: http://localhost:3000/login
3. Click "Add New Property"
4. Fill form and submit

**Advantage**: Keeps existing data!

---

## More Surat Areas to Use:

Popular Surat localities you can use:
- **Vesu** - Premium residential
- **Adajan** - Developing area
- **Pal** - Upscale villas
- **Althan** - Commercial hub
- **Varachha** - Central location
- **Katargam** - Mix of residential/commercial
- **Udhna** - Industrial area
- **City Light** - Shopping district
- **Palanpur** - Textile market area
- **Athwa** - Established residential

---

## Property Type Ideas:

- 1BHK apartments for students/bachelors
- 2BHK for small families
- 3BHK luxury apartments
- 4BHK penthouses
- Independent villas
- Commercial shops
- Office spaces
- Warehouse spaces
- Plots/Land

---

**Pro Tip**: Use the Broker panel to add properties one by one - this way you test your application and don't lose existing data!
