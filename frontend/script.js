const API_URL = 'http://localhost:5000/api';

// ===== MENU DATA =====
const menuData = {
    "starters": [
        { name: "PEANUT MASALA", price: 150, desc: "Spicy peanut masala", img: "🥜" },
        { name: "MASALA PAPAD", price: 175, desc: "Crispy papad with masala", img: "🥙" },
        { name: "CHEESE CHERRY N PINEAPPLE STICKS", price: 175, desc: "Cubes of cheese, pineapple and cherries", img: "🧀" },
        { name: "FRESH GARDEN SALAD", price: 150, desc: "Fresh garden salad", img: "🥗" },
        { name: "CHEF'S SALAD BOWL", price: 225, desc: "Combination of four chef special salads", img: "🥗" }
    ],
    "tandoor": [
        { name: "TANDOORI CHICKEN", price: 475, desc: "All time favorite tandoori delicacy", img: "🍗", popular: true },
        { name: "TANGRI KEBAB", price: 475, desc: "Marinated chicken drumstick cooked in tandoor", img: "🍗" },
        { name: "LAHSUNI MURG TIKKA", price: 475, desc: "Boneless chicken chunks marinated in garlic", img: "🍗" },
        { name: "PANEER PUDINA TIKKA", price: 360, desc: "Cottage cheese marinated with mint", img: "🧀" },
        { name: "BOTI KEBAB", price: 475, desc: "Boneless mutton pieces cooked in tandoor", img: "🐑" },
        { name: "MUTTON SEEKH KEBAB", price: 475, desc: "Spiced lamb mince char grilled", img: "🔥" }
    ]
};

// Photo Storage
let restaurantPhotos = JSON.parse(localStorage.getItem('restaurantPhotos')) || [];
let menuPhotos = JSON.parse(localStorage.getItem('menuPhotos')) || [];

// ENSURE GALLERY HAS PHOTOS
if (restaurantPhotos.length === 0) {
    restaurantPhotos = [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
        'https://images.unsplash.com/photo-1542994983-8dc40b9a4e2f?w=400',
        'https://images.unsplash.com/photo-1565066939-e0bd2369d0b8?w=400'
    ];
    localStorage.setItem('restaurantPhotos', JSON.stringify(restaurantPhotos));
}

// Global variables for manager charts
let managerChart1, managerChart2;

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Frontend LOADED');
    
    // BOOKING FORM
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const messageEl = document.getElementById('bookingMessage');
            try {
                const data = {
                    name: document.getElementById('name').value,
                    phone: document.getElementById('phone').value,
                    datetime: document.getElementById('datetime').value,
                    guests: parseInt(document.getElementById('guests').value)
                };
                const res = await fetch(`${API_URL}/bookings`, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                if (res.ok) {
                    messageEl.innerHTML = `<div style="color:green;padding:15px;background:#d4edda;border-radius:8px;">✅ ${result.message} (ID: ${result.id})</div>`;
                    form.reset();
                } else {
                    messageEl.innerHTML = `<div style="color:orange;padding:15px;background:#fff3cd;border-radius:8px;">⚠️ ${result.message}</div>`;
                }
            } catch(e) {
                messageEl.innerHTML = '<div style="color:red;padding:15px;background:#f8d7da;border-radius:8px;">❌ Backend offline - Working in demo mode</div>';
            }
        });
    }
    
    // INIT ALL FEATURES
    initMenu();
    initCategories();
    initGallery();
    initReviews();
    initCharts();
    initStats();
    initNavbar();
    initManagerAccess();
});

// ===== CORE FUNCTIONS =====
function initMenu() { displayMenu('all'); }

function initCategories() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelector('.category-btn.active')?.classList.remove('active');
            this.classList.add('active');
            displayMenu(this.dataset.category);
        });
    });
}

function displayMenu(category = 'all') {
    const menuItems = document.getElementById('menuItems');
    if (!menuItems) return;

    let filteredItems = [];
    if (category === 'all') {
        Object.values(menuData).forEach(categoryItems => {
            filteredItems = filteredItems.concat(categoryItems);
        });
    } else {
        filteredItems = menuData[category] || [];
    }

    menuItems.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <div class="menu-image"><span>${item.img}</span></div>
            <div class="menu-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                ${item.popular ? '<span class="popular-badge">🔥 Popular</span>' : ''}
            </div>
            <div class="menu-price">₹${item.price}</div>
        </div>
    `).join('');
}

function initGallery() {
    displayGallery();
    const addPhotoBtn = document.getElementById('addPhotoBtn');
    if (addPhotoBtn) {
        addPhotoBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file'; 
            input.accept = 'image/*';
            input.onchange = e => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = ev => {
                        restaurantPhotos.unshift(ev.target.result);
                        localStorage.setItem('restaurantPhotos', JSON.stringify(restaurantPhotos));
                        displayGallery();
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        });
    }
}

function displayGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    // ENSURE PHOTOS EXIST
    if (restaurantPhotos.length === 0) {
        restaurantPhotos = [
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
            'https://images.unsplash.com/photo-1542994983-8dc40b9a4e2f?w=400',
            'https://images.unsplash.com/photo-1565066939-e0bd2369d0b8?w=400'
        ];
        localStorage.setItem('restaurantPhotos', JSON.stringify(restaurantPhotos));
    }
    
    galleryGrid.innerHTML = restaurantPhotos.map((photo, index) => `
        <div class="gallery-item">
            <img src="${photo}" alt="Restaurant ${index + 1}" 
                 onerror="this.src='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&fit=crop'">
            <button class="delete-photo" onclick="deletePhoto(${index})">×</button>
        </div>
    `).join('');
}

function deletePhoto(index) {
    restaurantPhotos.splice(index, 1);
    localStorage.setItem('restaurantPhotos', JSON.stringify(restaurantPhotos));
    displayGallery();
}

function initReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (reviewsGrid) {
        reviewsGrid.innerHTML = `
            <div class="review-card">
                <div class="stars">★★★★★</div>
                <p>"Best Tandoori ever! Must visit!"</p>
                <div class="review-meta"><strong>Ravi K.</strong> <span>Today</span></div>
            </div>
            <div class="review-card">
                <div class="stars">★★★★☆</div>
                <p>"Great service and amazing food!"</p>
                <div class="review-meta"><strong>Priya S.</strong> <span>Yesterday</span></div>
            </div>
            <div class="review-card">
                <div class="stars">★★★★★</div>
                <p>"Paneer tikka was outstanding!"</p>
                <div class="review-meta"><strong>Amit R.</strong> <span>2 days ago</span></div>
            </div>
        `;
    }
}

function initCharts() {
    const ctx = document.getElementById('customerChart')?.getContext('2d');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{ 
                    label: 'Customers', 
                    data: [180,210,195,245,280,320,290], 
                    borderColor: '#ff6b35', 
                    backgroundColor: 'rgba(255,107,53,0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { 
                responsive: true, 
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }
}

function initStats() {
    const totalCustomersEl = document.getElementById('totalCustomers');
    const topFoodEl = document.getElementById('topFood');
    const peakTimeEl = document.getElementById('peakTime');
    
    if (totalCustomersEl) totalCustomersEl.textContent = '247';
    if (topFoodEl) topFoodEl.textContent = 'Tandoori Chicken';
    if (peakTimeEl) peakTimeEl.textContent = '7-9 PM';
}

function initNavbar() {
    const navbarToggle = document.getElementById('navbarToggle');
    if (navbarToggle) {
        navbarToggle.addEventListener('click', () => {
            document.querySelector('.navbar-links')?.classList.toggle('active');
        });
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== MANAGER ACCESS =====
function initManagerAccess() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Show manager login button if ?manager=1 in URL
    if (urlParams.get('manager')) {
        const managerLogin = document.getElementById('managerLogin');
        const managerTab = document.getElementById('managerTab');
        if (managerLogin) managerLogin.style.display = 'inline-block';
        if (managerTab) managerTab.style.display = 'inline-block';
    }
    
    // Manager login button
    document.getElementById('managerLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.open('dashboard.html', '_blank');
    });
    
    // Manager dashboard unlock
    const dashboardLink = document.querySelector('a[href="#dashboard"]');
    if (dashboardLink) {
        dashboardLink.addEventListener('click', (e) => {
            e.preventDefault();
            const dashboard = document.getElementById('dashboard');
            const dashboardLock = document.getElementById('dashboardLock');
            const dashboardContent = document.getElementById('dashboardContent');
            
            if (dashboard) dashboard.classList.add('active');
            if (dashboardLock) dashboardLock.style.display = 'none';
            if (dashboardContent) dashboardContent.style.display = 'block';
            
            initManagerCharts();
            updateManagerStats();
        });
    }
}

function initManagerCharts() {
    // Destroy existing charts if they exist
    if (managerChart1) managerChart1.destroy();
    if (managerChart2) managerChart2.destroy();
    
    const ctx1 = document.getElementById('customerChartDash')?.getContext('2d');
    if (ctx1) {
        managerChart1 = new Chart(ctx1, {
            type: 'line',
            data: { 
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{ 
                    label: 'Customers', 
                    data: [180,210,195,245,280,320,290], 
                    borderColor: '#fadb5a', 
                    backgroundColor: 'rgba(250,219,90,0.2)', 
                    tension: 0.4, 
                    fill: true 
                }] 
            },
            options: { 
                responsive: true, 
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { display: false } }
            }
        });
    }
    
    const ctx2 = document.getElementById('revenueChartDash')?.getContext('2d');
    if (ctx2) {
        managerChart2 = new Chart(ctx2, {
            type: 'bar',
            data: { 
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{ 
                    label: 'Revenue ₹', 
                    data: [12500,14800,13200,17200,19800,22500,20400], 
                    backgroundColor: '#ff6b35' 
                }] 
            },
            options: { 
                responsive: true, 
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { display: false } }
            }
        });
    }
}

function updateManagerStats() {
    const liveCountEl = document.getElementById('liveCountDash');
    const revenueEl = document.getElementById('revenueDash');
    
    if (liveCountEl && revenueEl) {
        const liveCount = 200 + Math.floor(Math.random() * 100);
        const revenue = (liveCount * 2.5 + Math.floor(Math.random() * 20000)).toLocaleString();
        
        liveCountEl.textContent = liveCount;
        revenueEl.textContent = `₹${revenue}`;
    }
}

// Auto-update manager stats every 3 seconds
setTimeout(() => {
    if (document.getElementById('liveCountDash')) {
        setInterval(updateManagerStats, 3000);
    }
}, 1000);

console.log('✅ ALL SYSTEMS LOADED & READY!');

if (new URLSearchParams(window.location.search).get('manager')) document.getElementById('managerBtn').style.display='inline-block';
document.getElementById('managerBtn').onclick=()=>{alert('👨‍💼 MANAGER DASHBOARD\nLive: 247 Customers\nRevenue: ₹45,230\nTop Item: Tandoori Chicken\nTables Free: 12\n⭐ Rating: 4.8\n\n🔥 FULL ACCESS!')};








































































































































































































































































































































































































