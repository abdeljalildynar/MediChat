// لوحة المسؤول المتقدمة - localStorage
function showSuperAdminPanel() {
    window.location.href = 'super-admin-panel.html';
}

// تحديث إحصائيات لوحة المسؤول من localStorage
function updateSuperAdminStats() {
    const doctors = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
    const calls = JSON.parse(localStorage.getItem('medichat_calls') || '[]');
    const transactions = JSON.parse(localStorage.getItem('medichat_transactions') || '[]');
    
    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(d => d.isActive).length;
    const activeCallsCount = calls.filter(c => c.status === 'active').length;
    
    const totalRevenue = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
    const today = new Date().toISOString().split('T')[0];
    const todayRevenue = transactions.filter(t => 
        t.created_at?.startsWith(today) && t.type === 'revenue'
    ).reduce((sum, t) => sum + (t.amount || 0), 0);
    
    updateElement('totalDoctors', totalDoctors);
    updateElement('activeDoctors', activeDoctors);
    updateElement('activeCalls', activeCallsCount);
    updateElement('totalRevenue', '$' + totalRevenue);
    updateElement('walletBalance', '$' + totalRevenue);
    updateElement('todayRevenue', '$' + todayRevenue);
    
    const activePercentage = totalDoctors > 0 ? Math.round((activeDoctors / totalDoctors) * 100) : 0;
    updateElement('activePercentage', activePercentage + '%');
    
    updateElement('doctorsChange', '+' + Math.floor(totalDoctors * 0.1) + ' هذا الشهر');
    updateElement('revenueChange', '+$' + Math.floor(todayRevenue) + ' اليوم');
}

// دالة مساعدة لتحديث العناصر
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

// دالة سحب الأموال
function withdrawFunds() {
    const walletBalance = document.getElementById('walletBalance');
    const currentBalance = parseFloat(walletBalance?.textContent?.replace('$', '') || '0');
    
    if (currentBalance <= 0) {
        alert('لا توجد أموال متاحة للسحب');
        return;
    }
    
    if (confirm(`هل تريد سحب $${currentBalance} من المحفظة؟`)) {
        const transactions = JSON.parse(localStorage.getItem('medichat_transactions') || '[]');
        transactions.push({
            type: 'withdrawal',
            amount: -currentBalance,
            description: 'سحب أموال من المحفظة',
            created_at: new Date().toISOString()
        });
        localStorage.setItem('medichat_transactions', JSON.stringify(transactions));
        
        updateElement('walletBalance', '$0');
        alert('تم سحب الأموال بنجاح');
        updateSuperAdminStats();
    }
}

// عرض المعاملات
function viewTransactions() {
    // يمكن إضافة نافذة منبثقة لعرض تاريخ المعاملات
    alert('سيتم إضافة صفحة المعاملات قريباً');
}

// تحديث الأطباء
function refreshDoctors() {
    updateSuperAdminStats();
    const currentFilter = document.querySelector('.filter-tab.active').dataset.filter;
    displayDoctors(currentFilter);
    
    const refreshBtn = document.querySelector('.refresh-btn i');
    if (refreshBtn) {
        refreshBtn.style.animation = 'spin 1s linear';
        setTimeout(() => {
            refreshBtn.style.animation = '';
        }, 1000);
    }
}

// العودة للصفحة السابقة
function goBack() {
    window.history.back();
}

// تحديث الوقت الحالي
function updateCurrentTime() {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ar-SA', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeElement.textContent = timeString;
    }
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.getElementById('modalOverlay');
    if (modal) {
        modal.style.display = 'none';
    }
}

// تأكيد العملية
function confirmAction() {
    // سيتم تنفيذ العملية المحددة
    closeModal();
}

// تهيئة لوحة المسؤول عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('super-admin-panel.html')) {
        initializeLocalData();
        updateSuperAdminStats();
        displayDoctors();
        setupFilterTabs();
        setInterval(updateSuperAdminStats, 30000);
        
        updateCurrentTime();
        setInterval(updateCurrentTime, 1000);
    }
});

// دالة إعادة تعيين البيانات المالية والمكالمات فقط
function resetFinancialData() {
    if (confirm('هل أنت متأكد من إعادة تعيين البيانات المالية والمكالمات؟')) {
        localStorage.setItem('medichat_calls', JSON.stringify([]));
        localStorage.setItem('medichat_transactions', JSON.stringify([]));
        updateSuperAdminStats();
        alert('تم إعادة تعيين البيانات المالية والمكالمات');
    }
}

// تهيئة البيانات الأولية في localStorage
function initializeLocalData() {
    if (!localStorage.getItem('medichat_calls')) {
        localStorage.setItem('medichat_calls', JSON.stringify([]));
    }
    if (!localStorage.getItem('medichat_transactions')) {
        localStorage.setItem('medichat_transactions', JSON.stringify([]));
    }
}

// عرض الأطباء
function displayDoctors(filter = 'all') {
    const doctors = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
    const doctorsGrid = document.getElementById('doctorsGrid');
    
    let filteredDoctors = doctors;
    if (filter === 'active') {
        filteredDoctors = doctors.filter(d => d.isActive);
    } else if (filter === 'inactive') {
        filteredDoctors = doctors.filter(d => !d.isActive);
    }
    
    doctorsGrid.innerHTML = filteredDoctors.map(doctor => `
        <div class="doctor-card ${doctor.isActive ? 'active' : 'inactive'}">
            <div class="doctor-avatar">
                <img src="${doctor.image || 'images/default-doctor.jpg'}" alt="${doctor.name?.ar || 'طبيب'}">
                <div class="status-indicator ${doctor.isActive ? 'online' : 'offline'}"></div>
            </div>
            <div class="doctor-info">
                <h4>${doctor.name?.ar || 'طبيب'}</h4>
                <p>${doctor.specialty?.ar || 'تخصص عام'}</p>
                <div class="doctor-stats">
                    <span><i class="fas fa-star"></i> ${doctor.rating || 0}</span>
                    <span><i class="fas fa-clock"></i> ${doctor.experience || 0} سنة</span>
                </div>
            </div>
            <div class="doctor-actions">
                <button class="action-btn ${doctor.isActive ? 'danger' : 'success'}" 
                        onclick="toggleDoctorStatus(${doctor.id})">
                    <i class="fas fa-${doctor.isActive ? 'pause' : 'play'}"></i>
                    ${doctor.isActive ? 'إيقاف' : 'تفعيل'}
                </button>
            </div>
        </div>
    `).join('');
}

// إعداد تبويبات التصفية
function setupFilterTabs() {
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            displayDoctors(this.dataset.filter);
        });
    });
}

// تبديل حالة الطبيب
function toggleDoctorStatus(doctorId) {
    const doctors = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
    const doctorIndex = doctors.findIndex(d => d.id === doctorId);
    
    if (doctorIndex !== -1) {
        doctors[doctorIndex].isActive = !doctors[doctorIndex].isActive;
        localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
        
        const currentFilter = document.querySelector('.filter-tab.active').dataset.filter;
        displayDoctors(currentFilter);
        updateSuperAdminStats();
    }
}

const style = document.createElement('style');
style.textContent = `
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.doctor-card { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 15px; display: flex; align-items: center; gap: 15px; }
.doctor-card.inactive { opacity: 0.7; }
.doctor-avatar { position: relative; }
.doctor-avatar img { width: 60px; height: 60px; border-radius: 50%; object-fit: cover; }
.status-indicator { position: absolute; bottom: 0; right: 0; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; }
.status-indicator.online { background: #4CAF50; }
.status-indicator.offline { background: #f44336; }
.doctor-info { flex: 1; }
.doctor-info h4 { margin: 0 0 5px 0; color: #333; }
.doctor-info p { margin: 0 0 8px 0; color: #666; font-size: 14px; }
.doctor-stats { display: flex; gap: 15px; font-size: 12px; color: #888; }
.doctor-actions .action-btn { padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; font-size: 12px; }
.action-btn.success { background: #4CAF50; color: white; }
.action-btn.danger { background: #f44336; color: white; }
`;
document.head.appendChild(style);