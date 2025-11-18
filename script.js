// Load Navigation from separate file
async function loadNavigation() {
    try {
        const response = await fetch('navigation.html');
        const html = await response.text();
        document.getElementById('navbar-container').innerHTML = html;
        
        // Initialize Bootstrap navigation after loading
        initializeNavigation();
        
        // Check auth status and initialize auth handlers after navigation is loaded
        checkAuthStatus();
        initAuth();
    } catch (error) {
        console.error('Error loading navigation:', error);
        // Fallback navigation if file can't be loaded
        document.getElementById('navbar-container').innerHTML = `
            <nav class="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
                <div class="container">
                    <a class="navbar-brand d-flex align-items-center" href="#home">
                        <span class="logo-icon me-2" style="font-size: 2rem;">🌱</span>
                        <span class="logo-text fw-bold" style="color: #2d5016; font-family: 'Playfair Display', serif;">Green Haven</span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav ms-auto">
                            <li class="nav-item"><a class="nav-link" href="#home">Home</a></li>
                            <li class="nav-item"><a class="nav-link" href="#trending">Trending</a></li>
                            <li class="nav-item"><a class="nav-link" href="#gallery">Gallery</a></li>
                            <li class="nav-item"><a class="nav-link" href="#services">Services</a></li>
                            <li class="nav-item"><a class="nav-link" href="#about">About Us</a></li>
                            <li class="nav-item"><a class="nav-link" href="#contact">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        `;
        initializeNavigation();
        checkAuthStatus();
        initAuth();
    }
}

// Initialize Navigation
function initializeNavigation() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 76; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navCollapse = document.querySelector('.navbar-collapse');
                if (navCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Three.js 3D Plant/Seed Visualization
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function initThreeJS() {
    const container = document.getElementById('threejs-container');
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 2, 5);

    const renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x8fbc5a, 1);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x6b9f3d, 0.8);
    pointLight.position.set(-5, 3, -5);
    scene.add(pointLight);

    // Create a 3D plant/seed structure
    const group = new THREE.Group();

    // Seed (base)
    const seedGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const seedMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x7a5a3a,
        shininess: 100
    });
    const seed = new THREE.Mesh(seedGeometry, seedMaterial);
    seed.position.y = 0;
    group.add(seed);

    // Stem
    const stemGeometry = new THREE.CylinderGeometry(0.05, 0.08, 1.5, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x4a7c2a,
        shininess: 50
    });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 0.75;
    group.add(stem);

    // Leaves
    const leafGeometry = new THREE.ConeGeometry(0.3, 0.8, 4);
    const leafMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x6b9f3d,
        shininess: 80,
        side: THREE.DoubleSide
    });

    // Leaf 1
    const leaf1 = new THREE.Mesh(leafGeometry, leafMaterial);
    leaf1.position.set(0.4, 1.2, 0);
    leaf1.rotation.z = -0.5;
    leaf1.rotation.y = 0.3;
    group.add(leaf1);

    // Leaf 2
    const leaf2 = new THREE.Mesh(leafGeometry, leafMaterial);
    leaf2.position.set(-0.4, 1.2, 0);
    leaf2.rotation.z = 0.5;
    leaf2.rotation.y = -0.3;
    group.add(leaf2);

    // Leaf 3
    const leaf3 = new THREE.Mesh(leafGeometry, leafMaterial);
    leaf3.position.set(0, 1.4, 0.4);
    leaf3.rotation.x = 0.5;
    group.add(leaf3);

    // Leaf 4
    const leaf4 = new THREE.Mesh(leafGeometry, leafMaterial);
    leaf4.position.set(0, 1.4, -0.4);
    leaf4.rotation.x = -0.5;
    group.add(leaf4);

    // Small buds/flowers
    const budGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const budMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xffd700,
        shininess: 100
    });
    
    for (let i = 0; i < 3; i++) {
        const bud = new THREE.Mesh(budGeometry, budMaterial);
        const angle = (i / 3) * Math.PI * 2;
        bud.position.set(
            Math.cos(angle) * 0.3,
            1.5,
            Math.sin(angle) * 0.3
        );
        group.add(bud);
    }

    scene.add(group);

    // Particles (seeds floating)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 50;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: 0x8b6f47,
        transparent: true,
        opacity: 0.6
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1;
    controls.minDistance = 3;
    controls.maxDistance = 8;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        // Rotate the plant group
        group.rotation.y += 0.005;

        // Animate leaves
        leaf1.rotation.y += 0.01;
        leaf2.rotation.y -= 0.01;
        leaf3.rotation.x += 0.008;
        leaf4.rotation.x -= 0.008;

        // Animate particles
        particles.rotation.y += 0.001;

        // Pulse the seed
        seed.scale.y = 1 + Math.sin(Date.now() * 0.003) * 0.1;

        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Form Submissions
document.addEventListener('DOMContentLoaded', () => {
    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Newsletter Form
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing to our newsletter!');
            form.reset();
        });
    });

    // Initialize cart (auth is initialized in loadNavigation)
    initCart();
});

// Authentication System
function initAuth() {
    // Check if user is logged in
    checkAuthStatus();
    
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if (loginUser(email, password)) {
                const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                loginModal.hide();
                showNotification('Login successful! Welcome back!', 'success');
                updateNavAfterLogin();
            } else {
                showNotification('Invalid email or password. Please try again.', 'error');
            }
        });
    }
    
    // Signup Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match!', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters!', 'error');
                return;
            }
            
            if (signupUser(name, email, phone, password)) {
                const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
                signupModal.hide();
                showNotification('Account created successfully! You are now logged in.', 'success');
                updateNavAfterLogin();
            } else {
                showNotification('Email already exists! Please login instead.', 'error');
            }
        });
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Close dropdown menu first
            const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('userDropdown'));
            if (dropdown) {
                dropdown.hide();
            }
            // Then logout
            logoutUser();
            showNotification('You have been logged out successfully.', 'success');
        });
    }
    
    // My Profile
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showProfileModal();
            // Close dropdown menu
            const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('userDropdown'));
            if (dropdown) {
                dropdown.hide();
            }
        });
    }
    
    // My Orders
    const ordersBtn = document.getElementById('ordersBtn');
    if (ordersBtn) {
        ordersBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showOrdersModal();
            // Close dropdown menu
            const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('userDropdown'));
            if (dropdown) {
                dropdown.hide();
            }
        });
    }
}

// User Management Functions
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('nurseryUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        const session = {
            userId: user.id,
            name: user.name,
            email: user.email,
            loginTime: Date.now()
        };
        localStorage.setItem('nurserySession', JSON.stringify(session));
        return true;
    }
    return false;
}

function signupUser(name, email, phone, password) {
    const users = JSON.parse(localStorage.getItem('nurseryUsers') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        return false;
    }
    
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        phone: phone,
        password: password,
        createdAt: Date.now()
    };
    
    users.push(newUser);
    localStorage.setItem('nurseryUsers', JSON.stringify(users));
    
    // Auto login after signup
    const session = {
        userId: newUser.id,
        name: newUser.name,
        email: newUser.email,
        loginTime: Date.now()
    };
    localStorage.setItem('nurserySession', JSON.stringify(session));
    
    return true;
}

function logoutUser() {
    localStorage.removeItem('nurserySession');
    updateNavAfterLogout();
    updateCartBadge();
}

function checkAuthStatus() {
    const session = JSON.parse(localStorage.getItem('nurserySession') || 'null');
    if (session) {
        updateNavAfterLogin();
    } else {
        updateNavAfterLogout();
    }
}

function isLoggedIn() {
    return localStorage.getItem('nurserySession') !== null;
}

function getCurrentUser() {
    const session = JSON.parse(localStorage.getItem('nurserySession') || 'null');
    return session;
}

function updateNavAfterLogin() {
    const user = getCurrentUser();
    if (user) {
        document.getElementById('loginNavItem')?.classList.add('d-none');
        document.getElementById('userNavItem')?.classList.remove('d-none');
        const userNameEl = document.getElementById('userName');
        if (userNameEl) {
            userNameEl.textContent = user.name.split(' ')[0];
        }
    }
}

function updateNavAfterLogout() {
    document.getElementById('loginNavItem')?.classList.remove('d-none');
    document.getElementById('userNavItem')?.classList.add('d-none');
}

function showProfileModal() {
    const user = getCurrentUser();
    if (!user) {
        showNotification('Please login to view your profile.', 'error');
        return;
    }
    
    // Get user details from localStorage
    const users = JSON.parse(localStorage.getItem('nurseryUsers') || '[]');
    const userDetails = users.find(u => u.id === user.userId);
    
    if (userDetails) {
        // Update modal content
        document.getElementById('profileName').textContent = userDetails.name;
        document.getElementById('profileEmail').textContent = userDetails.email;
        document.getElementById('profileEmailDetail').textContent = userDetails.email;
        document.getElementById('profilePhone').textContent = userDetails.phone || 'Not provided';
        
        // Calculate account age
        const accountAge = Math.floor((Date.now() - userDetails.createdAt) / (1000 * 60 * 60 * 24));
        document.getElementById('profileAccountAge').textContent = `${accountAge} ${accountAge === 1 ? 'day' : 'days'}`;
        
        // Get user's order count
        const orders = JSON.parse(localStorage.getItem('nurseryOrders') || '[]');
        const userOrders = orders.filter(order => order.userId === user.userId);
        const totalSpent = userOrders.reduce((sum, order) => sum + (order.total || 0), 0);
        
        // Update additional stats if elements exist
        const profileStats = document.getElementById('profileStats');
        if (profileStats) {
            profileStats.innerHTML = `
                <div class="row text-center mt-3">
                    <div class="col-6">
                        <div class="fw-bold text-success" style="font-size: 1.5rem;">${userOrders.length}</div>
                        <small class="text-muted">Total Orders</small>
                    </div>
                    <div class="col-6">
                        <div class="fw-bold text-success" style="font-size: 1.5rem;">₹${totalSpent.toFixed(2)}</div>
                        <small class="text-muted">Total Spent</small>
                    </div>
                </div>
            `;
        }
    } else {
        // Fallback to session data if user details not found
        document.getElementById('profileName').textContent = user.name || 'User';
        document.getElementById('profileEmail').textContent = user.email || 'Not available';
        document.getElementById('profileEmailDetail').textContent = user.email || 'Not available';
        document.getElementById('profilePhone').textContent = 'Not provided';
        document.getElementById('profileAccountAge').textContent = 'Recently joined';
    }
    
    // Show modal
    const profileModal = new bootstrap.Modal(document.getElementById('profileModal'));
    profileModal.show();
}

function showOrdersModal() {
    const user = getCurrentUser();
    if (!user) {
        showNotification('Please login to view your orders.', 'error');
        return;
    }
    
    // Get orders from localStorage
    const orders = JSON.parse(localStorage.getItem('nurseryOrders') || '[]');
    const userOrders = orders.filter(order => order.userId === user.userId);
    
    const ordersContainer = document.getElementById('ordersList');
    ordersContainer.innerHTML = '';
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-bag-x" style="font-size: 3rem; color: #ccc;"></i>
                <p class="text-muted mt-3">No orders found. Start shopping to see your orders here!</p>
                <a href="#gallery" class="btn btn-success rounded-pill mt-3" onclick="document.getElementById('ordersModal').querySelector('.btn-close').click();">
                    <i class="bi bi-cart-plus me-2"></i>Start Shopping
                </a>
            </div>
        `;
    } else {
        userOrders.reverse().forEach((order, index) => {
            // Fix: Use order.id or order.date (as stored in proceedToCheckout)
            const orderId = order.id || order.orderId || `ORD-${Date.now()}`;
            const orderDate = order.date ? new Date(order.date) : (order.orderDate ? new Date(order.orderDate) : new Date());
            
            const formattedDate = orderDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            // Build items list
            let itemsList = '';
            if (order.items && order.items.length > 0) {
                itemsList = '<ul class="list-unstyled mb-2">';
                order.items.forEach(item => {
                    itemsList += `<li class="small text-muted">• ${item.name || item.title || 'Item'} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}</li>`;
                });
                itemsList += '</ul>';
            }
            
            const orderCard = document.createElement('div');
            orderCard.className = 'card mb-3 border';
            orderCard.innerHTML = `
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h6 class="fw-bold mb-1">Order #${orderId}</h6>
                            <small class="text-muted">${formattedDate}</small>
                        </div>
                        <span class="badge ${order.status === 'Pending' ? 'bg-warning' : order.status === 'Cancelled' ? 'bg-danger' : 'bg-success'}">${order.status || 'Completed'}</span>
                    </div>
                    <div class="mb-2">
                        <strong>Items (${order.items ? order.items.length : 0}):</strong>
                        ${itemsList || '<p class="text-muted small mb-0">No items listed</p>'}
                    </div>
                    <div class="mb-2">
                        <strong>Total Amount:</strong> <span class="text-success fw-bold">₹${order.total ? order.total.toFixed(2) : '0.00'}</span>
                    </div>
                    ${order.shippingAddress ? `
                    <div class="mb-0">
                        <strong>Shipping Address:</strong><br>
                        <small class="text-muted">${order.shippingAddress}</small>
                    </div>
                    ` : ''}
                </div>
            `;
            ordersContainer.appendChild(orderCard);
        });
    }
    
    // Show modal
    const ordersModal = new bootstrap.Modal(document.getElementById('ordersModal'));
    ordersModal.show();
}

// Cart System
function initCart() {
    updateCartBadge();
    updateCartDisplay();
    
    // Update cart when modal is opened
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.addEventListener('show.bs.modal', () => {
            updateCartDisplay();
        });
    }
    
    // Add to Cart buttons
    document.querySelectorAll('.btn-success').forEach(btn => {
        if (btn.textContent.includes('Add to Cart')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Check if user is logged in
                if (!isLoggedIn()) {
                    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
                    loginModal.show();
                    showNotification('Please login to add items to cart', 'info');
                    return;
                }
                
                const plantCard = this.closest('.carousel-item') || this.closest('.plant-details');
                const plantName = plantCard.querySelector('h3')?.textContent || 'Plant';
                const priceText = plantCard.querySelector('.text-success.fw-bold')?.textContent || '₹0';
                const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
                
                addToCart(plantName, price);
            });
        }
    });
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (!isLoggedIn()) {
                const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
                loginModal.show();
                showNotification('Please login to proceed with checkout', 'info');
                return;
            }
            
            const cart = getCart();
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'info');
                return;
            }
            
            proceedToCheckout();
        });
    }
}

function getCart() {
    return JSON.parse(localStorage.getItem('nurseryCart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('nurseryCart', JSON.stringify(cart));
}

function addToCart(name, price) {
    const cart = getCart();
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now().toString(),
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    saveCart(cart);
    updateCartBadge();
    updateCartDisplay();
    showNotification(`${name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    const cart = getCart();
    const filteredCart = cart.filter(item => item.id !== itemId);
    saveCart(filteredCart);
    updateCartBadge();
    updateCartDisplay();
    showNotification('Item removed from cart', 'success');
}

function updateCartQuantity(itemId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
            updateCartDisplay();
        }
    }
}

function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

function updateCartDisplay() {
    const cart = getCart();
    const cartItems = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-cart-x" style="font-size: 3rem; color: #ccc;"></i>
                <p class="text-muted mt-3">Your cart is empty</p>
                <a href="#trending" class="btn btn-success rounded-pill mt-2" data-bs-dismiss="modal">Start Shopping</a>
            </div>
        `;
        if (cartSubtotal) cartSubtotal.textContent = '₹0';
        if (cartTotal) cartTotal.textContent = '₹0';
        return;
    }
    
    let subtotal = 0;
    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="cart-item d-flex align-items-center mb-3 pb-3 border-bottom">
                <div class="flex-grow-1">
                    <h6 class="mb-1 fw-bold">${item.name}</h6>
                    <p class="mb-0 text-muted">₹${item.price.toLocaleString()} each</p>
                </div>
                <div class="d-flex align-items-center me-3">
                    <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span class="mx-3 fw-bold">${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
                <div class="text-end me-3">
                    <span class="fw-bold">₹${itemTotal.toLocaleString()}</span>
                </div>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${item.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    if (cartSubtotal) cartSubtotal.textContent = `₹${subtotal.toLocaleString()}`;
    if (cartTotal) cartTotal.textContent = `₹${subtotal.toLocaleString()}`;
}

function proceedToCheckout() {
    const cart = getCart();
    const user = getCurrentUser();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Create order with consistent field names
    const order = {
        id: Date.now().toString(),
        orderId: `ORD-${Date.now()}`,
        userId: user.userId,
        userName: user.name,
        items: cart.map(item => ({
            name: item.name || item.title || 'Product',
            price: item.price,
            quantity: item.quantity
        })),
        total: total,
        date: new Date().toISOString(),
        orderDate: new Date().toISOString(),
        status: 'Pending',
        shippingAddress: null // Can be added later if you have a checkout form
    };
    
    // Save order
    const orders = JSON.parse(localStorage.getItem('nurseryOrders') || '[]');
    orders.push(order);
    localStorage.setItem('nurseryOrders', JSON.stringify(orders));
    
    // Clear cart
    saveCart([]);
    updateCartBadge();
    updateCartDisplay();
    
    // Close cart modal
    const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
    cartModal.hide();
    
    // Show success message
    showNotification(`Order placed successfully! Order ID: ${order.id}`, 'success');
    
    // In a real application, you would redirect to payment gateway here
    setTimeout(() => {
        alert(`Thank you for your order, ${user.name}!\n\nOrder Total: ₹${total.toLocaleString()}\nOrder ID: ${order.id}\n\nWe will contact you soon for delivery details.`);
    }, 500);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'info'} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        min-width: 300px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Make functions available globally for onclick handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.gallery-card, .service-card').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});

// Three.js 3D Plant Pot with Growing Plants
function initPlantPot() {
    const container = document.getElementById('plant-pot-container');
    if (!container) return;

    // Ensure container has proper dimensions before initializing
    const ensureDimensions = () => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            // Force layout calculation
            container.style.display = 'block';
            container.style.width = container.style.width || '100%';
            container.style.height = container.style.height || '750px';
            return false;
        }
        return true;
    };

    // Wait for container to have dimensions
    if (!ensureDimensions()) {
        // Use requestAnimationFrame to wait for layout
        requestAnimationFrame(() => {
            if (ensureDimensions()) {
                initializePlantPot(container);
            } else {
                // Fallback: use setTimeout
                setTimeout(() => initializePlantPot(container), 100);
            }
        });
        return;
    }

    initializePlantPot(container);
}

function initializePlantPot(container) {
    // Get actual dimensions - ensure we have valid dimensions
    let width = container.clientWidth || container.offsetWidth;
    let height = container.clientHeight || container.offsetHeight;
    
    // Fallback to CSS values if dimensions are still 0
    if (width === 0 || height === 0) {
        const computedStyle = window.getComputedStyle(container);
        width = parseInt(computedStyle.width) || 525;
        height = parseInt(computedStyle.height) || 490;
        // Set explicit dimensions
        container.style.width = width + 'px';
        container.style.height = height + 'px';
    }

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        50,
        width / height,
        0.1,
        1000
    );
    camera.position.set(0, 2, 8);
    camera.lookAt(0, 1, 0);

    const renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear container before appending
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    
    // Store references for resize handler
    container._threeScene = scene;
    container._threeCamera = camera;
    container._threeRenderer = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x8fbc5a, 0.5);
    pointLight.position.set(-5, 5, -5);
    scene.add(pointLight);

    // Create plant pot (terracotta/brown)
    const potGroup = new THREE.Group();

    // Pot body (truncated cone)
    const potGeometry = new THREE.CylinderGeometry(1.2, 0.8, 1.5, 32);
    const potMaterial = new THREE.MeshPhongMaterial({
        color: 0xa67c52,
        shininess: 30
    });
    const pot = new THREE.Mesh(potGeometry, potMaterial);
    pot.position.y = 0.75;
    potGroup.add(pot);

    // Pot rim
    const rimGeometry = new THREE.TorusGeometry(1.2, 0.1, 16, 32);
    const rimMaterial = new THREE.MeshPhongMaterial({
        color: 0x8b6f47,
        shininess: 50
    });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.position.y = 1.5;
    rim.rotation.x = Math.PI / 2;
    potGroup.add(rim);

    // Soil in the pot
    const soilGeometry = new THREE.CylinderGeometry(1.15, 1.15, 0.2, 32);
    const soilMaterial = new THREE.MeshPhongMaterial({
        color: 0x6b4e3d,
        shininess: 10
    });
    const soil = new THREE.Mesh(soilGeometry, soilMaterial);
    soil.position.y = 1.4;
    potGroup.add(soil);

    scene.add(potGroup);

    // Plants growing from the pot
    const plants = [];
    const plantConfigs = [
        { x: -0.4, z: 0.3, scale: 1.2, color: 0x6b9f3d },
        { x: 0.4, z: -0.2, scale: 1.0, color: 0x4a7c2a },
        { x: 0.0, z: 0.4, scale: 0.9, color: 0x5a7c4a },
        { x: -0.3, z: -0.3, scale: 1.1, color: 0x6b9f3d },
        { x: 0.3, z: 0.2, scale: 0.8, color: 0x4a7c2a },
    ];

    plantConfigs.forEach((config, index) => {
        const plantGroup = new THREE.Group();
        
        // Stem
        const stemGeometry = new THREE.CylinderGeometry(0.05, 0.06, 1.5 + Math.random() * 0.5, 8);
        const stemMaterial = new THREE.MeshPhongMaterial({ 
            color: config.color,
            shininess: 40
        });
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);
        stem.position.y = 0.75;
        plantGroup.add(stem);

        // Leaves (multiple layers)
        const leafGeometry = new THREE.ConeGeometry(0.15, 0.4, 4);
        const leafMaterial = new THREE.MeshPhongMaterial({ 
            color: config.color,
            side: THREE.DoubleSide,
            shininess: 60
        });

        // Bottom leaves
        for (let i = 0; i < 4; i++) {
            const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
            const angle = (i / 4) * Math.PI * 2;
            leaf.position.set(
                Math.cos(angle) * 0.2,
                1.0,
                Math.sin(angle) * 0.2
            );
            leaf.rotation.z = angle;
            leaf.rotation.x = -0.3;
            plantGroup.add(leaf);
        }

        // Middle leaves
        for (let i = 0; i < 4; i++) {
            const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
            const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
            leaf.position.set(
                Math.cos(angle) * 0.25,
                1.5,
                Math.sin(angle) * 0.25
            );
            leaf.rotation.z = angle;
            leaf.rotation.x = -0.2;
            plantGroup.add(leaf);
        }

        // Top leaves
        for (let i = 0; i < 3; i++) {
            const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
            const angle = (i / 3) * Math.PI * 2;
            leaf.position.set(
                Math.cos(angle) * 0.15,
                2.0,
                Math.sin(angle) * 0.15
            );
            leaf.rotation.z = angle;
            leaf.rotation.x = 0.1;
            plantGroup.add(leaf);
        }

        // Flowers/buds on some plants
        if (index % 2 === 0) {
            const budGeometry = new THREE.SphereGeometry(0.08, 8, 8);
            const budMaterial = new THREE.MeshPhongMaterial({ 
                color: 0xffd700,
                shininess: 100
            });
            const bud = new THREE.Mesh(budGeometry, budMaterial);
            bud.position.y = 2.2;
            plantGroup.add(bud);
        }

        plantGroup.position.set(config.x, 0, config.z);
        plantGroup.scale.setScalar(config.scale);
        plantGroup.userData.baseScale = config.scale;
        plantGroup.userData.baseX = config.x;
        plantGroup.userData.baseZ = config.z;
        
        plants.push({
            group: plantGroup,
            growth: Math.random() * 0.3,
            swaySpeed: 0.001 + Math.random() * 0.002,
            swayAmount: 0.1 + Math.random() * 0.1
        });
        scene.add(plantGroup);
    });

    // Seeds floating around the pot
    const seeds = [];
    const seedGeometry = new THREE.SphereGeometry(0.06, 8, 8);
    const seedMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x7a5a3a,
        shininess: 100
    });

    for (let i = 0; i < 12; i++) {
        const seed = new THREE.Mesh(seedGeometry, seedMaterial);
        const angle = (i / 12) * Math.PI * 2;
        const radius = 2.5 + Math.random() * 1;
        const height = 1 + Math.random() * 2;
        seed.position.set(
            Math.cos(angle) * radius,
            height,
            Math.sin(angle) * radius
        );
        
        seeds.push({
            mesh: seed,
            baseAngle: angle,
            radius: radius,
            height: height,
            speed: 0.008 + Math.random() * 0.015,
            floatSpeed: 0.001 + Math.random() * 0.002,
            rotationSpeed: 0.01 + Math.random() * 0.02
        });
        scene.add(seed);
    }

    // Small particles (soil/dust)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 40;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 1.5 + Math.random() * 2;
        const height = 0.5 + Math.random() * 3;
        posArray[i] = Math.cos(angle) * radius;
        posArray[i + 1] = height;
        posArray[i + 2] = Math.sin(angle) * radius;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x8b6f47,
        transparent: true,
        opacity: 0.5
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Auto-rotate pot slowly
    let rotationSpeed = 0.002;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        // Rotate pot slowly
        potGroup.rotation.y += rotationSpeed;

        // Animate plants growing and swaying
        plants.forEach((plant, index) => {
            plant.growth += 0.003;
            const growthFactor = Math.min(1, plant.growth);
            const scale = (0.2 + growthFactor * 0.8) * plant.group.userData.baseScale;
            plant.group.scale.setScalar(scale);
            
            // Sway plants naturally
            const sway = Math.sin(Date.now() * plant.swaySpeed + index) * plant.swayAmount;
            plant.group.rotation.z = sway;
            plant.group.rotation.x = Math.sin(Date.now() * plant.swaySpeed * 0.7 + index) * 0.05;
            
            // Slight position movement
            plant.group.position.x = plant.group.userData.baseX + Math.sin(Date.now() * plant.swaySpeed * 0.5) * 0.03;
            plant.group.position.z = plant.group.userData.baseZ + Math.cos(Date.now() * plant.swaySpeed * 0.5) * 0.03;
        });

        // Animate seeds floating
        seeds.forEach((seed, index) => {
            seed.baseAngle += seed.speed;
            const floatOffset = Math.sin(Date.now() * seed.floatSpeed + index) * 0.4;
            seed.mesh.position.x = Math.cos(seed.baseAngle) * seed.radius;
            seed.mesh.position.y = seed.height + floatOffset;
            seed.mesh.position.z = Math.sin(seed.baseAngle) * seed.radius;
            seed.mesh.rotation.y += seed.rotationSpeed;
            seed.mesh.rotation.x += seed.rotationSpeed * 0.5;
        });

        // Rotate particles
        particles.rotation.y += 0.001;

        renderer.render(scene, camera);
    }
    animate();

    // Handle window resize
    const handleResize = () => {
        const newWidth = container.clientWidth || container.offsetWidth || 525;
        const newHeight = container.clientHeight || container.offsetHeight || 490;
        
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Store resize handler for cleanup if needed
    container._resizeHandler = handleResize;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadNavigation();
    
    // Initialize Three.js after a short delay to ensure container is ready
    setTimeout(() => {
        initThreeJS();
        initPlantPot();
    }, 500);
});

// Carousel auto-play enhancement
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('#trendingPlantsCarousel');
    if (carousel) {
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true,
            pause: 'hover'
        });
    }
});
