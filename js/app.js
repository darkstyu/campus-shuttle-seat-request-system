/* ==========================================================================
   Campus Shuttle Seat Request System — Application Logic
   ========================================================================== */

const DB_KEYS = {
    routes: 'shuttle_routes_v2',
    slots: 'shuttle_slots_v2',
    bookings: 'shuttle_bookings_v2',
    counter: 'shuttle_counter_v2',
    theme: 'shuttle_theme'
};

function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function getRelativeISO(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

const DEFAULT_ROUTES = [
    {
        id: 'R001',
        name: 'Main Campus Express',
        from: 'North Gate',
        to: 'South Campus',
        stops: ['Central Library', 'Student Union', 'Engineering Quad', 'Science Park']
    },
    {
        id: 'R002',
        name: 'Hostel Connector',
        from: 'West Residence Hall',
        to: 'Academic Block A',
        stops: ['East Residence', 'Dining Commons', 'Registrar Hall']
    },
    {
        id: 'R003',
        name: 'Transit Hub Link',
        from: 'Main Gate Terminal',
        to: 'Central Metro Station',
        stops: ['Sports Arena', 'Faculty Quarters']
    },
    {
        id: 'R004',
        name: 'Research & Athletics Loop',
        from: 'Academic Block B',
        to: 'Athletics Complex',
        stops: ['Auditorium', 'Innovation Lab', 'Indoor Stadium']
    }
];

const DEFAULT_SLOTS = [
    { id: 'S001', routeId: 'R001', depart: '07:30', arrive: '07:55', totalSeats: 24, baseOccupied: 16, isPeak: true },
    { id: 'S002', routeId: 'R001', depart: '08:30', arrive: '08:55', totalSeats: 24, baseOccupied: 21, isPeak: true },
    { id: 'S003', routeId: 'R001', depart: '10:15', arrive: '10:40', totalSeats: 24, baseOccupied: 8,  isPeak: false },
    { id: 'S004', routeId: 'R001', depart: '13:15', arrive: '13:40', totalSeats: 24, baseOccupied: 11, isPeak: false },
    { id: 'S005', routeId: 'R001', depart: '17:15', arrive: '17:40', totalSeats: 24, baseOccupied: 20, isPeak: true },

    { id: 'S006', routeId: 'R002', depart: '07:15', arrive: '07:35', totalSeats: 20, baseOccupied: 15, isPeak: true },
    { id: 'S007', routeId: 'R002', depart: '08:15', arrive: '08:35', totalSeats: 20, baseOccupied: 20, isPeak: true },
    { id: 'S008', routeId: 'R002', depart: '12:00', arrive: '12:20', totalSeats: 20, baseOccupied: 6,  isPeak: false },
    { id: 'S009', routeId: 'R002', depart: '16:45', arrive: '17:05', totalSeats: 20, baseOccupied: 17, isPeak: true },
    { id: 'S010', routeId: 'R002', depart: '19:30', arrive: '19:50', totalSeats: 20, baseOccupied: 9,  isPeak: false },

    { id: 'S011', routeId: 'R003', depart: '09:00', arrive: '09:35', totalSeats: 32, baseOccupied: 14, isPeak: false },
    { id: 'S012', routeId: 'R003', depart: '14:00', arrive: '14:35', totalSeats: 32, baseOccupied: 10, isPeak: false },
    { id: 'S013', routeId: 'R003', depart: '18:00', arrive: '18:35', totalSeats: 32, baseOccupied: 27, isPeak: true },

    { id: 'S014', routeId: 'R004', depart: '06:30', arrive: '06:50', totalSeats: 16, baseOccupied: 10, isPeak: false },
    { id: 'S015', routeId: 'R004', depart: '15:00', arrive: '15:20', totalSeats: 16, baseOccupied: 4,  isPeak: false },
    { id: 'S016', routeId: 'R004', depart: '17:45', arrive: '18:05', totalSeats: 16, baseOccupied: 13, isPeak: true }
];

function createDefaultBookings() {
    const today = getTodayISO();
    const tomorrow = getRelativeISO(1);
    const now = Date.now();
    return [
        {
            id: 'BK001',
            studentName: 'Aarav Sharma',
            studentId: 'STU-2026-014',
            email: 'aarav.sharma@university.edu',
            phone: '9876543210',
            routeId: 'R001',
            slotId: 'S001',
            seatLabel: '5A',
            travelDate: today,
            notes: '',
            status: 'confirmed',
            bookedAt: new Date(now - 28 * 60000).toISOString()
        },
        {
            id: 'BK002',
            studentName: 'Meera Krishnan',
            studentId: 'STU-2026-045',
            email: 'meera.k@university.edu',
            phone: '9876543211',
            routeId: 'R002',
            slotId: 'S006',
            seatLabel: '4D',
            travelDate: today,
            notes: 'Front-row wheelchair boarding',
            status: 'pending',
            bookedAt: new Date(now - 64 * 60000).toISOString()
        },
        {
            id: 'BK003',
            studentName: 'Rohan Verma',
            studentId: 'STU-2026-078',
            email: 'rohan.v@university.edu',
            phone: '9876543212',
            routeId: 'R003',
            slotId: 'S013',
            seatLabel: '7C',
            travelDate: tomorrow,
            notes: '',
            status: 'confirmed',
            bookedAt: new Date(now - 140 * 60000).toISOString()
        },
        {
            id: 'BK004',
            studentName: 'Ananya Nair',
            studentId: 'STU-2026-102',
            email: 'ananya.n@university.edu',
            phone: '',
            routeId: 'R001',
            slotId: 'S005',
            seatLabel: '6B',
            travelDate: today,
            notes: '',
            status: 'cancelled',
            bookedAt: new Date(now - 260 * 60000).toISOString()
        },
        {
            id: 'BK005',
            studentName: 'Kabir Malhotra',
            studentId: 'STU-2026-056',
            email: 'kabir.m@university.edu',
            phone: '9876543215',
            routeId: 'R004',
            slotId: 'S016',
            seatLabel: '4A',
            travelDate: today,
            notes: 'Carrying track equipment bag',
            status: 'pending',
            bookedAt: new Date(now - 380 * 60000).toISOString()
        }
    ];
}

// ==================== STORAGE ====================

function loadData(key, fallbackFactory) {
    const stored = localStorage.getItem(key);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            // Fall through to seed
        }
    }
    const seed = typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory;
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getNextBookingId() {
    let counter = parseInt(localStorage.getItem(DB_KEYS.counter) || '5', 10);
    counter += 1;
    localStorage.setItem(DB_KEYS.counter, String(counter));
    return 'BK' + String(counter).padStart(3, '0');
}

function getNextId(list, prefix) {
    const nums = list.map(item => parseInt(item.id.replace(prefix, ''), 10) || 0);
    const next = Math.max(...nums, 0) + 1;
    return prefix + String(next).padStart(3, '0');
}

// ==================== STATE ====================

let routes = loadData(DB_KEYS.routes, DEFAULT_ROUTES);
let slots = loadData(DB_KEYS.slots, DEFAULT_SLOTS);
let bookings = loadData(DB_KEYS.bookings, createDefaultBookings);

let routeTimeFilter = 'all';
let bookingStatusFilter = 'all';
let selectedSeatLabel = '';
let lastFocusedElement = null;
let heroEntered = false;

// ==================== SEAT OCCUPANCY HELPERS ====================

function seatLabelFromIndex(index) {
    const cols = ['A', 'B', 'C', 'D'];
    const row = Math.floor(index / 4) + 1;
    const col = cols[index % 4];
    return `${row}${col}`;
}

function getSlotOccupancy(slot, travelDate = getTodayISO()) {
    const activeForDate = bookings.filter(
        b => b.slotId === slot.id && b.travelDate === travelDate && b.status !== 'cancelled'
    );
    // Base occupied reflects standing shuttle load for today; future dates reflect active requests + lighter baseline
    const isToday = travelDate === getTodayISO();
    const baseline = isToday ? (slot.baseOccupied || 0) : Math.floor((slot.baseOccupied || 0) * 0.4);
    const occupiedSet = new Set();

    // Deterministically occupy first N seats minus any specifically seeded booking seats so seat numbers stay stable
    const maxBase = Math.min(baseline, slot.totalSeats);
    for (let i = 0; i < maxBase; i++) {
        occupiedSet.add(seatLabelFromIndex(i));
    }
    activeForDate.forEach(b => {
        if (b.seatLabel) occupiedSet.add(b.seatLabel);
    });

    const bookedCount = Math.min(occupiedSet.size, slot.totalSeats);
    const availableCount = Math.max(0, slot.totalSeats - bookedCount);
    return { occupiedSet, bookedCount, availableCount };
}

// ==================== NAVIGATION ====================

function navigateTo(pageName) {
    document.querySelectorAll('.nav-links li').forEach(li => {
        const isActive = li.dataset.page === pageName;
        li.classList.toggle('active', isActive);
        const link = li.querySelector('a');
        if (link) {
            if (isActive) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        }
    });

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) targetPage.classList.add('active');

    const titles = {
        dashboard: 'Dashboard',
        routes: 'Routes & Schedules',
        book: 'Book a Seat',
        mybookings: 'My Bookings',
        admin: 'Dispatch Admin'
    };
    document.getElementById('pageTitle').textContent = titles[pageName] || 'Dashboard';

    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'auto' });
    refreshPage(pageName);
    updatePendingBadge();
}

function refreshPage(pageName) {
    switch (pageName) {
        case 'dashboard': renderDashboard(); break;
        case 'routes':
            renderRoutes();
            syncPillNav(document.getElementById('routeTimePillNav'), true);
            break;
        case 'book': populateBookingForm(); break;
        case 'mybookings':
            renderMyBookings();
            syncPillNav(document.getElementById('bookingStatusPillNav'), true);
            break;
        case 'admin': renderAdmin(); break;
    }
}

function updatePendingBadge() {
    const count = bookings.filter(b => b.status === 'pending').length;
    const badge = document.getElementById('navPendingCount');
    if (badge) badge.textContent = String(count);
}

// ==================== THEME ====================

function initTheme() {
    const saved = localStorage.getItem(DB_KEYS.theme) || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);

    document.getElementById('themeToggle').addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(DB_KEYS.theme, next);
        updateThemeIcon(next);
    });
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeIcon');
    const btn = document.getElementById('themeToggle');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

// ==================== MOBILE SIDEBAR ====================

const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
let sidebarOverlay;

function initSidebar() {
    sidebarOverlay = document.createElement('div');
    sidebarOverlay.className = 'sidebar-overlay';
    document.body.appendChild(sidebarOverlay);

    menuToggle.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
}

function toggleSidebar() {
    const opening = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', opening);
    sidebarOverlay.classList.toggle('show', opening);
    menuToggle.setAttribute('aria-expanded', String(opening));
}

function closeSidebar() {
    sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
}

// ==================== REACTBITS: PILLNAV WITH CLIP-PATH INK ====================

function initPillNav(navEl, onChange) {
    if (!navEl) return;
    const buttons = Array.from(navEl.querySelectorAll('.pill-nav__item'));

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            syncPillNav(navEl);
            onChange(btn.dataset.value);
        });

        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const dir = e.key === 'ArrowRight' ? 1 : -1;
                const nextIdx = (index + dir + buttons.length) % buttons.length;
                buttons[nextIdx].focus();
                buttons[nextIdx].click();
            }
        });
    });

    syncPillNav(navEl, true);
}

function syncPillNav(navEl, instant = false) {
    if (!navEl) return;
    const activeBtn = navEl.querySelector('.pill-nav__item.active');
    if (!activeBtn) return;

    if (instant) {
        navEl.classList.add('pill-nav--instant');
    }

    const navRect = navEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (navRect.width === 0 || btnRect.width === 0) {
        navEl.classList.remove('pill-nav--instant');
        return;
    }

    const left = btnRect.left - navRect.left;
    const width = btnRect.width;
    const innerWidth = Math.max(1, navRect.width - 8);
    const clipLeft = Math.max(0, left - 4);
    const clipRight = Math.max(0, innerWidth - (clipLeft + width));

    navEl.style.setProperty('--glider-x', `${left}px`);
    navEl.style.setProperty('--glider-w', `${width}px`);
    navEl.style.setProperty('--clip-l', `${clipLeft}px`);
    navEl.style.setProperty('--clip-r', `${clipRight}px`);

    if (instant) {
        void navEl.offsetHeight;
        navEl.classList.remove('pill-nav--instant');
    }
}

// ==================== REACTBITS: SPOTLIGHT BORDER TRACKING ====================

function initSpotlightCards() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.addEventListener('pointermove', (e) => {
        const cards = document.querySelectorAll('.spotlight-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const within = e.clientX >= rect.left - 80 && e.clientX <= rect.right + 80 &&
                           e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80;
            if (!within) return;
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    }, { passive: true });
}

// ==================== REACTBITS: HERO SPLIT-WORD ENTRANCE ====================

function runHeroEntrance() {
    if (heroEntered) return;
    heroEntered = true;
    const headline = document.querySelector('.dispatch-headline');
    if (!headline) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const words = headline.textContent.trim().split(/\s+/);
    headline.innerHTML = words.map((word, idx) =>
        `<span class="word-mask"><span class="word-inner" style="--wd:${idx * 45}ms">${word}</span></span>`
    ).join(' ');
}

// ==================== REACTBITS: COUNT-UP (TABULAR-NUMS) ====================

function animateCounter(el, target) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = String(target);
        return;
    }
    const start = parseInt(el.textContent, 10) || 0;
    const diff = target - start;
    if (diff === 0) {
        el.textContent = String(target);
        return;
    }
    const duration = 680;
    const t0 = performance.now();

    function frame(now) {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(start + diff * eased));
        if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

// ==================== INTERRUPTIBLE TOASTS ====================

function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    const icons = {
        success: 'fas fa-check',
        error: 'fas fa-exclamation',
        info: 'fas fa-info',
        warning: 'fas fa-exclamation-triangle'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span class="toast-icon" aria-hidden="true"><i class="${icons[type] || icons.info}"></i></span>
        <div class="toast-content">
            <strong>${escapeHtml(title)}</strong>
            <span>${escapeHtml(message)}</span>
        </div>
        <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
    `;

    let remaining = 4200;
    let timerStart = Date.now();
    let timer = setTimeout(dismiss, remaining);

    function dismiss() {
        toast.classList.add('leaving');
        setTimeout(() => toast.remove(), 250);
    }

    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timer);
        dismiss();
    });

    toast.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        remaining = Math.max(800, remaining - (Date.now() - timerStart));
    });

    toast.addEventListener('mouseleave', () => {
        timerStart = Date.now();
        timer = setTimeout(dismiss, remaining);
    });

    container.appendChild(toast);
}

// ==================== MODALS & BOARDING PASS ====================

function showModal(title, bodyHtml, onConfirm, confirmLabel = 'Confirm') {
    lastFocusedElement = document.activeElement;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;

    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');

    const btn = document.getElementById('modalConfirmBtn');
    const newBtn = btn.cloneNode(true);
    newBtn.id = 'modalConfirmBtn';
    newBtn.textContent = confirmLabel;
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', () => {
        onConfirm();
        closeModal();
    });

    setTimeout(() => newBtn.focus(), 40);
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

function showReceipt(booking) {
    lastFocusedElement = document.activeElement;
    const route = routes.find(r => r.id === booking.routeId);
    const slot = slots.find(s => s.id === booking.slotId);

    document.getElementById('receiptBody').innerHTML = `
        <div class="receipt-detail">
            <span class="label">Booking Reference</span>
            <span class="value cell-mono">${escapeHtml(booking.id)}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Passenger</span>
            <span class="value">${escapeHtml(booking.studentName)}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Student ID</span>
            <span class="value cell-mono">${escapeHtml(booking.studentId)}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Route</span>
            <span class="value">${route ? escapeHtml(route.name) : 'N/A'}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Corridor</span>
            <span class="value">${route ? `${escapeHtml(route.from)} to ${escapeHtml(route.to)}` : 'N/A'}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Departure Slot</span>
            <span class="value cell-mono">${slot ? `${formatTime(slot.depart)} - ${formatTime(slot.arrive)}` : 'N/A'}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Assigned Seat</span>
            <span class="value cell-mono">${escapeHtml(booking.seatLabel || 'Auto')}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Travel Date</span>
            <span class="value">${formatDate(booking.travelDate)}</span>
        </div>
        <div class="receipt-detail">
            <span class="label">Status</span>
            <span class="value">
                <span class="status-badge ${booking.status}">${escapeHtml(booking.status)}</span>
            </span>
        </div>
        ${booking.notes ? `
        <div class="receipt-detail">
            <span class="label">Boarding Notes</span>
            <span class="value">${escapeHtml(booking.notes)}</span>
        </div>` : ''}
    `;

    const overlay = document.getElementById('receiptOverlay');
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => overlay.querySelector('.modal-close').focus(), 40);
}

function closeReceipt() {
    const overlay = document.getElementById('receiptOverlay');
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

// ==================== FORMATTING UTILITIES ====================

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatTime(timeStr) {
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
}

function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function timeAgo(dateStr) {
    const diff = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000));
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
}

function getTimeCategory(timeStr) {
    const hour = parseInt(timeStr.split(':')[0], 10);
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    return 'evening';
}

// ==================== STEPPER PROGRESS ====================

function updateStepIndicator() {
    const steps = document.querySelectorAll('.stepper-item');
    const glider = document.getElementById('stepperGlider');
    const draftBadge = document.getElementById('bookingDraftBadge');

    const hasDetails = Boolean(
        document.getElementById('studentName').value.trim() &&
        document.getElementById('studentId').value.trim() &&
        document.getElementById('studentEmail').value.trim()
    );
    const hasRoute = Boolean(
        document.getElementById('selectRoute').value &&
        document.getElementById('selectSlot').value
    );
    const hasDate = Boolean(document.getElementById('travelDate').value);

    let activeIndex = 0;
    if (hasDetails && hasRoute && hasDate) activeIndex = 2;
    else if (hasDetails) activeIndex = 1;

    steps[0].classList.toggle('active', activeIndex === 0);
    steps[0].classList.toggle('completed', hasDetails);
    steps[1].classList.toggle('active', activeIndex === 1);
    steps[1].classList.toggle('completed', hasDetails && hasRoute);
    steps[2].classList.toggle('active', activeIndex === 2);
    steps[2].classList.remove('completed');

    if (glider) {
        glider.style.transform = `translateX(calc(${activeIndex * 100}% + ${activeIndex * 6}px))`;
    }
    if (draftBadge) {
        draftBadge.textContent = `Step ${activeIndex + 1} of 3`;
    }
    renderTripSummary();
}

// ==================== DASHBOARD ====================

function renderDashboard() {
    animateCounter(document.getElementById('totalRoutes'), routes.length);
    animateCounter(document.getElementById('confirmedBookings'), bookings.filter(b => b.status === 'confirmed').length);
    animateCounter(document.getElementById('pendingBookings'), bookings.filter(b => b.status === 'pending').length);
    animateCounter(document.getElementById('cancelledBookings'), bookings.filter(b => b.status === 'cancelled').length);

    document.getElementById('totalSlotsMeta').textContent = `${slots.length} daily runs`;

    renderNextDepartureCard();
    renderAvailabilityChart();
    renderRecentBookings();
    renderPeakHours();
}

function renderNextDepartureCard() {
    const container = document.getElementById('nextDepartureCard');
    const today = getTodayISO();

    // Find next open slot chronologically or first peak slot with open seats
    const now = new Date();
    const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const sorted = [...slots].sort((a, b) => a.depart.localeCompare(b.depart));
    let candidate = sorted.find(s => s.depart >= currentHHMM && getSlotOccupancy(s, today).availableCount > 0);
    if (!candidate) {
        candidate = sorted.find(s => getSlotOccupancy(s, today).availableCount > 0) || sorted[0];
    }

    if (!candidate) {
        container.innerHTML = `<p class="nd-kicker">No departures scheduled today.</p>`;
        return;
    }

    const route = routes.find(r => r.id === candidate.routeId);
    const { availableCount } = getSlotOccupancy(candidate, today);
    const occupancyPct = Math.round(((candidate.totalSeats - availableCount) / candidate.totalSeats) * 100);

    container.innerHTML = `
        <div class="nd-top">
            <span class="nd-kicker">Next Available Shuttle</span>
            <span class="nd-pill">${candidate.isPeak ? 'Peak Corridor' : 'Standard Run'}</span>
        </div>
        <div class="nd-main">
            <div>
                <div class="nd-route">${route ? escapeHtml(route.name) : 'Campus Loop'}</div>
                <div class="nd-path">${route ? `${escapeHtml(route.from)} to ${escapeHtml(route.to)}` : ''}</div>
            </div>
            <div class="nd-time-block">
                <div class="nd-time">${formatTime(candidate.depart)}</div>
                <div class="nd-seats">${availableCount} of ${candidate.totalSeats} seats open</div>
            </div>
        </div>
        <div class="nd-meter" aria-hidden="true">
            <div class="nd-meter-fill" style="width:${occupancyPct}%"></div>
        </div>
        <div class="nd-footer">
            <span class="nd-code">Run ${escapeHtml(candidate.id)} &middot; Arrives ${formatTime(candidate.arrive)}</span>
            <button type="button" class="btn-nd" onclick="quickBook('${candidate.routeId}', '${candidate.id}')">
                <span>Reserve seat</span>
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
        </div>
    `;
}

function renderAvailabilityChart() {
    const container = document.getElementById('availabilityChart');
    const today = getTodayISO();
    container.innerHTML = '';

    routes.forEach(route => {
        const routeSlots = slots.filter(s => s.routeId === route.id);
        let totalSeats = 0;
        let availableSeats = 0;
        routeSlots.forEach(s => {
            totalSeats += s.totalSeats;
            availableSeats += getSlotOccupancy(s, today).availableCount;
        });

        const percentage = totalSeats > 0 ? Math.round((availableSeats / totalSeats) * 100) : 0;
        let fillClass = 'high';
        if (percentage < 25) fillClass = 'low';
        else if (percentage < 55) fillClass = 'medium';

        const item = document.createElement('div');
        item.className = 'avail-bar-item';
        item.innerHTML = `
            <div class="avail-bar-label">
                <span>${escapeHtml(route.name)}</span>
                <span>${availableSeats}/${totalSeats} seats open</span>
            </div>
            <div class="avail-bar">
                <div class="avail-bar-fill ${fillClass}" style="width: ${percentage}%"></div>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderRecentBookings() {
    const container = document.getElementById('recentBookings');
    const recent = [...bookings].sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt)).slice(0, 6);

    if (recent.length === 0) {
        container.innerHTML = `<p class="panel-meta" style="padding:16px 0;text-align:center;">No seat requests recorded yet.</p>`;
        return;
    }

    container.innerHTML = '';
    recent.forEach((b, idx) => {
        const route = routes.find(r => r.id === b.routeId);
        const icon = b.status === 'confirmed' ? 'fa-check' : b.status === 'pending' ? 'fa-clock' : 'fa-times';

        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = 'recent-item';
        rowBtn.setAttribute('aria-label', `Inspect booking ${b.id} for ${b.studentName}`);
        rowBtn.innerHTML = `
            <span class="recent-icon ${b.status}" aria-hidden="true">
                <i class="fas ${icon}"></i>
            </span>
            <span class="recent-details">
                <strong>${escapeHtml(b.studentName)}</strong>
                <span>${route ? escapeHtml(route.name) : 'Unknown'} &middot; ${formatDate(b.travelDate)}</span>
            </span>
            <span class="recent-meta-col">
                <span class="recent-seat">${b.seatLabel ? `Seat ${escapeHtml(b.seatLabel)}` : escapeHtml(b.id)}</span>
                <span class="recent-time">${timeAgo(b.bookedAt)}</span>
            </span>
        `;
        rowBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showReceipt(b);
        });
        rowBtn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' && rowBtn.nextElementSibling) {
                e.preventDefault();
                rowBtn.nextElementSibling.focus();
            } else if (e.key === 'ArrowUp' && rowBtn.previousElementSibling) {
                e.preventDefault();
                rowBtn.previousElementSibling.focus();
            }
        });
        container.appendChild(rowBtn);
    });
}

function renderPeakHours() {
    const container = document.getElementById('peakHoursPanel');
    const today = getTodayISO();
    const peakSlots = slots.filter(s => s.isPeak).sort((a, b) => a.depart.localeCompare(b.depart));

    if (peakSlots.length === 0) {
        container.innerHTML = '<p class="panel-meta">No peak hour windows configured.</p>';
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'peak-hours-grid';

    peakSlots.forEach(s => {
        const route = routes.find(r => r.id === s.routeId);
        const { availableCount } = getSlotOccupancy(s, today);
        const pillClass = availableCount === 0 ? 'full' : availableCount <= 5 ? 'limited' : 'open';
        const pillText = availableCount === 0 ? 'Full' : `${availableCount} left`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'peak-slot';
        btn.disabled = availableCount === 0;
        btn.innerHTML = `
            <span class="peak-slot-info">
                <h3>${route ? escapeHtml(route.name) : 'Route'}</h3>
                <p>${formatTime(s.depart)} &ndash; ${formatTime(s.arrive)}</p>
            </span>
            <span class="peak-seats-pill ${pillClass}">${pillText}</span>
        `;
        if (availableCount > 0) {
            btn.addEventListener('click', () => quickBook(s.routeId, s.id));
        }
        grid.appendChild(btn);
    });

    container.innerHTML = '';
    container.appendChild(grid);
}

// ==================== ROUTES & SCHEDULES ====================

function getFilteredSlotsForRoute(routeId, routeFilterVal, today) {
    let routeSlots = slots
        .filter(s => s.routeId === routeId)
        .sort((a, b) => a.depart.localeCompare(b.depart));

    if (routeTimeFilter !== 'all') {
        routeSlots = routeSlots.filter(s => getTimeCategory(s.depart) === routeTimeFilter);
    }
    if (routeFilterVal === 'available') {
        routeSlots = routeSlots.filter(s => getSlotOccupancy(s, today).availableCount > 0);
    } else if (routeFilterVal === 'full') {
        routeSlots = routeSlots.filter(s => getSlotOccupancy(s, today).availableCount === 0);
    } else if (routeFilterVal === 'peak') {
        routeSlots = routeSlots.filter(s => s.isPeak);
    }
    return routeSlots;
}

function renderRoutes() {
    const searchTerm = document.getElementById('routeSearch').value.trim().toLowerCase();
    const routeFilterVal = document.getElementById('routeFilter').value;
    const today = getTodayISO();

    const container = document.getElementById('routesGrid');
    container.innerHTML = '';

    const entries = routes
        .filter(route => {
            if (!searchTerm) return true;
            return route.name.toLowerCase().includes(searchTerm) ||
                route.from.toLowerCase().includes(searchTerm) ||
                route.to.toLowerCase().includes(searchTerm) ||
                route.stops.some(st => st.toLowerCase().includes(searchTerm));
        })
        .map(route => ({
            route,
            matchingSlots: getFilteredSlotsForRoute(route.id, routeFilterVal, today)
        }))
        .filter(entry => {
            if (routeFilterVal !== 'all' || routeTimeFilter !== 'all') {
                return entry.matchingSlots.length > 0;
            }
            return true;
        });

    if (entries.length === 0) {
        container.innerHTML = `
            <div class="empty-state panel" style="grid-column: 1 / -1;">
                <h2>No routes match your filter</h2>
                <p>Adjust your search keyword, time-of-day selection, or availability filter.</p>
                <button type="button" class="btn btn-secondary" onclick="clearRouteFilters()">Reset route filters</button>
            </div>
        `;
        return;
    }

    entries.forEach(({ route, matchingSlots: routeSlots }) => {

        const stopsHtml = route.stops.map(s => `<span class="stop-tag">${escapeHtml(s)}</span>`).join('');

        let slotsHtml = '';
        if (routeSlots.length === 0) {
            slotsHtml = `<p class="panel-meta" style="padding:10px 0;">No departures in this time window.</p>`;
        } else {
            slotsHtml = '<ul class="time-slot-list">';
            routeSlots.forEach(s => {
                const { availableCount } = getSlotOccupancy(s, today);
                let seatClass = 'available';
                let seatText = `${availableCount} open`;
                if (availableCount === 0) {
                    seatClass = 'full';
                    seatText = 'Full';
                } else if (availableCount <= 5) {
                    seatClass = 'limited';
                    seatText = `${availableCount} left`;
                }

                slotsHtml += `
                    <li class="time-slot-item">
                        <span class="slot-time">
                            ${formatTime(s.depart)} &ndash; ${formatTime(s.arrive)}
                            ${s.isPeak ? '<span class="peak-tag">Peak</span>' : ''}
                        </span>
                        <span class="slot-seats ${seatClass}">${seatText}</span>
                        <button type="button" class="slot-book-btn" ${availableCount === 0 ? 'disabled' : ''}
                            onclick="quickBook('${route.id}', '${s.id}')">
                            ${availableCount === 0 ? 'Full' : 'Select'}
                        </button>
                    </li>
                `;
            });
            slotsHtml += '</ul>';
        }

        const card = document.createElement('article');
        card.className = 'route-card spotlight-card';
        card.innerHTML = `
            <div class="route-card-header">
                <div class="route-card-top">
                    <h2>${escapeHtml(route.name)}</h2>
                    <span class="route-code-badge">${escapeHtml(route.id)}</span>
                </div>
                <div class="route-path">
                    <span>${escapeHtml(route.from)}</span>
                    <i class="fas fa-arrow-right" aria-hidden="true"></i>
                    <span>${escapeHtml(route.to)}</span>
                </div>
            </div>
            <div class="route-card-body">
                <div class="route-stops">${stopsHtml}</div>
                ${slotsHtml}
            </div>
        `;
        container.appendChild(card);
    });
}

function clearRouteFilters() {
    document.getElementById('routeSearch').value = '';
    document.getElementById('routeFilter').value = 'all';
    const allBtn = document.querySelector('#routeTimePillNav .pill-nav__item[data-value="all"]');
    if (allBtn) allBtn.click();
    else renderRoutes();
}

function quickBook(routeId, slotId) {
    navigateTo('book');
    document.getElementById('selectRoute').value = routeId;
    populateSlots(routeId);
    document.getElementById('selectSlot').value = slotId;
    selectedSeatLabel = '';
    updateSeatIndicator();
    updateStepIndicator();
}

// ==================== BOOKING FORM & INTERACTIVE SEAT MAP ====================

function populateBookingForm() {
    const routeSelect = document.getElementById('selectRoute');
    const prevRoute = routeSelect.value;
    routeSelect.innerHTML = '<option value="">Choose a route</option>';
    routes.forEach(r => {
        routeSelect.innerHTML += `<option value="${r.id}">${escapeHtml(r.name)} (${escapeHtml(r.from)} to ${escapeHtml(r.to)})</option>`;
    });
    if (prevRoute && routes.some(r => r.id === prevRoute)) {
        routeSelect.value = prevRoute;
    }

    const today = getTodayISO();
    const dateInput = document.getElementById('travelDate');
    dateInput.min = today;
    if (!dateInput.value || dateInput.value < today) {
        dateInput.value = today;
    }

    if (!routeSelect.value) {
        document.getElementById('selectSlot').innerHTML = '<option value="">Choose a time slot</option>';
        document.getElementById('seatIndicator').style.display = 'none';
        document.getElementById('seatMapWrapper').style.display = 'none';
    } else {
        const prevSlot = document.getElementById('selectSlot').value;
        populateSlots(routeSelect.value);
        if (prevSlot) {
            document.getElementById('selectSlot').value = prevSlot;
            updateSeatIndicator();
        }
    }
    updateStepIndicator();
}

function populateSlots(routeId) {
    const slotSelect = document.getElementById('selectSlot');
    const travelDate = document.getElementById('travelDate').value || getTodayISO();
    slotSelect.innerHTML = '<option value="">Choose a time slot</option>';

    const routeSlots = slots.filter(s => s.routeId === routeId).sort((a, b) => a.depart.localeCompare(b.depart));
    routeSlots.forEach(s => {
        const { availableCount } = getSlotOccupancy(s, travelDate);
        const peakTxt = s.isPeak ? ' [Peak]' : '';
        const label = `${formatTime(s.depart)} - ${formatTime(s.arrive)} (${availableCount}/${s.totalSeats} seats)${peakTxt}`;
        slotSelect.innerHTML += `<option value="${s.id}" ${availableCount === 0 ? 'disabled' : ''}>${escapeHtml(label)}</option>`;
    });

    selectedSeatLabel = '';
    document.getElementById('seatIndicator').style.display = 'none';
    document.getElementById('seatMapWrapper').style.display = 'none';
}

function updateSeatIndicator() {
    const slotId = document.getElementById('selectSlot').value;
    const travelDate = document.getElementById('travelDate').value || getTodayISO();
    const indicator = document.getElementById('seatIndicator');
    const mapWrapper = document.getElementById('seatMapWrapper');

    if (!slotId) {
        indicator.style.display = 'none';
        mapWrapper.style.display = 'none';
        selectedSeatLabel = '';
        renderTripSummary();
        return;
    }

    const slot = slots.find(s => s.id === slotId);
    if (!slot) return;

    const { occupiedSet, availableCount } = getSlotOccupancy(slot, travelDate);
    const percentage = slot.totalSeats > 0 ? (availableCount / slot.totalSeats) * 100 : 0;

    const countEl = document.getElementById('seatCount');
    countEl.textContent = String(availableCount);
    document.getElementById('seatTotal').textContent = `/ ${slot.totalSeats}`;
    const barFill = document.getElementById('seatBarFill');
    barFill.style.width = `${percentage}%`;

    if (availableCount === 0) {
        countEl.style.color = 'var(--danger-ink)';
        barFill.style.background = 'var(--danger-fill)';
    } else if (availableCount <= 5) {
        countEl.style.color = 'var(--warning-ink)';
        barFill.style.background = 'var(--warning-fill)';
    } else {
        countEl.style.color = 'var(--success-ink)';
        barFill.style.background = 'var(--success-fill)';
    }

    document.getElementById('peakBadge').style.display = slot.isPeak ? 'inline-flex' : 'none';
    indicator.style.display = 'block';

    // Default to first available seat if current selection is missing or now occupied
    if (!selectedSeatLabel || occupiedSet.has(selectedSeatLabel)) {
        selectedSeatLabel = '';
        for (let i = 0; i < slot.totalSeats; i++) {
            const label = seatLabelFromIndex(i);
            if (!occupiedSet.has(label)) {
                selectedSeatLabel = label;
                break;
            }
        }
    }

    renderSeatMap(slot, occupiedSet);
    renderTripSummary();
}

function renderSeatMap(slot, occupiedSet) {
    const wrapper = document.getElementById('seatMapWrapper');
    const container = document.getElementById('seatMap');
    const readout = document.getElementById('selectedSeatReadout');

    wrapper.style.display = 'block';
    container.innerHTML = '';

    readout.textContent = selectedSeatLabel ? `Selected: Seat ${selectedSeatLabel}` : 'No seats open';

    for (let i = 0; i < slot.totalSeats; i++) {
        // Insert center aisle column every 2 seats (2 + aisle + 2)
        if (i % 4 === 2) {
            const aisle = document.createElement('div');
            aisle.className = 'seat-aisle';
            aisle.setAttribute('aria-hidden', 'true');
            aisle.textContent = String(Math.floor(i / 4) + 1);
            container.appendChild(aisle);
        }

        const label = seatLabelFromIndex(i);
        const isOccupied = occupiedSet.has(label);
        const isSelected = label === selectedSeatLabel && !isOccupied;

        const seatBtn = document.createElement('button');
        seatBtn.type = 'button';
        seatBtn.className = 'seat-box';
        seatBtn.textContent = label;
        seatBtn.setAttribute('aria-label', `Seat ${label}${isOccupied ? ', occupied' : isSelected ? ', selected' : ', available'}`);
        seatBtn.setAttribute('aria-pressed', String(isSelected));

        if (isOccupied) {
            seatBtn.classList.add('booked-seat');
            seatBtn.disabled = true;
        } else {
            if (isSelected) seatBtn.classList.add('selected-seat');
            seatBtn.addEventListener('click', () => {
                selectedSeatLabel = label;
                renderSeatMap(slot, occupiedSet);
                renderTripSummary();
            });
        }

        container.appendChild(seatBtn);
    }
}

function renderTripSummary() {
    const container = document.getElementById('tripSummaryPanel');
    if (!container) return;

    const name = document.getElementById('studentName').value.trim();
    const sid = document.getElementById('studentId').value.trim();
    const routeId = document.getElementById('selectRoute').value;
    const slotId = document.getElementById('selectSlot').value;
    const travelDate = document.getElementById('travelDate').value;

    const route = routes.find(r => r.id === routeId);
    const slot = slots.find(s => s.id === slotId);

    container.innerHTML = `
        <div class="summary-row">
            <span class="s-key">Passenger</span>
            <span class="s-val">${name ? escapeHtml(name) : 'Not entered'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Student ID</span>
            <span class="s-val cell-mono">${sid ? escapeHtml(sid) : '--'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Route</span>
            <span class="s-val">${route ? escapeHtml(route.name) : 'Not selected'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Departure</span>
            <span class="s-val cell-mono">${slot ? `${formatTime(slot.depart)} - ${formatTime(slot.arrive)}` : '--'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Date</span>
            <span class="s-val">${travelDate ? formatDate(travelDate) : '--'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Cabin Seat</span>
            <span class="s-val cell-mono">${selectedSeatLabel ? `Seat ${escapeHtml(selectedSeatLabel)}` : 'Auto-assigned'}</span>
        </div>
        <div class="summary-row">
            <span class="s-key">Initial Status</span>
            <span class="s-val"><span class="status-badge pending">pending</span></span>
        </div>
    `;
}

function setFieldError(inputEl, errId, message) {
    const errEl = document.getElementById(errId);
    if (message) {
        errEl.textContent = message;
        inputEl.classList.add('error');
        inputEl.setAttribute('aria-invalid', 'true');
        return false;
    }
    errEl.textContent = '';
    inputEl.classList.remove('error');
    inputEl.removeAttribute('aria-invalid');
    return true;
}

function validateBookingForm() {
    let firstInvalid = null;
    const check = (ok, el) => {
        if (!ok && !firstInvalid) firstInvalid = el;
        return ok;
    };

    const name = document.getElementById('studentName');
    const nameOk = check(
        name.value.trim().length >= 2
            ? setFieldError(name, 'err-studentName', '')
            : setFieldError(name, 'err-studentName', 'Enter your full name (at least 2 characters).'),
        name
    );

    const sid = document.getElementById('studentId');
    const sidOk = check(
        sid.value.trim().length >= 3
            ? setFieldError(sid, 'err-studentId', '')
            : setFieldError(sid, 'err-studentId', 'Enter your Student ID (e.g., STU-2026-001).'),
        sid
    );

    const email = document.getElementById('studentEmail');
    const emailOk = check(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
            ? setFieldError(email, 'err-studentEmail', '')
            : setFieldError(email, 'err-studentEmail', 'Enter a valid email address with an @ symbol.'),
        email
    );

    const phone = document.getElementById('studentPhone');
    const phoneDigits = phone.value.replace(/\D/g, '');
    const phoneOk = check(
        !phone.value.trim() || /^\d{10}$/.test(phoneDigits)
            ? setFieldError(phone, 'err-studentPhone', '')
            : setFieldError(phone, 'err-studentPhone', 'Enter a 10-digit mobile number or leave blank.'),
        phone
    );

    const route = document.getElementById('selectRoute');
    const routeOk = check(
        route.value
            ? setFieldError(route, 'err-selectRoute', '')
            : setFieldError(route, 'err-selectRoute', 'Choose a campus shuttle route.'),
        route
    );

    const date = document.getElementById('travelDate');
    const today = getTodayISO();
    const dateOk = check(
        date.value && date.value >= today
            ? setFieldError(date, 'err-travelDate', '')
            : setFieldError(date, 'err-travelDate', 'Select today or a future travel date.'),
        date
    );

    const slot = document.getElementById('selectSlot');
    const slotOk = check(
        slot.value
            ? setFieldError(slot, 'err-selectSlot', '')
            : setFieldError(slot, 'err-selectSlot', 'Choose an available departure slot.'),
        slot
    );

    if (firstInvalid) firstInvalid.focus();
    return nameOk && sidOk && emailOk && phoneOk && routeOk && dateOk && slotOk;
}

function submitBooking(e) {
    e.preventDefault();

    if (!validateBookingForm()) {
        showToast('error', 'Check highlighted fields', 'Fix the validation errors to submit your request.');
        return;
    }

    const slotId = document.getElementById('selectSlot').value;
    const travelDateVal = document.getElementById('travelDate').value;
    const slot = slots.find(s => s.id === slotId);
    const { occupiedSet, availableCount } = getSlotOccupancy(slot, travelDateVal);

    if (!slot || availableCount <= 0) {
        showToast('error', 'Shuttle full', 'This departure has no open seats remaining for that date.');
        return;
    }

    const studentIdVal = document.getElementById('studentId').value.trim();
    const duplicate = bookings.find(b =>
        b.studentId.toLowerCase() === studentIdVal.toLowerCase() &&
        b.slotId === slotId &&
        b.travelDate === travelDateVal &&
        b.status !== 'cancelled'
    );

    if (duplicate) {
        showToast('warning', 'Duplicate seat request', `Student ${studentIdVal} already holds a seat on this departure.`);
        return;
    }

    let chosenSeat = selectedSeatLabel;
    if (!chosenSeat || occupiedSet.has(chosenSeat)) {
        for (let i = 0; i < slot.totalSeats; i++) {
            const candidate = seatLabelFromIndex(i);
            if (!occupiedSet.has(candidate)) {
                chosenSeat = candidate;
                break;
            }
        }
    }

    const booking = {
        id: getNextBookingId(),
        studentName: document.getElementById('studentName').value.trim(),
        studentId: studentIdVal,
        email: document.getElementById('studentEmail').value.trim(),
        phone: document.getElementById('studentPhone').value.replace(/\D/g, ''),
        routeId: document.getElementById('selectRoute').value,
        slotId,
        seatLabel: chosenSeat,
        travelDate: travelDateVal,
        notes: document.getElementById('specialNotes').value.trim(),
        status: 'pending',
        bookedAt: new Date().toISOString()
    };

    bookings.push(booking);
    saveData(DB_KEYS.bookings, bookings);
    updatePendingBadge();

    showReceipt(booking);

    document.getElementById('bookingForm').reset();
    selectedSeatLabel = '';
    populateBookingForm();
    showToast('success', 'Seat request submitted', `Reference ${booking.id} assigned to Seat ${booking.seatLabel}.`);
}

// ==================== MY BOOKINGS ====================

function renderMyBookings() {
    const searchTerm = document.getElementById('bookingSearch').value.trim().toLowerCase();

    const filtered = bookings.filter(b => {
        if (bookingStatusFilter !== 'all' && b.status !== bookingStatusFilter) return false;
        if (searchTerm) {
            const route = routes.find(r => r.id === b.routeId);
            const match =
                b.studentName.toLowerCase().includes(searchTerm) ||
                b.studentId.toLowerCase().includes(searchTerm) ||
                b.id.toLowerCase().includes(searchTerm) ||
                (b.seatLabel && b.seatLabel.toLowerCase().includes(searchTerm)) ||
                (route && route.name.toLowerCase().includes(searchTerm));
            if (!match) return false;
        }
        return true;
    }).sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));

    const tbody = document.getElementById('bookingsBody');
    const panel = document.getElementById('bookingsTablePanel');
    const emptyState = document.getElementById('noBookings');
    const clearBtn = document.getElementById('clearBookingFiltersBtn');

    if (filtered.length === 0) {
        panel.style.display = 'none';
        emptyState.style.display = 'flex';
        const hasFilters = Boolean(searchTerm || bookingStatusFilter !== 'all');
        document.getElementById('emptyStateTitle').textContent = hasFilters ? 'No matching bookings' : 'No bookings yet';
        document.getElementById('emptyStateDesc').textContent = hasFilters
            ? 'No seat requests match your active search or status filter.'
            : 'Request a shuttle seat to view your reservations and boarding passes here.';
        clearBtn.style.display = hasFilters ? 'inline-flex' : 'none';
        return;
    }

    panel.style.display = 'block';
    emptyState.style.display = 'none';
    tbody.innerHTML = '';

    filtered.forEach(b => {
        const route = routes.find(r => r.id === b.routeId);
        const slot = slots.find(s => s.id === b.slotId);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="cell-mono">${escapeHtml(b.id)}</td>
            <td>
                <strong>${escapeHtml(b.studentName)}</strong>
                <span class="cell-sub">${escapeHtml(b.studentId)}</span>
            </td>
            <td>${route ? escapeHtml(route.name) : 'N/A'}</td>
            <td class="cell-mono">${slot ? `${formatTime(slot.depart)} - ${formatTime(slot.arrive)}` : 'N/A'}</td>
            <td class="cell-mono">${escapeHtml(b.seatLabel || '--')}</td>
            <td>${formatDate(b.travelDate)}</td>
            <td><span class="status-badge ${b.status}">${escapeHtml(b.status)}</span></td>
            <td>
                <div class="action-btns">
                    <button type="button" class="action-btn view" aria-label="View boarding pass for ${escapeHtml(b.id)}" title="View boarding pass">
                        <i class="fas fa-eye" aria-hidden="true"></i>
                    </button>
                    ${b.status === 'pending' ? `
                    <button type="button" class="action-btn confirm" aria-label="Confirm booking ${escapeHtml(b.id)}" title="Confirm seat">
                        <i class="fas fa-check" aria-hidden="true"></i>
                    </button>` : ''}
                    ${b.status !== 'cancelled' ? `
                    <button type="button" class="action-btn cancel" aria-label="Cancel booking ${escapeHtml(b.id)}" title="Cancel booking">
                        <i class="fas fa-times" aria-hidden="true"></i>
                    </button>` : ''}
                </div>
            </td>
        `;

        tr.querySelector('.action-btn.view').addEventListener('click', () => showReceipt(b));
        const confirmBtn = tr.querySelector('.action-btn.confirm');
        if (confirmBtn) confirmBtn.addEventListener('click', () => confirmBooking(b.id, false));
        const cancelBtn = tr.querySelector('.action-btn.cancel');
        if (cancelBtn) cancelBtn.addEventListener('click', () => cancelBooking(b.id, false));

        tbody.appendChild(tr);
    });
}

function clearBookingFilters() {
    document.getElementById('bookingSearch').value = '';
    const allBtn = document.querySelector('#bookingStatusPillNav .pill-nav__item[data-value="all"]');
    if (allBtn) allBtn.click();
    else renderMyBookings();
}

function cancelBooking(bookingId, fromAdmin = false) {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    showModal(
        'Cancel Seat Request',
        `<p>Cancel reservation <strong>${escapeHtml(bookingId)}</strong> (${escapeHtml(booking.studentName)}, Seat ${escapeHtml(booking.seatLabel || 'Auto')})?</p>
         <p style="color:var(--ink-secondary);font-size:0.875rem;margin-top:8px;">This immediately releases the seat back into the shuttle inventory.</p>`,
        () => {
            booking.status = 'cancelled';
            saveData(DB_KEYS.bookings, bookings);
            updatePendingBadge();
            if (fromAdmin) renderAdmin();
            else renderMyBookings();
            showToast('info', 'Seat released', `Booking ${bookingId} has been cancelled.`);
        },
        'Cancel booking'
    );
}

// ==================== ADMIN PANEL ====================

function renderAdmin() {
    renderAdminRoutes();
    renderAdminSlots();
    renderAdminBookings();
    populateSlotRouteSelect();
}

function populateSlotRouteSelect() {
    const select = document.getElementById('slotRoute');
    select.innerHTML = '<option value="">Select route</option>';
    routes.forEach(r => {
        select.innerHTML += `<option value="${r.id}">${escapeHtml(r.name)}</option>`;
    });
}

function renderAdminRoutes() {
    const container = document.getElementById('adminRouteList');
    document.getElementById('adminRouteCount').textContent = `${routes.length} routes`;

    if (routes.length === 0) {
        container.innerHTML = '<p class="panel-meta" style="padding:16px 0;text-align:center;">No routes configured.</p>';
        return;
    }

    container.innerHTML = '';
    routes.forEach(r => {
        const slotCount = slots.filter(s => s.routeId === r.id).length;
        const row = document.createElement('div');
        row.className = 'admin-list-item';
        row.innerHTML = `
            <div class="item-info">
                <h3>${escapeHtml(r.name)}</h3>
                <p>${escapeHtml(r.from)} to ${escapeHtml(r.to)} &middot; ${slotCount} slots &middot; Stops: ${escapeHtml(r.stops.join(', ') || 'Direct')}</p>
            </div>
            <div class="action-btns">
                <button type="button" class="action-btn delete" aria-label="Delete route ${escapeHtml(r.name)}" title="Delete route">
                    <i class="fas fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        `;
        row.querySelector('.delete').addEventListener('click', () => deleteRoute(r.id));
        container.appendChild(row);
    });
}

function renderAdminSlots() {
    const container = document.getElementById('adminSlotList');
    const today = getTodayISO();
    document.getElementById('adminSlotCount').textContent = `${slots.length} slots`;

    if (slots.length === 0) {
        container.innerHTML = '<p class="panel-meta" style="padding:16px 0;text-align:center;">No departure slots configured.</p>';
        return;
    }

    container.innerHTML = '';
    slots.forEach(s => {
        const route = routes.find(r => r.id === s.routeId);
        const { availableCount } = getSlotOccupancy(s, today);
        const row = document.createElement('div');
        row.className = 'admin-list-item';
        row.innerHTML = `
            <div class="item-info">
                <h3>${route ? escapeHtml(route.name) : 'Unassigned'} &mdash; ${formatTime(s.depart)} to ${formatTime(s.arrive)}</h3>
                <p>${availableCount}/${s.totalSeats} seats open today${s.isPeak ? ' &middot; Peak slot' : ''}</p>
            </div>
            <div class="action-btns">
                <button type="button" class="action-btn delete" aria-label="Delete slot ${formatTime(s.depart)}" title="Delete time slot">
                    <i class="fas fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        `;
        row.querySelector('.delete').addEventListener('click', () => deleteSlot(s.id));
        container.appendChild(row);
    });
}

function renderAdminBookings() {
    const tbody = document.getElementById('adminBookingsBody');
    const sorted = [...bookings].sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));

    if (sorted.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--ink-muted);padding:28px;">No booking requests in queue.</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    sorted.forEach(b => {
        const route = routes.find(r => r.id === b.routeId);
        const slot = slots.find(s => s.id === b.slotId);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="cell-mono">${escapeHtml(b.id)}</td>
            <td><strong>${escapeHtml(b.studentName)}</strong></td>
            <td class="cell-mono">${escapeHtml(b.studentId)}</td>
            <td>${route ? escapeHtml(route.name) : 'N/A'}</td>
            <td class="cell-mono">${slot ? formatTime(slot.depart) : 'N/A'}</td>
            <td class="cell-mono">${escapeHtml(b.seatLabel || '--')}</td>
            <td>${formatDate(b.travelDate)}</td>
            <td><span class="status-badge ${b.status}">${escapeHtml(b.status)}</span></td>
            <td>
                <div class="action-btns">
                    ${b.status === 'pending' ? `
                    <button type="button" class="action-btn confirm" aria-label="Confirm ${escapeHtml(b.id)}" title="Confirm request">
                        <i class="fas fa-check" aria-hidden="true"></i>
                    </button>` : ''}
                    ${b.status !== 'cancelled' ? `
                    <button type="button" class="action-btn cancel" aria-label="Cancel ${escapeHtml(b.id)}" title="Cancel request">
                        <i class="fas fa-times" aria-hidden="true"></i>
                    </button>` : ''}
                </div>
            </td>
        `;

        const cBtn = tr.querySelector('.confirm');
        if (cBtn) cBtn.addEventListener('click', () => confirmBooking(b.id, true));
        const xBtn = tr.querySelector('.cancel');
        if (xBtn) xBtn.addEventListener('click', () => cancelBooking(b.id, true));

        tbody.appendChild(tr);
    });
}

function addRoute(e) {
    e.preventDefault();
    const name = document.getElementById('routeName').value.trim();
    const from = document.getElementById('routeFrom').value.trim();
    const to = document.getElementById('routeTo').value.trim();
    const stopsStr = document.getElementById('routeStops').value.trim();

    if (!name || !from || !to) {
        showToast('error', 'Missing route details', 'Enter route name, origin, and destination.');
        return;
    }

    const route = {
        id: getNextId(routes, 'R'),
        name,
        from,
        to,
        stops: stopsStr ? stopsStr.split(',').map(s => s.trim()).filter(Boolean) : []
    };

    routes.push(route);
    saveData(DB_KEYS.routes, routes);
    document.getElementById('routeForm').reset();
    renderAdmin();
    showToast('success', 'Route created', `${name} (${route.id}) added to dispatch.`);
}

function deleteRoute(routeId) {
    const route = routes.find(r => r.id === routeId);
    if (!route) return;
    showModal(
        'Delete Route',
        `<p>Remove route <strong>${escapeHtml(route.name)}</strong>?</p>
         <p style="color:var(--danger-ink);font-size:0.875rem;margin-top:8px;">All associated departure time slots will also be removed.</p>`,
        () => {
            routes = routes.filter(r => r.id !== routeId);
            slots = slots.filter(s => s.routeId !== routeId);
            saveData(DB_KEYS.routes, routes);
            saveData(DB_KEYS.slots, slots);
            renderAdmin();
            showToast('info', 'Route removed', `${route.name} deleted.`);
        },
        'Delete route'
    );
}

function addSlot(e) {
    e.preventDefault();
    const routeId = document.getElementById('slotRoute').value;
    const depart = document.getElementById('slotDepart').value;
    const arrive = document.getElementById('slotArrive').value;
    const seats = parseInt(document.getElementById('slotSeats').value, 10);
    const isPeak = document.getElementById('slotPeak').checked;

    if (!routeId || !depart || !arrive || !seats || seats < 4 || seats > 60) {
        showToast('error', 'Invalid slot configuration', 'Select a route, valid times, and capacity between 4 and 60 seats.');
        return;
    }

    if (depart >= arrive) {
        showToast('error', 'Invalid schedule time', 'Arrival time must be later than departure time.');
        return;
    }

    const slot = {
        id: getNextId(slots, 'S'),
        routeId,
        depart,
        arrive,
        totalSeats: seats,
        baseOccupied: 0,
        isPeak
    };

    slots.push(slot);
    saveData(DB_KEYS.slots, slots);
    document.getElementById('slotForm').reset();
    renderAdmin();
    showToast('success', 'Time slot added', `Departure at ${formatTime(depart)} is now live.`);
}

function deleteSlot(slotId) {
    showModal(
        'Delete Departure Slot',
        '<p>Remove this time slot from the active schedule?</p>',
        () => {
            slots = slots.filter(s => s.id !== slotId);
            saveData(DB_KEYS.slots, slots);
            renderAdmin();
            showToast('info', 'Slot removed', 'Departure slot deleted.');
        },
        'Delete slot'
    );
}

function confirmBooking(bookingId, fromAdmin = true) {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    booking.status = 'confirmed';
    saveData(DB_KEYS.bookings, bookings);
    updatePendingBadge();
    if (fromAdmin) renderAdmin();
    else renderMyBookings();
    showToast('success', 'Seat confirmed', `Booking ${bookingId} is confirmed for boarding.`);
}

function confirmAllPending() {
    const pending = bookings.filter(b => b.status === 'pending');
    if (pending.length === 0) {
        showToast('info', 'Queue clear', 'There are no pending seat requests to confirm.');
        return;
    }

    showModal(
        'Confirm All Pending Requests',
        `<p>Confirm <strong>${pending.length}</strong> pending seat request(s) right now?</p>`,
        () => {
            pending.forEach(b => { b.status = 'confirmed'; });
            saveData(DB_KEYS.bookings, bookings);
            updatePendingBadge();
            renderAdmin();
            showToast('success', 'Batch confirmed', `${pending.length} reservation(s) confirmed.`);
        },
        'Confirm all'
    );
}

function resetDemoData() {
    showModal(
        'Reset Sample Data',
        '<p>Restore default campus routes, peak schedules, and sample reservations?</p>',
        () => {
            routes = structuredClone(DEFAULT_ROUTES);
            slots = structuredClone(DEFAULT_SLOTS);
            bookings = createDefaultBookings();
            localStorage.setItem(DB_KEYS.counter, '5');
            saveData(DB_KEYS.routes, routes);
            saveData(DB_KEYS.slots, slots);
            saveData(DB_KEYS.bookings, bookings);
            updatePendingBadge();
            renderAdmin();
            showToast('info', 'Sample data restored', 'Default routes and reservations reloaded.');
        },
        'Reset data'
    );
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initTheme();
    initSpotlightCards();
    runHeroEntrance();

    // Top bar today date
    document.getElementById('todayDateLabel').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });

    // Sidebar navigation
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.nav);
        });
    });

    // PillNav filters
    initPillNav(document.getElementById('routeTimePillNav'), (val) => {
        routeTimeFilter = val;
        renderRoutes();
    });

    initPillNav(document.getElementById('bookingStatusPillNav'), (val) => {
        bookingStatusFilter = val;
        renderMyBookings();
    });

    // Booking form handlers
    document.getElementById('bookingForm').addEventListener('submit', submitBooking);
    document.getElementById('selectRoute').addEventListener('change', (e) => {
        populateSlots(e.target.value);
        setFieldError(e.target, 'err-selectRoute', '');
        updateStepIndicator();
    });
    document.getElementById('selectSlot').addEventListener('change', (e) => {
        selectedSeatLabel = '';
        setFieldError(e.target, 'err-selectSlot', '');
        updateSeatIndicator();
        updateStepIndicator();
    });
    document.getElementById('travelDate').addEventListener('change', (e) => {
        setFieldError(e.target, 'err-travelDate', '');
        const routeId = document.getElementById('selectRoute').value;
        if (routeId) {
            const prevSlot = document.getElementById('selectSlot').value;
            populateSlots(routeId);
            if (prevSlot) document.getElementById('selectSlot').value = prevSlot;
            updateSeatIndicator();
        }
        updateStepIndicator();
    });

    ['studentName', 'studentId', 'studentEmail', 'studentPhone'].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener('input', () => {
            setFieldError(el, `err-${id}`, '');
            updateStepIndicator();
        });
    });

    document.getElementById('bookingForm').addEventListener('reset', () => {
        setTimeout(() => {
            document.querySelectorAll('.error-msg').forEach(el => { el.textContent = ''; });
            document.querySelectorAll('.error').forEach(el => {
                el.classList.remove('error');
                el.removeAttribute('aria-invalid');
            });
            selectedSeatLabel = '';
            populateBookingForm();
        }, 0);
    });

    // Admin forms
    document.getElementById('routeForm').addEventListener('submit', addRoute);
    document.getElementById('slotForm').addEventListener('submit', addSlot);

    // Search & Filters
    document.getElementById('routeSearch').addEventListener('input', renderRoutes);
    document.getElementById('routeFilter').addEventListener('change', renderRoutes);
    document.getElementById('bookingSearch').addEventListener('input', renderMyBookings);

    // Modal Escape & Backdrop close
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });
    document.getElementById('receiptOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeReceipt();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (document.getElementById('modalOverlay').classList.contains('show')) closeModal();
            if (document.getElementById('receiptOverlay').classList.contains('show')) closeReceipt();
            if (sidebar.classList.contains('open')) closeSidebar();
        }
    });

    window.addEventListener('resize', () => {
        syncPillNav(document.getElementById('routeTimePillNav'), true);
        syncPillNav(document.getElementById('bookingStatusPillNav'), true);
    });

    // Initial render
    updatePendingBadge();
    renderDashboard();
    renderTripSummary();
});
