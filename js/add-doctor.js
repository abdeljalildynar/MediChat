// لوحة إضافة طبيب جديد - JavaScript

let experienceCount = 0;
let educationCount = 0;

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    addExperience(); // إضافة خبرة افتراضية
    addEducation();  // إضافة تعليم افتراضي
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // رفع الصور
    document.getElementById('profileImageInput').addEventListener('change', function(e) {
        handleImageUpload(e, 'profileImg');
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

// جمع بيانات النموذج
function collectFormData() {
    // إنشاء ID جديد للطبيب
    const newId = Date.now();
    
    const formData = {
        id: newId,
        name: {
            ar: document.getElementById('nameAr').value || 'طبيب جديد',
            en: document.getElementById('nameEn').value || 'New Doctor',
            fr: document.getElementById('nameEn').value || 'New Doctor',
            es: document.getElementById('nameEn').value || 'New Doctor'
        },
        specialty: {
            ar: document.getElementById('specialtyAr').value || 'طبيب عام',
            en: document.getElementById('specialtyEn').value || 'General Practitioner',
            fr: document.getElementById('specialtyEn').value || 'General Practitioner',
            es: document.getElementById('specialtyEn').value || 'General Practitioner'
        },
        bio: {
            ar: document.getElementById('bioAr').value || '',
            en: document.getElementById('bioEn').value || '',
            fr: document.getElementById('bioEn').value || '',
            es: document.getElementById('bioEn').value || ''
        },
        email: document.getElementById('email').value || `doctor${newId}@medichat.com`,
        phone: document.getElementById('phone').value || '0123456789',
        experience: parseInt(document.getElementById('experience').value) || 0,
        rating: parseFloat(document.getElementById('rating').value) || 4.5,
        price: parseInt(document.getElementById('price').value) || 200,
        image: document.getElementById('profileImg').src,
        isActive: document.getElementById('isActive').checked,
        activeCall: false,
        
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

// إضافة طبيب جديد
function addNewDoctor() {
    try {
        // التحقق من البيانات الأساسية
        const nameAr = document.getElementById('nameAr').value.trim();
        const nameEn = document.getElementById('nameEn').value.trim();
        const email = document.getElementById('email').value.trim();
        
        if (!nameAr || !nameEn || !email) {
            alert('يرجى ملء الحقول الأساسية: الاسم بالعربية والإنجليزية والبريد الإلكتروني');
            return;
        }
        
        const newDoctor = collectFormData();
        
        // تحميل قائمة الأطباء الحالية
        const doctorsData = JSON.parse(localStorage.getItem('medichat_doctors') || '[]');
        
        // إضافة الطبيب الجديد
        doctorsData.push(newDoctor);
        
        // حفظ في localStorage
        localStorage.setItem('medichat_doctors', JSON.stringify(doctorsData));
        
        // تحديث النافذة الأصلية إذا كانت مفتوحة
        if (window.opener && !window.opener.closed) {
            window.opener.doctors = doctorsData;
            if (window.opener.displayDoctorsList) window.opener.displayDoctorsList();
            if (window.opener.displayDoctors) window.opener.displayDoctors();
            if (window.opener.updateStats) window.opener.updateStats();
        }
        
        // إظهار رسالة النجاح
        showConfirmation();
        
    } catch (error) {
        console.error('خطأ في إضافة الطبيب:', error);
        alert('حدث خطأ أثناء إضافة الطبيب');
    }
}

// إظهار رسالة التأكيد
function showConfirmation() {
    document.getElementById('confirmationOverlay').style.display = 'flex';
}

// إخفاء رسالة التأكيد والعودة
function hideConfirmation() {
    document.getElementById('confirmationOverlay').style.display = 'none';
    // العودة للصفحة الرئيسية بعد ثانيتين
    setTimeout(() => {
        goBack();
    }, 1000);
}

// العودة للصفحة السابقة
function goBack() {
    window.location.href = 'index.html';
}