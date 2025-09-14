// لوحة تحكم الطبيب - JavaScript

let doctorData = {};
let currentLanguage = 'ar';
let experienceCount = 0;
let educationCount = 0;

// تحميل بيانات الطبيب عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    loadDoctorData();
    setupEventListeners();
});

// تحميل بيانات الطبيب
function loadDoctorData() {
    try {
        const selectedDoctor = localStorage.getItem('selectedDoctor');
        const doctorsData = localStorage.getItem('medichat_doctors');
        
        if (selectedDoctor && doctorsData) {
            const doctorInfo = JSON.parse(selectedDoctor);
            const doctors = JSON.parse(doctorsData);
            
            doctorData = doctors.find(d => d.id === doctorInfo.id);
            currentLanguage = doctorInfo.currentLanguage || 'ar';
            
            if (doctorData) {
                populateForm();
            }
        }
    } catch (error) {
        console.error('خطأ في تحميل بيانات الطبيب:', error);
    }
}

// ملء النموذج ببيانات الطبيب
function populateForm() {
    // المعلومات الأساسية
    document.getElementById('nameAr').value = doctorData.name?.ar || '';
    document.getElementById('nameEn').value = doctorData.name?.en || '';
    document.getElementById('specialtyAr').value = doctorData.specialty?.ar || '';
    document.getElementById('specialtyEn').value = doctorData.specialty?.en || '';
    document.getElementById('email').value = doctorData.email || '';
    document.getElementById('phone').value = doctorData.phone || '';
    document.getElementById('experience').value = doctorData.experience || 0;
    document.getElementById('rating').value = doctorData.rating || 4.5;
    document.getElementById('bioAr').value = doctorData.bio?.ar || '';
    document.getElementById('bioEn').value = doctorData.bio?.en || '';
    
    // الصور
    if (doctorData.image) {
        document.getElementById('profileImg').src = doctorData.image;
    }
    
    // التخصصات
    if (doctorData.specializations) {
        document.getElementById('specializationsAr').value = 
            Array.isArray(doctorData.specializations.ar) ? 
            doctorData.specializations.ar.join(', ') : '';
        document.getElementById('specializationsEn').value = 
            Array.isArray(doctorData.specializations.en) ? 
            doctorData.specializations.en.join(', ') : '';
    }
    
    // اللغات
    if (doctorData.languages && Array.isArray(doctorData.languages)) {
        document.getElementById('languages').value = doctorData.languages.join(', ');
    }
    
    // حالة النشاط
    document.getElementById('isActive').checked = doctorData.isActive || false;
    
    // الخبرة العملية
    loadExperience();
    
    // التعليم
    loadEducation();
}

// تحميل الخبرة العملية
function loadExperience() {
    const container = document.getElementById('experienceContainer');
    container.innerHTML = '';
    experienceCount = 0;
    
    if (doctorData.workExperience && Array.isArray(doctorData.workExperience)) {
        doctorData.workExperience.forEach(exp => {
            addExperienceItem(exp);
        });
    }
    
    if (experienceCount === 0) {
        addExperience();
    }
}

// تحميل التعليم
function loadEducation() {
    const container = document.getElementById('educationContainer');
    container.innerHTML = '';
    educationCount = 0;
    
    if (doctorData.education && Array.isArray(doctorData.education)) {
        doctorData.education.forEach(edu => {
            addEducationItem(edu);
        });
    }
    
    if (educationCount === 0) {
        addEducation();
    }
}

// إضافة خبرة جديدة
function addExperience() {
    addExperienceItem({
        period: '',
        position: '',
        description: '',
        details: []
    });
}

// إضافة عنصر خبرة
function addExperienceItem(exp) {
    const container = document.getElementById('experienceContainer');
    const expId = `exp_${experienceCount++}`;
    
    const expDiv = document.createElement('div');
    expDiv.className = 'experience-item';
    expDiv.id = expId;
    
    expDiv.innerHTML = `
        <div class="item-header">
            <h4>خبرة عملية ${experienceCount}</h4>
            <button type="button" class="remove-btn" onclick="removeExperience('${expId}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        
        <div class="form-grid">
            <div class="form-group">
                <label>الفترة الزمنية</label>
                <input type="text" class="exp-period" value="${exp.period}" placeholder="2020 - الآن">
            </div>
            
            <div class="form-group">
                <label>المنصب</label>
                <input type="text" class="exp-position" value="${exp.position}" placeholder="طبيب أسرة أول">
            </div>
        </div>
        
        <div class="form-group">
            <label>الوصف</label>
            <textarea class="exp-description" rows="3" placeholder="وصف المهام والمسؤوليات...">${exp.description}</textarea>
        </div>
        
        <div class="form-group">
            <label>التفاصيل (سطر واحد لكل نقطة)</label>
            <textarea class="exp-details" rows="4" placeholder="تشخيص وعلاج أكثر من 2000 حالة سنوياً
إدارة فريق طبي مكون من 8 أطباء مقيمين">${Array.isArray(exp.details) ? exp.details.join('\n') : ''}</textarea>
        </div>
    `;
    
    container.appendChild(expDiv);
}

// إزالة خبرة
function removeExperience(expId) {
    const element = document.getElementById(expId);
    if (element) {
        element.remove();
    }
}

// إضافة تعليم جديد
function addEducation() {
    addEducationItem({
        degree: '',
        period: '',
        description: ''
    });
}

// إضافة عنصر تعليم
function addEducationItem(edu) {
    const container = document.getElementById('educationContainer');
    const eduId = `edu_${educationCount++}`;
    
    const eduDiv = document.createElement('div');
    eduDiv.className = 'education-item';
    eduDiv.id = eduId;
    
    eduDiv.innerHTML = `
        <div class="item-header">
            <h4>مؤهل تعليمي ${educationCount}</h4>
            <button type="button" class="remove-btn" onclick="removeEducation('${eduId}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        
        <div class="form-grid">
            <div class="form-group">
                <label>الدرجة العلمية</label>
                <input type="text" class="edu-degree" value="${edu.degree}" placeholder="دكتوراه في الطب">
            </div>
            
            <div class="form-group">
                <label>الفترة الزمنية</label>
                <input type="text" class="edu-period" value="${edu.period}" placeholder="2009 - 2015">
            </div>
        </div>
        
        <div class="form-group">
            <label>الوصف</label>
            <textarea class="edu-description" rows="2" placeholder="تخصص طب الأسرة والمجتمع">${edu.description}</textarea>
        </div>
    `;
    
    container.appendChild(eduDiv);
}

// إزالة تعليم
function removeEducation(eduId) {
    const element = document.getElementById(eduId);
    if (element) {
        element.remove();
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // رفع الصور
    document.getElementById('profileImageInput').addEventListener('change', function(e) {
        handleImageUpload(e, 'profileImg');
    });
    
    document.getElementById('coverImageInput').addEventListener('change', function(e) {
        handleImageUpload(e, 'coverImg');
    });
    
    // مراقبة تغيير حالة النشاط
    document.getElementById('isActive').addEventListener('change', function(e) {
        updateDoctorStatus(e.target.checked);
    });
}

// معالجة رفع الصور
function handleImageUpload(event, imgId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById(imgId).src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// جمع بيانات النموذج
function collectFormData() {
    const formData = {
        id: doctorData.id,
        name: {
            ar: document.getElementById('nameAr').value,
            en: document.getElementById('nameEn').value,
            fr: document.getElementById('nameEn').value, // نسخ من الإنجليزية
            es: document.getElementById('nameEn').value   // نسخ من الإنجليزية
        },
        specialty: {
            ar: document.getElementById('specialtyAr').value,
            en: document.getElementById('specialtyEn').value,
            fr: document.getElementById('specialtyEn').value, // نسخ من الإنجليزية
            es: document.getElementById('specialtyEn').value   // نسخ من الإنجليزية
        },
        bio: {
            ar: document.getElementById('bioAr').value,
            en: document.getElementById('bioEn').value,
            fr: document.getElementById('bioEn').value, // نسخ من الإنجليزية
            es: document.getElementById('bioEn').value   // نسخ من الإنجليزية
        },
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        experience: parseInt(document.getElementById('experience').value) || 0,
        rating: parseFloat(document.getElementById('rating').value) || 4.5,
        image: document.getElementById('profileImg').src,
        coverImage: document.getElementById('coverImg').src,
        isActive: document.getElementById('isActive').checked,
        
        // التخصصات
        specializations: {
            ar: document.getElementById('specializationsAr').value.split(',').map(s => s.trim()).filter(s => s),
            en: document.getElementById('specializationsEn').value.split(',').map(s => s.trim()).filter(s => s),
            fr: document.getElementById('specializationsEn').value.split(',').map(s => s.trim()).filter(s => s),
            es: document.getElementById('specializationsEn').value.split(',').map(s => s.trim()).filter(s => s)
        },
        
        // اللغات
        languages: document.getElementById('languages').value.split(',').map(s => s.trim()).filter(s => s),
        
        // الخبرة العملية
        workExperience: [],
        
        // التعليم
        education: []
    };
    
    // جمع الخبرة العملية
    document.querySelectorAll('.experience-item').forEach(item => {
        const exp = {
            period: item.querySelector('.exp-period').value,
            position: item.querySelector('.exp-position').value,
            description: item.querySelector('.exp-description').value,
            details: item.querySelector('.exp-details').value.split('\n').map(s => s.trim()).filter(s => s)
        };
        
        if (exp.period || exp.position || exp.description) {
            formData.workExperience.push(exp);
        }
    });
    
    // جمع التعليم
    document.querySelectorAll('.education-item').forEach(item => {
        const edu = {
            degree: item.querySelector('.edu-degree').value,
            period: item.querySelector('.edu-period').value,
            description: item.querySelector('.edu-description').value
        };
        
        if (edu.degree || edu.period || edu.description) {
            formData.education.push(edu);
        }
    });
    
    return formData;
}

// تحديث حالة نشاط الطبيب
function updateDoctorStatus(isActive) {
    try {
        // تحديث بيانات الطبيب في localStorage
        const doctorsData = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
        const doctorIndex = doctorsData.findIndex(d => d.id === doctorData.id);
        
        if (doctorIndex !== -1) {
            doctorsData[doctorIndex].isActive = isActive;
            doctorData.isActive = isActive;
            
            // حفظ في localStorage
            localStorage.setItem('medichat_doctors', JSON.stringify(doctorsData));
            
            // استخدام toggleDoctorStatus من النافذة الأصلية
            if (window.opener && !window.opener.closed && window.opener.toggleDoctorStatus) {
                // تحديث بيانات الأطباء في النافذة الأصلية
                window.opener.doctors = doctorsData;
                
                // استدعاء تحديث العروض من خلال toggleDoctorStatus
                if (window.opener.displayDoctorsList) window.opener.displayDoctorsList();
                if (window.opener.displayDoctors) window.opener.displayDoctors();
                if (window.opener.updateStats) window.opener.updateStats();
            }
            
            // إظهار رسالة تأكيد
            const statusText = isActive ? 'تم تفعيل الطبيب بنجاح' : 'تم إيقاف نشاط الطبيب';
            showStatusMessage(statusText, isActive ? 'success' : 'warning');
        }
    } catch (error) {
        console.error('خطأ في تحديث حالة النشاط:', error);
    }
}

// حفظ جميع التغييرات
function saveAllChanges() {
    try {
        const formData = collectFormData();
        
        // تحديث بيانات الطبيب في localStorage
        const doctorsData = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
        const doctorIndex = doctorsData.findIndex(d => d.id === doctorData.id);
        
        if (doctorIndex !== -1) {
            // دمج البيانات الجديدة مع البيانات الموجودة
            doctorsData[doctorIndex] = { ...doctorsData[doctorIndex], ...formData };
            
            // حفظ في localStorage
            localStorage.setItem('medichat_doctors', JSON.stringify(doctorsData));
            
            // إظهار رسالة النجاح
            showConfirmation();
        }
    } catch (error) {
        console.error('خطأ في حفظ البيانات:', error);
        alert('حدث خطأ أثناء حفظ البيانات');
    }
}

// إظهار رسالة التأكيد
function showConfirmation() {
    document.getElementById('confirmationOverlay').style.display = 'flex';
}

// إخفاء رسالة التأكيد
function hideConfirmation() {
    document.getElementById('confirmationOverlay').style.display = 'none';
}

// إظهار رسالة الحالة
function showStatusMessage(message, type = 'success') {
    // إنشاء عنصر الرسالة
    const messageDiv = document.createElement('div');
    messageDiv.className = `status-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#4CAF50' : '#FF9800'};
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(messageDiv);
    
    // إزالة الرسالة بعد 3 ثوان
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// العودة للصفحة السابقة
function goBack() {
    window.location.href = 'index.html';
}