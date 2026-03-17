require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Property = require('../models/Property');

// Sample data
const sampleUsers = [
    {
        name: 'Admin User',
        email: 'admin@realestate.com',
        password: 'admin123',
        role: 'admin',
        phone: '9876543210',
    },
    {
        name: 'Rajesh Kumar (Broker)',
        email: 'broker@realestate.com',
        password: 'broker123',
        role: 'broker',
        phone: '9876543211',
    },
    {
        name: 'Priya Sharma (Broker)',
        email: 'broker2@realestate.com',
        password: 'broker123',
        role: 'broker',
        phone: '9876543212',
    },
    {
        name: 'John Doe',
        email: 'user@realestate.com',
        password: 'user123',
        role: 'user',
        phone: '9876543213',
    },
];
const sampleProperties = [
    {
        title: '3BHK Luxury Apartment in Vesu',
        description: 'Modern 3BHK apartment located in the premium Vesu area with excellent connectivity, schools, and malls nearby.',
        price: 8500000,
        location: {
            address: 'A-1203, Sky Luxuria, Vesu',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395007',
        },
        propertyType: 'sell',
        category: 'apartment',
        bedrooms: 3,
        bathrooms: 2,
        area: 1650,
        amenities: ['Parking', 'Lift', 'Gym', 'Security', 'Power Backup', 'Garden'],
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
        ],
        status: 'approved',
    },
    {
        title: '2BHK Flat for Rent in Adajan',
        description: 'Well-maintained 2BHK flat near Adajan Circle, close to markets and schools. Ideal for families.',
        price: 22000,
        location: {
            address: 'B-405, Green Residency, Adajan',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395009',
        },
        propertyType: 'rent',
        category: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        amenities: ['Parking', 'Lift', 'Water Supply', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1560185007-5f0bb1866cab',
        ],
        status: 'approved',
    },
    {
        title: 'Commercial Shop in Ring Road',
        description: 'Prime commercial shop on Ring Road, Surat. Suitable for textile or retail business with heavy footfall.',
        price: 12000000,
        location: {
            address: 'Shop No. 18, Shree Textile Market, Ring Road',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395002',
        },
        propertyType: 'sell',
        category: 'commercial',
        bedrooms: 0,
        bathrooms: 1,
        area: 500,
        amenities: ['24/7 Security', 'Power Backup', 'Water Supply'],
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c',
        ],
        status: 'approved',
    },
    {
        title: '4BHK Villa in Pal',
        description: 'Spacious 4BHK independent villa in Pal area with private garden and parking. Peaceful residential society.',
        price: 18500000,
        location: {
            address: 'Villa No. 12, Royal Palm Society, Pal',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395009',
        },
        propertyType: 'sell',
        category: 'villa',
        bedrooms: 4,
        bathrooms: 4,
        area: 3000,
        amenities: ['Parking', 'Garden', 'Security', 'Power Backup', 'Modular Kitchen'],
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
        ],
        status: 'approved',
    },
    {
        title: 'Office Space for Rent in Udhna',
        description: 'Fully furnished office space in Udhna industrial area, suitable for IT or trading firms.',
        price: 65000,
        location: {
            address: '3rd Floor, Shree Business Center, Udhna',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '394210',
        },
        propertyType: 'rent',
        category: 'commercial',
        bedrooms: 0,
        bathrooms: 2,
        area: 1800,
        amenities: ['Lift', 'Parking', 'AC', 'Power Backup', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72',
        ],
        status: 'approved',
    },
    // NEW PROPERTIES - SOME PENDING FOR TESTING APPROVAL WORKFLOW
    {
        title: '1BHK Compact Flat in Varachha',
        description: 'Affordable 1BHK flat in Varachha area, perfect for students and bachelors. Near VR Mall and railway station.',
        price: 15000,
        location: {
            address: 'C-302, Shyam Residency, Varachha',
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
        status: 'pending', // ← PENDING - Admin needs to approve!
    },
    {
        title: 'Luxury Penthouse in Althan',
        description: 'Premium 4BHK penthouse with terrace garden, private pool, and panoramic city views. Fully furnished.',
        price: 28000000,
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
        area: 3800,
        amenities: ['Parking', 'Lift', 'Gym', 'Swimming Pool', 'Security', 'Power Backup', 'Terrace Garden', 'Private Pool'],
        images: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
        ],
        status: 'pending', // ← PENDING
    },
    {
        title: 'Retail Shop in Katargam',
        description: 'Ground floor retail space in busy Katargam market area. Ideal for garment or electronics shop.',
        price: 75000,
        location: {
            address: 'Shop 12-13, Trade Center, Katargam',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395004',
        },
        propertyType: 'rent',
        category: 'commercial',
        bedrooms: 0,
        bathrooms: 2,
        area: 1800,
        amenities: ['Parking', 'Power Backup', 'Security', 'AC'],
        images: [
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2',
        ],
        status: 'approved',
    },
    {
        title: '3BHK Premium Flat in City Light',
        description: 'Spacious 3BHK in City Light area with modular kitchen, near TGB Mall and restaurants.',
        price: 9200000,
        location: {
            address: 'D-802, Harmony Heights, City Light',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395007',
        },
        propertyType: 'sell',
        category: 'apartment',
        bedrooms: 3,
        bathrooms: 3,
        area: 1850,
        amenities: ['Parking', 'Lift', 'Gym', 'Garden', 'Security', 'Modular Kitchen'],
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
        ],
        status: 'pending', // ← PENDING
    },
    {
        title: 'Budget 2BHK in Jahangirpura',
        description: 'Affordable 2BHK flat in developing Jahangirpura area. Good for first-time buyers.',
        price: 4500000,
        location: {
            address: 'E-201, Shanti Enclave, Jahangirpura',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395005',
        },
        propertyType: 'sell',
        category: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 900,
        amenities: ['Parking', 'Lift', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
        ],
        status: 'approved',
    },
    {
        title: 'Farmhouse in Dumas',
        description: 'Beautiful farmhouse near Dumas beach with large open space, perfect for weekend getaway.',
        price: 12000000,
        location: {
            address: 'Plot 45, Green Valley Farms, Dumas',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395007',
        },
        propertyType: 'sell',
        category: 'villa',
        bedrooms: 3,
        bathrooms: 3,
        area: 5000,
        amenities: ['Parking', 'Garden', 'Security', 'Well', 'Fruit Trees'],
        images: [
            'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde',
        ],
        status: 'pending', // ← PENDING
    },
    {
        title: 'Warehouse Space in Sachin GIDC',
        description: 'Large warehouse in Sachin industrial estate, suitable for manufacturing or storage.',
        price: 120000,
        location: {
            address: 'Plot 23, Phase-2, Sachin GIDC',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '394230',
        },
        propertyType: 'rent',
        category: 'commercial',
        bedrooms: 0,
        bathrooms: 2,
        area: 8000,
        amenities: ['Parking', 'Security', 'Loading Dock', '3-Phase Power'],
        images: [
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d',
        ],
        status: 'approved',
    },
    {
        title: '2BHK Ready-to-Move in Magdalla',
        description: 'Brand new 2BHK flat in Magdalla near beach road. Never occupied, ready to move in.',
        price: 6800000,
        location: {
            address: 'F-503, Ocean View Apartments, Magdalla',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395007',
        },
        propertyType: 'sell',
        category: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 1250,
        amenities: ['Parking', 'Lift', 'Security', 'Power Backup', 'Gym'],
        images: [
            'https://images.unsplash.com/photo-1572120360610-d971b9d7767c',
        ],
        status: 'pending', // ← PENDING
    },
    {
        title: 'Co-Working Office in Ghod Dod Road',
        description: 'Modern co-working space with dedicated cabins and meeting rooms. High-speed internet included.',
        price: 35000,
        location: {
            address: '5th Floor, Business Hub, Ghod Dod Road',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395001',
        },
        propertyType: 'rent',
        category: 'commercial',
        bedrooms: 0,
        bathrooms: 3,
        area: 2500,
        amenities: ['Lift', 'Parking', 'AC', 'Power Backup', 'Security', 'Wi-Fi', 'Cafeteria'],
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c',
        ],
        status: 'approved',
    },
    {
        title: '5BHK Duplex Villa in Piplod',
        description: 'Ultra-luxury duplex villa in premium Piplod location. Private swimming pool and home theater.',
        price: 35000000,
        location: {
            address: 'Villa-7, Royal Gardens, Piplod',
            city: 'Surat',
            state: 'Gujarat',
            pincode: '395007',
        },
        propertyType: 'sell',
        category: 'villa',
        bedrooms: 5,
        bathrooms: 6,
        area: 5500,
        amenities: ['Parking', 'Garden', 'Security', 'Swimming Pool', 'Home Theater', 'Modular Kitchen', 'Power Backup'],
        images: [
            'https://images.unsplash.com/photo-1613977257363-707ba9348227',
        ],
        status: 'pending', // ← PENDING
    },
];

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected for seeding');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

// Seed function
const seedDatabase = async () => {
    try {
        await connectDB();

        console.log('\n🗑️  Clearing existing data...');
        await User.deleteMany({});
        await Property.deleteMany({});
        console.log('✅ Existing data cleared');

        console.log('\n👥 Creating users...');
        const createdUsers = await User.create(sampleUsers);
        console.log(`✅ ${createdUsers.length} users created`);

        // Find broker users to assign properties
        const brokers = createdUsers.filter(user => user.role === 'broker');

        console.log('\n🏠 Creating properties...');
        // Assign properties to brokers
        const propertiesWithBrokers = sampleProperties.map((property, index) => ({
            ...property,
            broker: brokers[index % brokers.length]._id, // Distribute properties among brokers
        }));

        const createdProperties = await Property.create(propertiesWithBrokers);
        console.log(`✅ ${createdProperties.length} properties created`);

        console.log('\n' + '='.repeat(50));
        console.log('🎉 DATABASE SEEDED SUCCESSFULLY!');
        console.log('='.repeat(50));

        console.log('\n📋 CREATED ACCOUNTS:');
        console.log('─'.repeat(50));
        createdUsers.forEach(user => {
            console.log(`${user.role.toUpperCase().padEnd(10)} | ${user.email.padEnd(30)} | ${sampleUsers.find(u => u.email === user.email).password}`);
        });

        console.log('\n🏘️  CREATED PROPERTIES:');
        console.log('─'.repeat(50));
        createdProperties.forEach((property, index) => {
            const broker = brokers.find(b => b._id.equals(property.broker));
            console.log(`${(index + 1)}. ${property.title}`);
            console.log(`   📍 ${property.location.city} | ₹${property.price.toLocaleString()} | ${property.propertyType}`);
            console.log(`   👤 Broker: ${broker.name}`);
        });

        console.log('\n' + '='.repeat(50));
        console.log('💡 NEXT STEPS:');
        console.log('─'.repeat(50));
        console.log('1. Start your server: npm start');
        console.log('2. Test login with any account above');
        console.log('3. Use API_TESTING.md for testing endpoints');
        console.log('='.repeat(50) + '\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder
seedDatabase();
