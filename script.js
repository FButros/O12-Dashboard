// ============================================
// DATA STORAGE
// ============================================
let bookingsData = [
    {
        id: 1,
        type: 'karaoke',
        typeName: '🎤 Karaoke - Diamond Package',
        customer: 'Michael Chen',
        phone: '0412 345 678',
        email: 'm.chen@email.com',
        date: 'Saturday, 31 January 2026',
        dateShort: 'Sat, 31 Jan',
        time: '8:00 PM',
        guests: 12,
        deposit: '$429.00',
        addons: 'Decorations, Extra Drinks',
        received: '5 mins ago',
        status: 'pending'
    },
    {
        id: 2,
        type: 'vip',
        typeName: '⭐ VIP Room Request',
        customer: 'Jennifer Wang',
        phone: '0433 987 654',
        email: 'j.wang@email.com',
        date: 'Friday, 6 February 2026',
        dateShort: 'Fri, 6 Feb',
        time: '9:00 PM',
        guests: 28,
        deposit: '$899.00',
        roomPreference: 'VIP888 or VIP666',
        contactTime: '7pm - 9pm',
        received: '18 mins ago',
        status: 'pending'
    },
    {
        id: 3,
        type: 'rooftop',
        typeName: '🏙️ Rooftop Bar',
        customer: 'David Thompson',
        phone: '0421 555 888',
        email: 'd.thompson@email.com',
        date: 'Friday, 30 January 2026',
        dateShort: 'Tonight',
        time: '10:30 PM',
        guests: 6,
        deposit: '$160.00',
        addons: 'Window Seat, Cocktails',
        received: '32 mins ago',
        status: 'pending'
    },
    {
        id: 4,
        type: 'karaoke',
        typeName: '🎤 Karaoke - Signature Package',
        customer: 'Sophie Martinez',
        phone: '0455 123 789',
        email: 's.martinez@email.com',
        date: 'Sunday, 1 February 2026',
        dateShort: 'Sun, 1 Feb',
        time: '7:30 PM',
        guests: 8,
        deposit: '$290.00',
        addons: 'All Night Upgrade',
        received: '1 hour ago',
        status: 'pending'
    },
    {
        id: 5,
        type: 'event',
        typeName: '🎉 Corporate Event',
        customer: 'ABC Technologies',
        phone: '03 9876 5432',
        email: 'events@abctech.com',
        date: 'Friday, 6 February 2026',
        dateShort: 'Fri, 6 Feb',
        time: '6:00 PM',
        guests: 45,
        deposit: '$2,500.00',
        addons: 'Full Venue, Catering, AV Setup',
        received: '2 hours ago',
        status: 'pending'
    }
];

let historyData = [
    {
        ref: 'RTB-X8K2M9',
        type: 'Rooftop Bar',
        customer: 'James Wilson',
        phone: '0411 222 333',
        email: 'j.wilson@email.com',
        date: '30 January 2026',
        time: '8:00 PM - 10:00 PM',
        guests: 4,
        table: 'W2',
        totalSpend: '$280',
        deposit: '$200',
        status: 'Completed'
    },
    {
        ref: 'KAR-P3N7Q1',
        type: 'Karaoke - Signature Package',
        customer: 'Emma Liu',
        phone: '0433 444 555',
        email: 'emma.liu@email.com',
        date: '29 January 2026',
        time: '8:00 PM - 12:00 AM',
        guests: 8,
        room: 'K5 - Medium',
        totalSpend: '$580',
        deposit: '$290',
        status: 'Completed',
        addons: 'Decorations, All Night Upgrade'
    }
];

let calendarEvents = [];

// ============================================
// NAVIGATION
// ============================================
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        
        const page = this.dataset.page;
        if (!page) return;
        
        // Update nav items
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        // Update pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById('page-' + page).classList.add('active');
        
        // Update title
        const titles = {
            'live': 'LIVE VIEW',
            'inbox': 'BOOKING INBOX',
            'history': 'BOOKING HISTORY',
            'calendar': 'CALENDAR',
            'reports': 'REPORTS & ANALYTICS',
            'settings': 'SETTINGS'
        };
        document.getElementById('page-title').textContent = titles[page] || page.toUpperCase();
        
        // Render calendar if navigating to calendar page
        if (page === 'calendar') {
            renderCalendar();
        }
        
        // Refresh inbox if navigating to inbox
        if (page === 'inbox') {
            renderInbox();
        }
        
        // Refresh history if navigating to history
        if (page === 'history') {
            renderHistory();
        }
    });
});

// ============================================
// LIVE VIEW TABS
// ============================================
document.querySelectorAll('.live-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const tabId = this.dataset.tab;
        
        // Update tab buttons
        document.querySelectorAll('.live-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Update tab content
        document.querySelectorAll('.live-tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById('tab-' + tabId).classList.add('active');
    });
});

// ============================================
// LIVE VIEW STATUS FILTERS
// ============================================
let currentLiveFilter = "all";

function setupLiveFilters() {
    document.querySelectorAll('[data-status]').forEach(btn => {
        btn.addEventListener('click', function() {
            const status = this.dataset.status;
            console.log(this.dataset.status)
            currentLiveFilter = "available";
            
            // Update active button
            this.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter table/room slots
            const activeTab = document.querySelector('.live-tab.active').dataset.tab;
            
            filterLiveView(activeTab, status);
        });
    });
}

function filterLiveView(tab, status) {
    const container = document.getElementById('tab-' + tab);
    const slots = container.querySelectorAll('.table-slot, .room-slot');
    
    slots.forEach(slot => {
        if (status === 'all') {
            slot.style.display = '';
        } else {
            if (slot.classList.contains(status)) {
                slot.style.display = '';
            } else {
                slot.style.display = 'none';
            }
        }
    });
}

// ============================================
// INBOX FILTERS
// ============================================
let currentInboxFilter = 'all';
let inboxSearchQuery = '';

function setupInboxFilters() {
    // Filter buttons
    document.querySelectorAll('.inbox-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentInboxFilter = this.dataset.filter;
            
            // Update active button
            this.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            renderInbox();
        });
    });
    
    // Search input
    const searchInput = document.querySelector('.inbox-search input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            inboxSearchQuery = e.target.value.toLowerCase();
            renderInbox();
        });
    }
}

function renderInbox() {
    const pendingBookings = bookingsData.filter(b => b.status === 'pending');
    let filteredBookings = pendingBookings;
    
    // Apply type filter
    if (currentInboxFilter !== 'all') {
        filteredBookings = filteredBookings.filter(b => b.type === currentInboxFilter);
    }
    
    // Apply search filter
    if (inboxSearchQuery) {
        filteredBookings = filteredBookings.filter(b => 
            b.customer.toLowerCase().includes(inboxSearchQuery) ||
            b.phone.includes(inboxSearchQuery) ||
            b.email.toLowerCase().includes(inboxSearchQuery)
        );
    }
    
    // Update filter counts
    const allCount = pendingBookings.length;
    const karaokeCount = pendingBookings.filter(b => b.type === 'karaoke').length;
    const rooftopCount = pendingBookings.filter(b => b.type === 'rooftop').length;
    const vipCount = pendingBookings.filter(b => b.type === 'vip').length;
    const eventCount = pendingBookings.filter(b => b.type === 'event').length;
    
    document.querySelector('[data-filter="all"]').textContent = `All (${allCount})`;
    document.querySelector('[data-filter="karaoke"]').textContent = `Karaoke (${karaokeCount})`;
    document.querySelector('[data-filter="rooftop"]').textContent = `Rooftop (${rooftopCount})`;
    document.querySelector('[data-filter="vip"]').textContent = `VIP (${vipCount})`;
    document.querySelector('[data-filter="event"]').textContent = `Events (${eventCount})`;
    
    // Update inbox badge count
    updateInboxCount(0);
    
    // Render booking cards
    const bookingList = document.querySelector('.booking-list');
    if (!bookingList) return;
    
    bookingList.innerHTML = '';
    
    if (filteredBookings.length === 0) {
        bookingList.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem; color: var(--text-muted);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem; opacity: 0.3;">
                    <path d="M22 12h-6l-2 3h-4l-2-3H2"/>
                    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
                </svg>
                <p>No bookings found matching your criteria</p>
            </div>
        `;
        return;
    }
    
    filteredBookings.forEach(booking => {
        const card = createBookingCard(booking);
        bookingList.appendChild(card);
    });
}

function createBookingCard(booking) {
    const card = document.createElement('div');
    card.className = `booking-card ${booking.type}`;
    card.dataset.bookingId = booking.id;
    
    const isVIP = booking.type === 'vip';
    const extraFields = isVIP ? 
        `<div class="booking-field">
            <span class="booking-field-label">Best Contact Time</span>
            <span class="booking-field-value">${booking.contactTime || 'Anytime'}</span>
        </div>
        <div class="booking-field">
            <span class="booking-field-label">Room Preference</span>
            <span class="booking-field-value">${booking.roomPreference || 'Any Available'}</span>
        </div>` :
        `<div class="booking-field">
            <span class="booking-field-label">Email</span>
            <span class="booking-field-value">${booking.email}</span>
        </div>
        ${booking.addons ? `<div class="booking-field">
            <span class="booking-field-label">Add-ons</span>
            <span class="booking-field-value">${booking.addons}</span>
        </div>` : ''}`;
    
    const acceptLabel = isVIP ? '📞 Call & Confirm' : '✓ Accept';
    const denyLabel = isVIP ? '✕ Decline' : '✕ Deny';
    
    card.innerHTML = `
        <div class="booking-top">
            <span class="booking-type-badge ${booking.type}">${booking.typeName}</span>
            <span class="booking-time-received">Received ${booking.received}</span>
        </div>
        <div class="booking-main">
            <div class="booking-field">
                <span class="booking-field-label">Customer</span>
                <span class="booking-field-value">${booking.customer}</span>
            </div>
            <div class="booking-field">
                <span class="booking-field-label">Phone</span>
                <span class="booking-field-value">${booking.phone}</span>
            </div>
            ${extraFields}
            <div class="booking-field">
                <span class="booking-field-label">Date & Time</span>
                <span class="booking-field-value highlight">${booking.dateShort} • ${booking.time}</span>
            </div>
            <div class="booking-field">
                <span class="booking-field-label">Guests</span>
                <span class="booking-field-value">${booking.guests} people</span>
            </div>
            <div class="booking-field">
                <span class="booking-field-label">Deposit Paid</span>
                <span class="booking-field-value highlight">${booking.deposit}</span>
            </div>
        </div>
        <div class="booking-actions">
            <button class="action-btn accept" onclick="acceptBooking(${booking.id})">${acceptLabel}</button>
            <button class="action-btn deny" onclick="denyBooking(${booking.id})">${denyLabel}</button>
            <button class="action-btn view" onclick="viewBookingDetails(${booking.id})">View Details</button>
        </div>
    `;
    
    return card;
}

// ============================================
// TIME UPDATE
// ============================================
function updateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    };
    document.getElementById('current-time').textContent = now.toLocaleDateString('en-AU', options);
}
updateTime();
setInterval(updateTime, 60000);

// ============================================
// MODAL FUNCTIONS
// ============================================
function showModal(title, content, footer) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    if (footer) {
        document.getElementById('modal-footer').innerHTML = footer;
    }
    document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}

// Close modal on overlay click
document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    const icon = type === 'success' 
        ? '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        : '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    
    toast.innerHTML = `
        ${icon}
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// INBOX FUNCTIONS
// ============================================
function updateInboxCount(change) {
    const pendingCount = bookingsData.filter(b => b.status === 'pending').length;
    const badge = document.getElementById('inbox-count');
    badge.textContent = pendingCount;
    
    if (pendingCount <= 0) {
        badge.style.display = 'none';
    } else {
        badge.style.display = 'block';
        badge.classList.toggle('urgent', pendingCount > 3);
    }
}

function acceptBooking(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (!booking) return;
    
    // Generate reference number
    const typePrefix = booking.type === 'karaoke' ? 'KAR' : 
                      booking.type === 'rooftop' ? 'RTB' : 
                      booking.type === 'vip' ? 'VIP' : 'EVT';
    const randomRef = Math.random().toString(36).substring(2, 8).toUpperCase();
    const ref = `${typePrefix}-${randomRef}`;
    
    // Move to history
    booking.status = 'confirmed';
    const historyEntry = {
        ref: ref,
        type: booking.typeName.replace(/[🎤🏙️⭐🎉]/g, '').trim(),
        customer: booking.customer,
        phone: booking.phone,
        email: booking.email,
        date: booking.date,
        time: booking.time,
        guests: booking.guests,
        totalSpend: booking.deposit,
        deposit: booking.deposit,
        status: 'Confirmed',
        addons: booking.addons
    };
    
    if (booking.roomPreference) {
        historyEntry.room = booking.roomPreference.split(' ')[0];
    }
    
    historyData.unshift(historyEntry);
    
    // Add to calendar
    calendarEvents.push({
        id: Date.now(),
        title: `${booking.customer} - ${booking.typeName}`,
        date: parseDateString(booking.date),
        time: booking.time,
        type: booking.type,
        guests: booking.guests
    });
    
    showToast('success', 'Booking Confirmed', 'Confirmation email sent to customer');
    
    // Remove booking card with animation
    const card = document.querySelector(`[data-booking-id="${id}"]`);
    if (card) {
        card.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            renderInbox();
        }, 300);
    }
}

function denyBooking(id) {
    showModal('Decline Booking', `
        <div style="text-align: center; padding: 1rem 0;">
            <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Are you sure you want to decline this booking?</p>
            <div style="text-align: left;">
                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Reason (optional)</label>
                <textarea id="deny-reason" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-family: inherit; resize: none;" rows="3" placeholder="Enter reason for declining..."></textarea>
            </div>
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Cancel</button>
        <button class="modal-btn primary" style="background: var(--danger);" onclick="confirmDeny(${id})">Decline Booking</button>
    `);
}

function confirmDeny(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (booking) {
        booking.status = 'declined';
    }
    
    closeModal();
    showToast('error', 'Booking Declined', 'Customer has been notified via email');
    
    // Remove booking card with animation
    const card = document.querySelector(`[data-booking-id="${id}"]`);
    if (card) {
        card.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            renderInbox();
        }, 300);
    }
}

function viewBookingDetails(id) {
    const booking = bookingsData.find(b => b.id === id);
    if (!booking) return;
    
    const extraDetails = booking.roomPreference ? 
        `<div class="detail-item">
            <span class="detail-label">Room Preference</span>
            <span class="detail-value">${booking.roomPreference}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Best Contact Time</span>
            <span class="detail-value">${booking.contactTime}</span>
        </div>` :
        booking.addons ? `<div class="detail-item full-width">
            <span class="detail-label">Add-ons</span>
            <span class="detail-value">${booking.addons}</span>
        </div>` : '';
    
    showModal('Booking Details', `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Type</span>
                <span class="detail-value">${booking.typeName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status</span>
                <span class="detail-value">Pending</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Customer</span>
                <span class="detail-value">${booking.customer}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone</span>
                <span class="detail-value">${booking.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email</span>
                <span class="detail-value">${booking.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Date</span>
                <span class="detail-value">${booking.date}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Time</span>
                <span class="detail-value">${booking.time}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Guests</span>
                <span class="detail-value">${booking.guests} people</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Deposit Paid</span>
                <span class="detail-value" style="color: var(--primary); font-weight: 600;">${booking.deposit}</span>
            </div>
            ${extraDetails}
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Close</button>
        <button class="modal-btn primary" onclick="acceptBooking(${id})">Accept Booking</button>
    `);
}

// ============================================
// LIVE VIEW TABLE/ROOM FUNCTIONS
// ============================================
function showTableDetails(tableId) {
    // Find the table element to get its current status
    const tableElement = document.querySelector(`.table-slot[onclick*="${tableId}"]`);
    let currentStatus = 'available';
    
    if (tableElement) {
        if (tableElement.classList.contains('occupied')) currentStatus = 'occupied';
        else if (tableElement.classList.contains('reserved')) currentStatus = 'reserved';
        else if (tableElement.classList.contains('cleaning')) currentStatus = 'cleaning';
    }
    
    const statusLabels = {
        'available': 'Available',
        'occupied': 'Occupied',
        'reserved': 'Reserved',
        'cleaning': 'Cleaning'
    };
    
    const statusColors = {
        'available': 'var(--success)',
        'occupied': 'var(--danger)',
        'reserved': 'var(--warning)',
        'cleaning': 'var(--info)'
    };
    
    showModal(`Table ${tableId}`, `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Table</span>
                <span class="detail-value">${tableId}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Current Status</span>
                <span class="detail-value" style="color: ${statusColors[currentStatus]}; font-weight: 600;">${statusLabels[currentStatus]}</span>
            </div>
        </div>
        <div style="margin-top: 1.5rem;">
            <label style="display: block; margin-bottom: 0.75rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Change Status</label>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                <button class="status-btn ${currentStatus === 'available' ? 'active' : ''}" onclick="changeTableStatus('${tableId}', 'available')" style="padding: 0.75rem; background: ${currentStatus === 'available' ? 'var(--success-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'available' ? 'var(--success)' : 'var(--border)'}; color: ${currentStatus === 'available' ? 'var(--success)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    ✓ Available
                </button>
                <button class="status-btn ${currentStatus === 'occupied' ? 'active' : ''}" onclick="changeTableStatus('${tableId}', 'occupied')" style="padding: 0.75rem; background: ${currentStatus === 'occupied' ? 'var(--danger-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'occupied' ? 'var(--danger)' : 'var(--border)'}; color: ${currentStatus === 'occupied' ? 'var(--danger)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    👥 Occupied
                </button>
                <button class="status-btn ${currentStatus === 'reserved' ? 'active' : ''}" onclick="changeTableStatus('${tableId}', 'reserved')" style="padding: 0.75rem; background: ${currentStatus === 'reserved' ? 'var(--warning-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'reserved' ? 'var(--warning)' : 'var(--border)'}; color: ${currentStatus === 'reserved' ? 'var(--warning)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    📅 Reserved
                </button>
                <button class="status-btn ${currentStatus === 'cleaning' ? 'active' : ''}" onclick="changeTableStatus('${tableId}', 'cleaning')" style="padding: 0.75rem; background: ${currentStatus === 'cleaning' ? 'var(--info-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'cleaning' ? 'var(--info)' : 'var(--border)'}; color: ${currentStatus === 'cleaning' ? 'var(--info)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    🧹 Cleaning
                </button>
            </div>
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Close</button>
    `);
}

function showRoomDetails(roomId) {
    // Find the room element to get its current status
    const roomElement = document.querySelector(`.room-slot[onclick*="${roomId}"]`);
    let currentStatus = 'available';
    if (roomElement) {
        if (roomElement.classList.contains('occupied')) currentStatus = 'occupied';
        else if (roomElement.classList.contains('reserved')) currentStatus = 'reserved';
        else if (roomElement.classList.contains('offline')) currentStatus = 'offline';
    }
    
    const statusLabels = {
        'available': 'Available',
        'occupied': 'In Session',
        'reserved': 'Reserved',
        'offline': 'Offline'
    };
    
    const statusColors = {
        'available': 'var(--success)',
        'occupied': 'var(--danger)',
        'reserved': 'var(--warning)',
        'offline': 'var(--text-muted)'
    };
    
    showModal(`Room ${roomId}`, `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Room</span>
                <span class="detail-value">${roomId}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Current Status</span>
                <span class="detail-value" style="color: ${statusColors[currentStatus]}; font-weight: 600;">${statusLabels[currentStatus]}</span>
            </div>
        </div>
        <div style="margin-top: 1.5rem;">
            <label style="display: block; margin-bottom: 0.75rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Change Status</label>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                <button class="status-btn ${currentStatus === 'available' ? 'active' : ''}" onclick="changeRoomStatus('${roomId}', 'available')" style="padding: 0.75rem; background: ${currentStatus === 'available' ? 'var(--success-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'available' ? 'var(--success)' : 'var(--border)'}; color: ${currentStatus === 'available' ? 'var(--success)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    ✓ Available
                </button>
                <button class="status-btn ${currentStatus === 'occupied' ? 'active' : ''}" onclick="changeRoomStatus('${roomId}', 'occupied')" style="padding: 0.75rem; background: ${currentStatus === 'occupied' ? 'var(--danger-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'occupied' ? 'var(--danger)' : 'var(--border)'}; color: ${currentStatus === 'occupied' ? 'var(--danger)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    🎤 In Session
                </button>
                <button class="status-btn ${currentStatus === 'reserved' ? 'active' : ''}" onclick="changeRoomStatus('${roomId}', 'reserved')" style="padding: 0.75rem; background: ${currentStatus === 'reserved' ? 'var(--warning-bg)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'reserved' ? 'var(--warning)' : 'var(--border)'}; color: ${currentStatus === 'reserved' ? 'var(--warning)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    📅 Reserved
                </button>
                <button class="status-btn ${currentStatus === 'offline' ? 'active' : ''}" onclick="changeRoomStatus('${roomId}', 'offline')" style="padding: 0.75rem; background: ${currentStatus === 'offline' ? 'rgba(122, 122, 122, 0.2)' : 'var(--dark-hover)'}; border: 1px solid ${currentStatus === 'offline' ? 'var(--text-muted)' : 'var(--border)'}; color: ${currentStatus === 'offline' ? 'var(--text-muted)' : 'var(--text)'}; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">
                    ⚠️ Offline
                </button>
            </div>
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Close</button>
    `);
}

function quickBookTable(tableId) {
    closeModal();
    showToast('success', 'Table Reserved', `Table ${tableId} has been reserved`);
}

function quickBookRoom(roomId) {
    closeModal();
    showToast('success', 'Room Reserved', `${roomId} has been reserved`);
}

function closeTable(tableId) {
    closeModal();
    showToast('success', 'Table Closed', `Table ${tableId} marked for cleaning`);
}

function markReady(tableId) {
    closeModal();
    showToast('success', 'Table Ready', `Table ${tableId} is now available`);
}

function endSession(roomId) {
    closeModal();
    showToast('success', 'Session Ended', `${roomId} session has been closed`);
}

function checkIn(roomId) {
    closeModal();
    showToast('success', 'Checked In', `Guests checked into ${roomId}`);
}

// Status change functions
function changeTableStatus(tableId, newStatus) {
    const tableElement = document.querySelector(`.table-slot[onclick*="${tableId}"]`);
    if (!tableElement) return;
    
    // Remove all status classes
    tableElement.classList.remove('available', 'occupied', 'reserved', 'cleaning');
    
    // Add new status class
    tableElement.classList.add(newStatus);
    
    // Close modal
    closeModal();
    
    // Show success toast
    const statusMessages = {
        'available': 'Table is now available',
        'occupied': 'Table marked as occupied',
        'reserved': 'Table marked as reserved',
        'cleaning': 'Table marked for cleaning'
    };
    
    showToast('success', `Table ${tableId} Updated`, statusMessages[newStatus]);
    
    // Update statistics
    updateTerraceStats();
}

function changeRoomStatus(roomId, newStatus) {
    const roomElement = document.querySelector(`.room-slot[onclick*="${roomId}"]`);
    if (!roomElement) return;
    
    // Remove all status classes
    roomElement.classList.remove('available', 'occupied', 'reserved', 'offline');
    
    // Add new status class
    roomElement.classList.add(newStatus);
    
    // Update the visual status indicator
    const statusDot = roomElement.querySelector('.room-status');
    if (statusDot) {
        statusDot.classList.remove('available', 'occupied', 'reserved', 'offline');
        statusDot.classList.add(newStatus);
    }
    
    // Close modal
    closeModal();
    
    // Show success toast
    const statusMessages = {
        'available': 'Room is now available',
        'occupied': 'Room is now in session',
        'reserved': 'Room marked as reserved',
        'offline': 'Room marked as offline'
    };
    
    showToast('success', `Room ${roomId} Updated`, statusMessages[newStatus]);
    
    // Update statistics
    updateKaraokeStats();
}

function updateTerraceStats() {
    const tables = document.querySelectorAll('#tab-rooftop .table-slot');
    let occupied = 0;
    let available = 0;
    let reserved = 0;
    let cleaning = 0;
    
    tables.forEach(table => {
        if (table.classList.contains('occupied')) occupied++;
        else if (table.classList.contains('available')) available++;
        else if (table.classList.contains('reserved')) reserved++;
        else if (table.classList.contains('cleaning')) cleaning++;
    });
    
    // Update the stats display
    const statsContainer = document.querySelector('#tab-rooftop .live-stats');
    if (statsContainer) {
        const statCards = statsContainer.querySelectorAll('.stat-value');
        if (statCards[0]) statCards[0].textContent = `${occupied}/${tables.length}`;
        if (statCards[3]) statCards[3].textContent = available;
    }
    
    // Update tab status
    const terraceTab = document.querySelector('[data-tab="rooftop"]');
    if (terraceTab) {
        const statusText = terraceTab.querySelector('.live-tab-status');
        if (statusText) {
            statusText.innerHTML = `<span class="status-dot available"></span> ${available} free`;
        }
    }
    
}

function updateKaraokeStats() {
    
    const rooms = document.querySelectorAll('#tab-karaoke .room-slot');
    let occupied = 0;
    let available = 0;
    let reserved = 0;
    let offline = 0;
    
    rooms.forEach(room => {
        if (room.classList.contains('occupied')) occupied++;
        else if (room.classList.contains('available')) available++;
        else if (room.classList.contains('reserved')) reserved++;
        else if (room.classList.contains('offline')) offline++;
    });
    
    // Update the stats display
    const statsContainer = document.querySelector('#tab-karaoke .live-stats');
    if (statsContainer) {
        
        const statCards = statsContainer.querySelectorAll('.stat-value');
        if (statCards[0]) statCards[0].textContent = `${occupied}/${rooms.length}`;
        if (statCards[3]) statCards[3].textContent = available;
    }
    
    // Update tab status
    const karaokeTab = document.querySelector('[data-tab="karaoke"]');
    if (karaokeTab) {
        
        const statusText = karaokeTab.querySelector('.live-tab-status');
        if (statusText) {
            statusText.innerHTML = `<span class="status-dot available"></span> ${available} free`;
            
        }
    }
}

// ============================================
// HISTORY FUNCTIONS
// ============================================
function renderHistory() {
    const historyTable = document.querySelector('.history-table');
    if (!historyTable) return;
    
    // Keep header, replace rows
    const headerRow = historyTable.querySelector('.table-header');
    historyTable.innerHTML = '';
    if (headerRow) {
        historyTable.appendChild(headerRow);
    }
    
    historyData.forEach(entry => {
        const row = document.createElement('div');
        row.className = 'table-row';
        row.onclick = () => showHistoryDetails(entry.ref);
        
        const statusClass = entry.status.toLowerCase().replace(' ', '-');
        row.innerHTML = `
            <span class="table-cell">${entry.ref}</span>
            <span class="table-cell">${entry.customer}</span>
            <span class="table-cell">${entry.type}</span>
            <span class="table-cell">${entry.guests}</span>
            <span class="table-cell">${entry.date.split(' ').slice(0, 2).join(' ')}</span>
            <span class="table-cell">${entry.totalSpend}</span>
            <span class="table-cell"><span class="status-badge ${statusClass}">${entry.status}</span></span>
        `;
        
        historyTable.appendChild(row);
    });
}

function showHistoryDetails(ref) {
    const booking = historyData.find(h => h.ref === ref);
    if (!booking) return;

    showModal('Booking Details - ' + ref, `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Reference</span>
                <span class="detail-value" style="color: var(--primary);">${ref}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status</span>
                <span class="detail-value">${booking.status}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Type</span>
                <span class="detail-value">${booking.type}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Customer</span>
                <span class="detail-value">${booking.customer}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone</span>
                <span class="detail-value">${booking.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email</span>
                <span class="detail-value">${booking.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Date</span>
                <span class="detail-value">${booking.date}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Time</span>
                <span class="detail-value">${booking.time}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Guests</span>
                <span class="detail-value">${booking.guests} people</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">${booking.table ? 'Table' : 'Room'}</span>
                <span class="detail-value">${booking.table || booking.room || 'N/A'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Deposit Paid</span>
                <span class="detail-value">${booking.deposit}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Total Spend</span>
                <span class="detail-value" style="color: var(--primary); font-weight: 600;">${booking.totalSpend}</span>
            </div>
            ${booking.addons ? `
            <div class="detail-item full-width">
                <span class="detail-label">Add-ons</span>
                <span class="detail-value">${booking.addons}</span>
            </div>
            ` : ''}
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Close</button>
        <button class="modal-btn primary" onclick="printReceipt('${ref}')">Print Receipt</button>
    `);
}

function printReceipt(ref) {
    showToast('success', 'Printing', `Receipt for ${ref} sent to printer`);
}

// ============================================
// CALENDAR FUNCTIONS
// ============================================
let currentCalendarDate = new Date();

function parseDateString(dateStr) {
    // Parse dates like "Saturday, 31 January 2026" to Date object
    const months = {
        'January': 0, 'February': 1, 'March': 2, 'April': 3,
        'May': 4, 'June': 5, 'July': 6, 'August': 7,
        'September': 8, 'October': 9, 'November': 10, 'December': 11
    };
    
    const parts = dateStr.split(' ');
    const day = parseInt(parts[1]);
    const month = months[parts[2]];
    const year = parseInt(parts[3]);
    
    return new Date(year, month, day);
}

function renderCalendar() {
    const calendarPage = document.getElementById('page-calendar');
    if (!calendarPage) return;
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Get events for current month
    const monthEvents = calendarEvents.filter(event => {
        const eventDate = event.date;
        return eventDate.getMonth() === month && eventDate.getFullYear() === year;
    });
    
    // Build calendar HTML
    let calendarHTML = `
        <div class="calendar-container">
            <div class="calendar-header">
                <button class="calendar-nav-btn" onclick="previousMonth()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"/>
                    </svg>
                </button>
                <h2 class="calendar-title">${monthNames[month]} ${year}</h2>
                <button class="calendar-nav-btn" onclick="nextMonth()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"/>
                    </svg>
                </button>
            </div>
            
            <div class="calendar-grid">
                <div class="calendar-day-header">Sun</div>
                <div class="calendar-day-header">Mon</div>
                <div class="calendar-day-header">Tue</div>
                <div class="calendar-day-header">Wed</div>
                <div class="calendar-day-header">Thu</div>
                <div class="calendar-day-header">Fri</div>
                <div class="calendar-day-header">Sat</div>
    `;
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }
    
    // Add days of month
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const currentDate = new Date(year, month, day);
        const isToday = currentDate.toDateString() === today.toDateString();
        const dayEvents = monthEvents.filter(event => event.date.getDate() === day);
        
        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="showDayDetails(${year}, ${month}, ${day})">
                <div class="calendar-day-number">${day}</div>
                <div class="calendar-day-events">
        `;
        
        dayEvents.forEach(event => {
            const typeClass = event.type || 'default';
            calendarHTML += `
                <div class="calendar-event ${typeClass}" title="${event.title}">
                    <span class="calendar-event-time">${event.time}</span>
                    <span class="calendar-event-title">${event.title}</span>
                </div>
            `;
        });
        
        calendarHTML += `
                </div>
            </div>
        `;
    }
    
    calendarHTML += `
            </div>
            
            <div class="calendar-legend">
                <div class="calendar-legend-item">
                    <span class="calendar-legend-dot karaoke"></span>
                    <span>Karaoke</span>
                </div>
                <div class="calendar-legend-item">
                    <span class="calendar-legend-dot rooftop"></span>
                    <span>Rooftop</span>
                </div>
                <div class="calendar-legend-item">
                    <span class="calendar-legend-dot vip"></span>
                    <span>VIP</span>
                </div>
                <div class="calendar-legend-item">
                    <span class="calendar-legend-dot event"></span>
                    <span>Event</span>
                </div>
            </div>
        </div>
    `;
    
    calendarPage.innerHTML = calendarHTML;
}

function previousMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
}

function showDayDetails(year, month, day) {
    const date = new Date(year, month, day);
    const dayEvents = calendarEvents.filter(event => 
        event.date.toDateString() === date.toDateString()
    );
    
    if (dayEvents.length === 0) {
        showModal('No Bookings', `
            <div style="text-align: center; padding: 2rem;">
                <p style="color: var(--text-muted);">No bookings scheduled for this day</p>
            </div>
        `, `
            <button class="modal-btn secondary" onclick="closeModal()">Close</button>
        `);
        return;
    }
    
    let eventsHTML = '<div style="display: flex; flex-direction: column; gap: 1rem;">';
    dayEvents.forEach(event => {
        eventsHTML += `
            <div class="booking-card ${event.type}">
                <div class="booking-top">
                    <span class="booking-type-badge ${event.type}">${event.title}</span>
                </div>
                <div class="booking-main">
                    <div class="booking-field">
                        <span class="booking-field-label">Time</span>
                        <span class="booking-field-value">${event.time}</span>
                    </div>
                    <div class="booking-field">
                        <span class="booking-field-label">Guests</span>
                        <span class="booking-field-value">${event.guests} people</span>
                    </div>
                </div>
            </div>
        `;
    });
    eventsHTML += '</div>';
    
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    showModal(`Bookings - ${dateStr}`, eventsHTML, `
        <button class="modal-btn secondary" onclick="closeModal()">Close</button>
    `);
}

// ============================================
// HEADER FUNCTIONS
// ============================================
function refreshData() {
    showToast('success', 'Data Refreshed', 'All information is up to date');
}

function showQuickBook() {
    showModal('Quick Book', `
        <div style="margin-bottom: 1.5rem;">
            <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Booking Type</label>
            <select id="quick-book-type" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 1rem;">
                <option value="">Select type...</option>
                <option value="rooftop">Rooftop Bar</option>
                <option value="karaoke">Karaoke Room</option>
                <option value="vip">VIP Room</option>
            </select>
        </div>
        <div style="margin-bottom: 1.5rem;">
            <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Customer Name</label>
            <input type="text" id="quick-book-name" placeholder="Enter customer name" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 1rem;">
        </div>
        <div style="margin-bottom: 1.5rem;">
            <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Phone Number</label>
            <input type="tel" id="quick-book-phone" placeholder="0412 345 678" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 1rem;">
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Number of Guests</label>
                <input type="number" id="quick-book-pax" min="1" placeholder="4" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 1rem;">
            </div>
            <div>
                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Time</label>
                <input type="time" id="quick-book-time" style="width: 100%; padding: 0.75rem; background: var(--dark-hover); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 1rem;">
            </div>
        </div>
    `, `
        <button class="modal-btn secondary" onclick="closeModal()">Cancel</button>
        <button class="modal-btn primary" onclick="confirmQuickBook()">Create Booking</button>
    `);
}

function confirmQuickBook() {
    const type = document.getElementById('quick-book-type').value;
    const name = document.getElementById('quick-book-name').value;
    
    if (!type || !name) {
        showToast('error', 'Missing Information', 'Please fill in all required fields');
        return;
    }
    
    closeModal();
    showToast('success', 'Booking Created', `New ${type} booking for ${name}`);
}

// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initial render
    renderInbox();
    updateInboxCount(0);
    
    // Setup filters
    setupInboxFilters();
    setupLiveFilters();
    const activeTab = document.querySelector('.live-tab.active').dataset.tab;
    
    filterLiveView(activeTab, 'available');
    
            
    console.log('Ocean 12 Dashboard initialized');
});

function handleKaraokeLiveTab(){
   activeTab = document.querySelector('.live-tab.active').dataset.tab;
   if (activeTab ==='rooftop'){
    activeTab = 'karaoke';
     filterLiveView(activeTab, 'available');
   }
    console.log(activeTab);
   
    
}
// ============================================
// MOBILE MENU
// ============================================
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileOverlay = document.getElementById('mobile-overlay');
const sidebar = document.querySelector('.sidebar');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('mobile-open');
        mobileOverlay.classList.toggle('active');
    });
}

if (mobileOverlay) {
    mobileOverlay.addEventListener('click', function() {
        sidebar.classList.remove('mobile-open');
        mobileOverlay.classList.remove('active');
    });
}

// Close mobile menu when navigating
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        if (window.innerWidth <= 640) {
            sidebar.classList.remove('mobile-open');
            mobileOverlay.classList.remove('active');
        }
    });
});