const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let liveCustomers = 247;
let bookings = [];
let orders = [];  
let avgRating = 4.5;

// 🪑 CINEMA TABLE SYSTEM (20 Tables - ADDED!)
let tables = [
    { id: 1, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 2, seats: 4, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 3, seats: 6, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 4, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 5, seats: 4, status: 'occupied', bookedBy: 'Ravi K.', bookingId: 12345 },
    { id: 6, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 7, seats: 6, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 8, seats: 4, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 9, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 10, seats: 4, status: 'occupied', bookedBy: 'Priya S.', bookingId: 12346 },
    { id: 11, seats: 6, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 12, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 13, seats: 4, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 14, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 15, seats: 6, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 16, seats: 4, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 17, seats: 2, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 18, seats: 4, status: 'occupied', bookedBy: 'Amit R.', bookingId: 12347 },
    { id: 19, seats: 6, status: 'vacant', bookedBy: null, bookingId: null },
    { id: 20, seats: 2, status: 'vacant', bookedBy: null, bookingId: null }
];

// 🧾 SIMPLIFIED ORDERS (Per booking) - YOUR ORIGINAL ✅
app.post('/api/bookings', (req, res) => {
    const { name, phone, guests, datetime, tableId } = req.body;
    
    // 🪑 FIND & BOOK TABLE (New feature!)
    let assignedTable = null;
    if (tableId) {
        assignedTable = tables.find(t => t.id == tableId && t.status === 'vacant' && t.seats >= guests);
        if (!assignedTable) {
            return res.status(400).json({ error: `Table ${tableId} not available!` });
        }
    } else {
        // Auto-assign best table
        assignedTable = tables.find(t => t.status === 'vacant' && t.seats >= guests);
        if (!assignedTable) {
            return res.status(400).json({ error: 'No suitable tables available!' });
        }
    }
    
    const booking = {
        id: Date.now(),
        name,
        phone,
        guests: parseInt(guests),
        datetime,
        tableId: assignedTable.id,
        time: new Date().toISOString()
    };
    
    bookings.push(booking);
    liveCustomers += booking.guests;
    
    // 🔥 MARK TABLE OCCUPIED
    assignedTable.status = 'occupied';
    assignedTable.bookedBy = name;
    assignedTable.bookingId = booking.id;
    
    // 🔥 YOUR ORIGINAL AUTO-ORDERS (KEEPING!)
    const menuItems = [
        { name: 'Tandoori Chicken', price: 475 },
        { name: 'Paneer Tikka', price: 360 },
        { name: 'Chilli Chicken', price: 450 },
        { name: 'Naan', price: 60 },
        { name: 'Rice', price: 120 }
    ];
    
    const orderCount = Math.floor(Math.random() * 3) + 2;
    for(let i = 0; i < orderCount; i++) {
        const item = menuItems[Math.floor(Math.random() * menuItems.length)];
        orders.push({
            bookingId: booking.id,
            item: item.name,
            price: item.price,
            time: new Date(Date.now() + i * 1000).toISOString()
        });
    }
    
    console.log(`🎉 ${name} (${guests} guests) booked Table ${assignedTable.id}! Live: ${liveCustomers}`);
    res.json({ 
        message: `✅ Table ${assignedTable.id} booked for ${guests} guests! Live: ${liveCustomers}`, 
        booking,
        tableId: assignedTable.id
    });
});

// 🔥 YOUR ORIGINAL MANUAL ORDERS - UNCHANGED ✅
app.post('/api/orders', (req, res) => {
    const order = {
        id: Date.now(),
        bookingId: req.body.bookingId,
        customerName: req.body.customerName,
        items: req.body.items,
        total: req.body.total,
        time: new Date().toISOString()
    };
    
    orders.push(order);
    console.log(`🍽️ ${order.customerName} ordered: ${order.items.join(', ')} | ₹${order.total}`);
    
    res.json({ message: `✅ Order placed! ₹${order.total}`, order });
});

// 🪑 NEW: LIVE TABLE MAP API
app.get('/api/tables', (req, res) => {
    res.json({
        tables,
        stats: {
            total: tables.length,
            vacant: tables.filter(t => t.status === 'vacant').length,
            occupied: tables.filter(t => t.status === 'occupied').length
        }
    });
});

// 🪑 NEW: FREE TABLE (Manager use)
app.post('/api/tables/:tableId/free', (req, res) => {
    const tableId = parseInt(req.params.tableId);
    const table = tables.find(t => t.id === tableId);
    if (table) {
        table.status = 'vacant';
        table.bookedBy = null;
        table.bookingId = null;
        console.log(`🪑 Table ${tableId} freed by manager`);
        res.json({ message: `Table ${tableId} marked vacant` });
    } else {
        res.status(404).json({ error: 'Table not found' });
    }
});

// 📊 YOUR ORIGINAL FULL ANALYTICS - ENHANCED ✅
app.get('/api/stats', (req, res) => {
    const today = new Date().toDateString();
    
    const todayBookings = bookings.filter(b => new Date(b.time).toDateString() === today);
    const todayOrders = orders.filter(o => new Date(o.time).toDateString() === today);
    
    const revenue = todayOrders.reduce((sum, o) => {
        return sum + (o.price || o.total || 0);
    }, 0);
    
    const itemCounts = {};
    todayOrders.forEach(o => {
        if (o.item) {
            itemCounts[o.item] = (itemCounts[o.item] || 0) + 1;
        } else if (Array.isArray(o.items)) {
            o.items.forEach(item => {
                itemCounts[item] = (itemCounts[item] || 0) + 1;
            });
        }
    });
    const topItem = Object.entries(itemCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'None';
    
    const hourlyOrders = {};
    todayOrders.forEach(o => {
        const hour = new Date(o.time).getHours();
        hourlyOrders[hour] = (hourlyOrders[hour] || 0) + 1;
    });
    const peakHour = Object.entries(hourlyOrders).sort((a,b) => b[1] - a[1])[0];
    const peakTime = peakHour ? `${peakHour[0]}-${peakHour[0]+2} PM` : 'None';
    
    res.json({
        liveCustomers,
        totalToday: todayBookings.reduce((sum, b) => sum + b.guests, 0),
        revenue,
        topItem,
        peakTime,
        avgRating,
        bookingsToday: todayBookings.length,
        ordersToday: todayOrders.length,
        topGuests: Math.max(...todayBookings.map(b => b.guests)) || 0,
        // 🪑 NEW TABLE STATS
        tables: {
            total: tables.length,
            vacant: tables.filter(t => t.status === 'vacant').length,
            occupied: tables.filter(t => t.status === 'occupied').length
        }
    });
});

app.listen(5000, () => console.log('🚀 FULL Analytics + TABLES Server: http://localhost:5000'));