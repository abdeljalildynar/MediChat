// بيانات الأطباء الأساسية
let doctors = [
    {
        id: 1,
        name: {
            ar: "د. أحمد محمد",
            en: "Dr. Ahmed Mohamed",
            fr: "Dr. Ahmed Mohamed",
            es: "Dr. Ahmed Mohamed"
        },
        specialty: {
            ar: "أخصائي طب الأسرة",
            en: "Family Medicine Specialist",
            fr: "Spécialiste en médecine familiale",
            es: "Especialista en Medicina Familiar"
        },
        image: "https://i.pravatar.cc/150?img=1",
        bio: {
            ar: "طبيب أسرة معتمد مع أكثر من 10 سنوات خبرة في تشخيص وعلاج الأمراض الشائعة والمزمنة",
            en: "Board-certified family physician with over 10 years of experience in diagnosing and treating common and chronic diseases",
            fr: "Médecin de famille certifié avec plus de 10 ans d'expérience",
            es: "Médico de familia certificado con más de 10 años de experiencia"
        },
        email: "ahmed@medichat.com",
        phone: "0123456789",
        rating: 4.8,
        price: 200,
        activeCall: false,
        isActive: true
    },
    {
        id: 2,
        name: {
            ar: "د. سارة علي",
            en: "Dr. Sara Ali",
            fr: "Dr. Sara Ali",
            es: "Dr. Sara Ali"
        },
        specialty: {
            ar: "أخصائية نفسية",
            en: "Psychologist",
            fr: "Psychologue",
            es: "Psicóloga"
        },
        image: "https://i.pravatar.cc/150?img=5",
        bio: {
            ar: "معالجة نفسية مرخصة متخصصة في علاج القلق والاكتئاب واضطرابات ما بعد الصدمة",
            en: "Licensed psychotherapist specializing in treating anxiety, depression, and post-traumatic stress disorders",
            fr: "Psychothérapeute agréée spécialisée dans le traitement de l'anxiété",
            es: "Psicoterapeuta licenciada especializada en el tratamiento de ansiedad"
        },
        email: "sara@medichat.com",
        phone: "0123456790",
        rating: 4.9,
        price: 250,
        activeCall: false,
        isActive: true
    },
    {
        id: 3,
        name: {
            ar: "د. خالد العتيبي",
            en: "Dr. Khalid Al-Otaibi",
            fr: "Dr. Khalid Al-Otaibi",
            es: "Dr. Khalid Al-Otaibi"
        },
        specialty: {
            ar: "أخصائي عظام ومفاصل",
            en: "Orthopedic Surgeon",
            fr: "Chirurgien orthopédique",
            es: "Cirujano Ortopédico"
        },
        image: "https://i.pravatar.cc/150?img=7",
        bio: {
            ar: "جراح عظام ومفاصل متخصص في جراحة العمود الفقري والمفاصل الصناعية",
            en: "Orthopedic surgeon specializing in spine surgery and joint replacement",
            fr: "Chirurgien orthopédique spécialisé en chirurgie de la colonne vertébrale",
            es: "Cirujano ortopédico especializado en cirugía de columna"
        },
        email: "khalid@medichat.com",
        phone: "0123456793",
        rating: 4.6,
        price: 300,
        activeCall: false,
        isActive: true
    },
    {
        id: 4,
        name: {
            ar: "د. لينا الأحمد",
            en: "Dr. Lina Al-Ahmad",
            fr: "Dr. Lina Al-Ahmad",
            es: "Dr. Lina Al-Ahmad"
        },
        specialty: {
            ar: "أخصائية جلدية",
            en: "Dermatologist",
            fr: "Dermatologue",
            es: "Dermatóloga"
        },
        image: "https://i.pravatar.cc/150?img=11",
        bio: {
            ar: "أخصائية أمراض جلدية وتجميل مع خبرة في علاج الأمراض الجلدية المختلفة",
            en: "Dermatologist and cosmetic specialist with experience in treating various skin conditions",
            fr: "Dermatologue et spécialiste cosmétique",
            es: "Dermatóloga y especialista cosmética"
        },
        email: "lina@medichat.com",
        phone: "0123456794",
        rating: 4.8,
        price: 220,
        activeCall: false,
        isActive: true
    }
];

// بيانات المدفوعات المؤكدة
const confirmedPayments = [
    { patientName: "محمد أحمد", doctorId: 1, date: "2023-05-15", amount: 200 },
    { patientName: "أحمد علي", doctorId: 2, date: "2023-05-16", amount: 200 },
    { patientName: "سارة محمد", doctorId: 3, date: "2023-05-17", amount: 200 },
    { patientName: "علي خالد", doctorId: 4, date: "2023-05-18", amount: 200 }
];

// إحصائيات الموقع
const siteStats = {
    totalRevenue: 0,
    activeCalls: 0,
    totalUsers: 0,
    cashAmount: 0
};

// اللغة الحالية
let currentLanguage = 'ar';
let currentDoctorIndex = 0;

// تحديث الإحصائيات من localStorage فقط
function updateStats() {
    const savedDoctors = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
    const savedPayments = JSON.parse(localStorage.getItem('medichat_payments') || '[]');
    
    siteStats.totalRevenue = savedPayments.reduce((sum, payment) => sum + payment.amount, 0);
    siteStats.activeCalls = savedDoctors.filter(doctor => doctor.activeCall).length;
    siteStats.totalUsers = savedDoctors.length;
    siteStats.cashAmount = siteStats.totalRevenue;
    
    const totalRevenueEl = document.getElementById('totalRevenue');
    const activeCallsEl = document.getElementById('activeCalls');
    const totalUsersEl = document.getElementById('totalUsers');
    const cashAmountEl = document.getElementById('cashAmount');
    
    if (totalRevenueEl) totalRevenueEl.textContent = '$' + siteStats.totalRevenue;
    if (activeCallsEl) activeCallsEl.textContent = siteStats.activeCalls;
    if (totalUsersEl) totalUsersEl.textContent = siteStats.totalUsers;
    if (cashAmountEl) cashAmountEl.textContent = '$' + siteStats.cashAmount;
}

// عرض الأطباء في الصفحة الرئيسية
function displayDoctors() {
    const mainScreen = document.getElementById('mainScreen');
    if (!mainScreen) return;
    
    // إزالة المحتوى السابق
    mainScreen.innerHTML = '';
    
    // عرض الأطباء النشطين فقط
    const activeDoctors = doctors.filter(doctor => doctor.isActive);
    
    activeDoctors.forEach(doctor => {
        const profileBox = document.createElement('div');
        profileBox.className = 'profile-box';
        profileBox.onclick = () => showDoctorProfile(doctor.id);
        
        profileBox.innerHTML = `
            <div class="profile-img" style="background-image: url('${doctor.image}')"></div>
            <h2 class="profile-name">${doctor.name[currentLanguage]}</h2>
            <p class="profile-title">${doctor.specialty[currentLanguage]}</p>
        `;
        
        mainScreen.appendChild(profileBox);
    });
    
    // إظهار رسالة إذا لم يكن هناك أطباء نشطين
    if (activeDoctors.length === 0) {
        mainScreen.innerHTML = '<div style="text-align: center; padding: 50px; color: #666; font-size: 18px;">لا يوجد أطباء متاحين حالياً</div>';
    }
}

// عرض ملف الطبيب الديناميكي
function showDoctorProfile(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    // حفظ بيانات الطبيب بالشكل المطلوب للملف الشخصي
    const doctorInfo = {
        id: doctorId,
        currentLanguage: currentLanguage
    };
    
    localStorage.setItem('selectedDoctor', JSON.stringify(doctorInfo));
    localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
    
    // فتح صفحة الملف الشخصي في نفس النافذة
    window.location.href = `doctor-profile.html?id=${doctorId}`;
}



// العودة للصفحة الرئيسية
function goToMain() {
    const mainScreen = document.getElementById('mainScreen');
    
    // التأكد من أن البطاقات موجودة قبل إظهار الشاشة
    if (mainScreen.children.length === 0) {
        displayDoctors();
    }
    
    mainScreen.style.display = 'flex';
    document.getElementById('paymentScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('videoCallContainer').style.display = 'none';
}



// تغيير اللغة
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // تحديث النص في القائمة
    const langNames = {
        ar: 'العربية',
        en: 'English', 
        fr: 'Français',
        es: 'Español'
    };
    
    document.getElementById('currentLang').textContent = langNames[lang];
    
    // إغلاق القائمة المنسدلة
    document.getElementById('languageDropdown').style.display = 'none';
    
    // تحديث المحتوى
    updateLanguageDisplay();
    
    // إعادة عرض البطاقات فقط إذا كانت الشاشة الرئيسية مرئية
    if (document.getElementById('mainScreen').style.display !== 'none') {
        displayDoctors();
    }
}

// تبديل القائمة المنسدلة للغة
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

// تحديث عرض اللغة
function updateLanguageDisplay() {
    // تحديث اتجاه الصفحة
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
    
    // تحديث النصوص حسب اللغة
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[key] && translations[key][currentLanguage]) {
            element.textContent = translations[key][currentLanguage];
        }
    });
    
    // تحديث placeholders
    const placeholderElements = document.querySelectorAll('[data-lang-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[key] && translations[key][currentLanguage]) {
            element.placeholder = translations[key][currentLanguage];
        }
    });
}

// ترجمات النصوص
const translations = {
    'team': { ar: 'فريق', en: 'Team', fr: 'Équipe', es: 'Equipo' },
    'home': { ar: 'الرئيسية', en: 'Home', fr: 'Accueil', es: 'Inicio' },
    'contact': { ar: 'اتصل بنا', en: 'Contact Us', fr: 'Contactez-nous', es: 'Contáctanos' },
    'back': { ar: 'الرجوع', en: 'Back', fr: 'Retour', es: 'Volver' },
    'call': { ar: 'اتصال فيديو', en: 'Video Call', fr: 'Appel vidéo', es: 'Videollamada' },
    'payment': { ar: 'إتمام عملية الدفع', en: 'Complete Payment', fr: 'Finaliser le paiement', es: 'Completar pago' },
    'admin-dashboard': { ar: 'لوحة المشرفين', en: 'Admin Dashboard', fr: 'Tableau de bord admin', es: 'Panel de administración' },
    'superadmin-dashboard': { ar: 'لوحة المسؤول', en: 'Super Admin Dashboard', fr: 'Tableau de bord super admin', es: 'Panel de súper administrador' }
};

// وظائف إضافية
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (!sidebar || !overlay) return;
    
    if (sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        overlay.style.display = 'none';
        sidebar.style.right = '-300px';
    } else {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        overlay.style.display = 'block';
        sidebar.style.right = '0px';
    }
}

function showAdminDashboard() {
    document.getElementById('mainScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    toggleSidebar();
    displayDoctorsList();
}

function showSuperAdminDashboard() {
    document.getElementById('mainScreen').style.display = 'none';
    document.getElementById('superadminDashboard').style.display = 'block';
    toggleSidebar();
    updateStats();
}

// دالة لوحة المسؤول المتقدمة
function showSuperAdminPanel() {
    window.location.href = 'super-admin-panel.html';
}

// دالة سحب الأموال
function withdrawCash() {
    const cashAmount = document.getElementById('cashAmount');
    if (cashAmount) {
        showNotification('تم سحب الأموال بنجاح', 'تم تحويل المبلغ إلى حسابك البنكي');
        cashAmount.textContent = '$0';
        localStorage.setItem('medichat_payments', JSON.stringify([]));
    }
}

function displayDoctorsList() {
    const doctorsList = document.getElementById('doctorsList');
    if (!doctorsList) return;
    
    doctorsList.innerHTML = doctors.map(doctor => `
        <div class="doctor-card ${doctor.isActive ? 'active-doctor' : 'inactive-doctor'}" onclick="showDoctorControlPanel(${doctor.id})" style="cursor: pointer;">
            <div class="doctor-status-indicator ${doctor.isActive ? 'active' : 'inactive'}">
                <i class="fas ${doctor.isActive ? 'fa-check' : 'fa-times'}"></i>
            </div>
            <img src="${doctor.image}" alt="${doctor.name[currentLanguage]}">
            <div class="doctor-info">
                <h3>${doctor.name[currentLanguage]}</h3>
                <p>${doctor.specialty[currentLanguage]}</p>
                <div class="doctor-stats">
                    <span><i class="fas fa-star"></i> ${doctor.rating}</span>
                    <span class="doctor-activity-status ${doctor.isActive ? 'active' : 'inactive'}">
                        <i class="fas ${doctor.isActive ? 'fa-circle' : 'fa-circle'}"></i>
                        ${doctor.isActive ? 'متصل' : 'غير متصل'}
                    </span>
                </div>
            </div>
            <div class="doctor-actions" onclick="event.stopPropagation();">
                <button onclick="toggleDoctorStatus(${doctor.id})" class="${doctor.isActive ? 'deactivate-btn' : 'activate-btn'}">
                    ${doctor.isActive ? 'إيقاف' : 'تفعيل'}
                </button>
            </div>
        </div>
    `).join('');
}

// عرض لوحة تحكم الطبيب
function showDoctorControlPanel(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    // حفظ اللغة الحالية
    localStorage.setItem('medichat_language', currentLanguage);
    
    // حفظ بيانات الطبيب للوحة التحكم
    const doctorInfo = {
        id: doctorId,
        currentLanguage: currentLanguage
    };
    
    localStorage.setItem('selectedDoctor', JSON.stringify(doctorInfo));
    localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
    
    // فتح لوحة تحكم الطبيب الجديدة
    window.location.href = `doctor-admin-panel.html?id=${doctorId}`;
}

function toggleDoctorStatus(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    // تبديل الحالة
    doctor.isActive = !doctor.isActive;
    
    // تحديث localStorage
    localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
    
    // تحديث العرض في لوحة المشرفين
    displayDoctorsList();
    
    // تحديث العرض في الشاشة الرئيسية
    displayDoctors();
    
    // تحديث الإحصائيات
    updateStats();
    
    // إظهار رسالة تأكيد
    const statusText = doctor.isActive ? 'تم تفعيل الطبيب' : 'تم إيقاف الطبيب';
    showNotification('تم التحديث', statusText, doctor.isActive ? 'success' : 'warning');
}



// عرض لوحة إضافة طبيب جديد
function showAddDoctorPanel() {
    // حفظ اللغة الحالية
    localStorage.setItem('medichat_language', currentLanguage);
    localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
    window.location.href = 'add-doctor.html';
}

// دالة لربط زر الهيدر بلوحة إضافة الطبيب
function showAddDoctorForm() {
    showAddDoctorPanel();
}

// جعل الدوال متاحة عالمياً
window.toggleDoctorStatus = toggleDoctorStatus;
window.showAddDoctorPanel = showAddDoctorPanel;
window.showAddDoctorForm = showAddDoctorForm;
window.showSuperAdminPanel = showSuperAdminPanel;

function showNotification(title, message, type = 'success') {
    const overlay = document.getElementById('notificationOverlay');
    const titleEl = document.getElementById('notificationTitle');
    const messageEl = document.getElementById('notificationMessage');
    const iconEl = document.getElementById('notificationIcon');
    
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    // تغيير الأيقونة حسب النوع
    iconEl.innerHTML = type === 'success' ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-circle"></i>';
    
    overlay.style.display = 'flex';
    
    // إخفاء تلقائي بعد 3 ثوان
    setTimeout(() => {
        hideNotification();
    }, 3000);
}

function hideNotification() {
    document.getElementById('notificationOverlay').style.display = 'none';
}

function payWithCreditCard(event) {
    event.preventDefault();
    
    // محاكاة عملية الدفع
    showNotification('تم الدفع بنجاح', 'سيتم توصيلك بالطبيب قريباً');
    
    setTimeout(() => {
        document.getElementById('paymentScreen').style.display = 'none';
        document.getElementById('videoCallContainer').style.display = 'flex';
        
        // تحديث اسم الطبيب في المكالمة
        const doctor = doctors.find(d => d.id === window.currentDoctorId);
        if (doctor) {
            document.getElementById('callDoctorName').textContent = `مكالمة مع ${doctor.name[currentLanguage]}`;
            doctor.activeCall = true;
            updateStats();
        }
    }, 2000);
}

function payWithPaypal(event) {
    event.preventDefault();
    payWithCreditCard(event); // نفس العملية
}

function endVideoCall() {
    const doctor = doctors.find(d => d.id === window.currentDoctorId);
    if (doctor) {
        doctor.activeCall = false;
        updateStats();
    }
    
    document.getElementById('videoCallContainer').style.display = 'none';
    goToMain();
}

// تهيئة الموقع
function initSite() {
    // استرجاع اللغة المحفوظة
    const savedLanguage = localStorage.getItem('medichat_language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    }
    
    // تحميل بيانات الأطباء من localStorage إذا كانت موجودة
    const savedDoctors = localStorage.getItem('medichat_doctors');
    if (savedDoctors) {
        try {
            doctors = JSON.parse(savedDoctors);
        } catch (error) {
            console.error('خطأ في تحميل بيانات الأطباء:', error);
        }
    }
    
    // حفظ المدفوعات في localStorage إذا لم تكن موجودة
    if (!localStorage.getItem('medichat_payments')) {
        localStorage.setItem('medichat_payments', JSON.stringify(confirmedPayments));
    }
    
    // تحديث الإحصائيات
    updateStats();
    
    // تأكد من أن الشاشة الرئيسية تستخدم flex display
    const mainScreen = document.getElementById('mainScreen');
    if (mainScreen) mainScreen.style.display = 'flex';
    
    // عرض الأطباء
    displayDoctors();
    
    // تحديث اللغة
    updateLanguageDisplay();
    
    // إضافة مستمعي الأحداث
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.language-dropdown')) {
            const dropdown = document.getElementById('languageDropdown');
            if (dropdown) dropdown.style.display = 'none';
        }
    });
}

// إحصائيات النظام
function updateStats() {
    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(d => d.isActive).length;
    const inactiveDoctors = totalDoctors - activeDoctors;
    const activeCalls = doctors.filter(d => d.activeCall).length;
    
    const totalDoctorsEl = document.getElementById('totalDoctors');
    const activeDoctorsEl = document.getElementById('activeDoctors');
    const inactiveDoctorsEl = document.getElementById('inactiveDoctors');
    const activeCallsEl = document.getElementById('activeCalls');
    
    if (totalDoctorsEl) totalDoctorsEl.textContent = totalDoctors;
    if (activeDoctorsEl) activeDoctorsEl.textContent = activeDoctors;
    if (inactiveDoctorsEl) inactiveDoctorsEl.textContent = inactiveDoctors;
    if (activeCallsEl) activeCallsEl.textContent = activeCalls;
}



// اختيار طبيب
function selectDoctor(doctorId) {
    window.currentDoctorId = doctorId;
    const doctor = doctors.find(d => d.id === doctorId);
    
    if (!doctor) return;
    
    document.getElementById('selectedDoctorName').textContent = doctor.name[currentLanguage];
    document.getElementById('selectedDoctorSpecialty').textContent = doctor.specialty[currentLanguage];
    document.getElementById('selectedDoctorPrice').textContent = `${doctor.price} ريال`;
    document.getElementById('selectedDoctorImage').src = doctor.image;
    
    document.getElementById('mainScreen').style.display = 'none';
    document.getElementById('paymentScreen').style.display = 'block';
}



// وظائف المكالمة
function toggleMute() {
    const muteBtn = document.getElementById('muteBtn');
    const icon = muteBtn.querySelector('i');
    
    if (icon.classList.contains('fa-microphone')) {
        icon.classList.remove('fa-microphone');
        icon.classList.add('fa-microphone-slash');
        muteBtn.classList.add('muted');
    } else {
        icon.classList.remove('fa-microphone-slash');
        icon.classList.add('fa-microphone');
        muteBtn.classList.remove('muted');
    }
}

function toggleCamera() {
    const cameraBtn = document.getElementById('cameraBtn');
    const icon = cameraBtn.querySelector('i');
    
    if (icon.classList.contains('fa-video')) {
        icon.classList.remove('fa-video');
        icon.classList.add('fa-video-slash');
        cameraBtn.classList.add('disabled');
    } else {
        icon.classList.remove('fa-video-slash');
        icon.classList.add('fa-video');
        cameraBtn.classList.remove('disabled');
    }
}

// تغيير اللغة
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('medichat_language', lang);
    updateLanguageDisplay();
    displayDoctors();
    displayDoctorsList();
}

// جعل دالة تغيير اللغة متاحة عالمياً
window.changeLanguage = changeLanguage;

// ربط زر اتصل بنا مع قسم التواصل في الفوتر
function scrollToContact() {
    const contactSection = document.getElementById('contactSection');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// تشغيل الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initSite();
    
    // ربط زر اتصل بنا
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', scrollToContact);
    }
});