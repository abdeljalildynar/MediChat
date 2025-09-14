// تحديث بيانات الأطباء لتشمل الخبرة والتعليم
doctors.forEach((doctor, index) => {
    if (!doctor.experience) {
        doctor.experience = [
            {
                position: "طبيب أول",
                company: "مستشفى الملك فهد",
                startYear: 2020,
                endYear: 2024,
                description: "تقديم الرعاية الطبية الشاملة للمرضى"
            }
        ];
    }
    
    if (!doctor.education) {
        doctor.education = [
            {
                degree: "بكالوريوس الطب والجراحة",
                major: doctor.specialty.ar,
                university: "جامعة الملك سعود",
                year: 2018
            }
        ];
    }
});

// وظائف إضافة الخبرة والتعليم في النموذج
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>المنصب</label>
                <input type="text" class="exp-position" placeholder="طبيب أسرة">
            </div>
            <div class="form-group">
                <label>المؤسسة</label>
                <input type="text" class="exp-company" placeholder="مستشفى الملك فهد">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>من سنة</label>
                <input type="number" class="exp-start" placeholder="2020" min="1990" max="2025">
            </div>
            <div class="form-group">
                <label>إلى سنة</label>
                <input type="number" class="exp-end" placeholder="2024" min="1990" max="2025">
            </div>
        </div>
        <div class="form-group full-width">
            <label>وصف المهام</label>
            <textarea class="exp-description" placeholder="وصف مختصر للمهام والمسؤوليات..." rows="2"></textarea>
        </div>
        <button type="button" class="remove-btn" onclick="removeExperience(this)">
            <i class="fas fa-trash"></i> حذف
        </button>
    `;
    container.appendChild(newItem);
}

function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>الدرجة العلمية</label>
                <input type="text" class="edu-degree" placeholder="بكالوريوس الطب والجراحة">
            </div>
            <div class="form-group">
                <label>التخصص</label>
                <input type="text" class="edu-major" placeholder="طب الأسرة">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>الجامعة</label>
                <input type="text" class="edu-university" placeholder="جامعة الملك سعود">
            </div>
            <div class="form-group">
                <label>سنة التخرج</label>
                <input type="number" class="edu-year" placeholder="2018" min="1990" max="2025">
            </div>
        </div>
        <button type="button" class="remove-btn" onclick="removeEducation(this)">
            <i class="fas fa-trash"></i> حذف
        </button>
    `;
    container.appendChild(newItem);
}

function removeExperience(btn) {
    btn.parentElement.remove();
}

function removeEducation(btn) {
    btn.parentElement.remove();
}

// تحديث دالة إضافة طبيب جديد
function addNewDoctorWithDetails() {
    const nameAr = document.getElementById('new-doctor-name-ar').value.trim();
    const nameEn = document.getElementById('new-doctor-name-en').value.trim();
    const specialtyAr = document.getElementById('new-doctor-specialty-ar').value.trim();
    const specialtyEn = document.getElementById('new-doctor-specialty-en').value.trim();
    const email = document.getElementById('new-doctor-email').value.trim();
    const phone = document.getElementById('new-doctor-phone').value.trim();
    const bio = document.getElementById('new-doctor-bio').value.trim();
    const rating = parseFloat(document.getElementById('new-doctor-rating').value);
    
    if (!nameAr || !nameEn || !specialtyAr || !specialtyEn || !email || !phone || !bio) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    // جمع بيانات الخبرة
    const experienceItems = document.querySelectorAll('.experience-item');
    const experience = [];
    experienceItems.forEach(item => {
        const position = item.querySelector('.exp-position').value.trim();
        const company = item.querySelector('.exp-company').value.trim();
        const startYear = parseInt(item.querySelector('.exp-start').value);
        const endYear = parseInt(item.querySelector('.exp-end').value);
        const description = item.querySelector('.exp-description').value.trim();
        
        if (position && company && startYear && endYear) {
            experience.push({
                position,
                company,
                startYear,
                endYear,
                description
            });
        }
    });
    
    // جمع بيانات التعليم
    const educationItems = document.querySelectorAll('.education-item');
    const education = [];
    educationItems.forEach(item => {
        const degree = item.querySelector('.edu-degree').value.trim();
        const major = item.querySelector('.edu-major').value.trim();
        const university = item.querySelector('.edu-university').value.trim();
        const year = parseInt(item.querySelector('.edu-year').value);
        
        if (degree && major && university && year) {
            education.push({
                degree,
                major,
                university,
                year
            });
        }
    });
    
    const imageUrl = document.getElementById('new-doctor-image').dataset.imageUrl || 
                    `https://i.pravatar.cc/150?img=${doctors.length + 1}`;
    
    const newDoctor = {
        id: doctors.length + 1,
        name: {
            ar: nameAr,
            en: nameEn,
            fr: nameEn,
            es: nameEn
        },
        specialty: {
            ar: specialtyAr,
            en: specialtyEn,
            fr: specialtyEn,
            es: specialtyEn
        },
        bio: {
            ar: bio,
            en: bio,
            fr: bio,
            es: bio
        },
        image: imageUrl,
        email: email,
        phone: phone,
        rating: rating,
        activeCall: false,
        isActive: true,
        totalCalls: 0,
        earnings: 0,
        isSuspended: false,
        experience: experience,
        education: education
    };
    
    doctors.push(newDoctor);
    renderDoctorsCards();
    renderDoctorsList();
    hideAddDoctorForm();
    showSuccessMessage('تم إضافة الطبيب بنجاح مع جميع المعلومات');
}

// تحديث لوحة التحكم لتشمل الخبرة والتعليم
function updateDoctorAdminPanel(index) {
    const doctor = doctors[index];
    
    // إضافة قسم الخبرة في لوحة التحكم
    const experienceSection = `
        <div class="experience-management-section">
            <h3><i class="fas fa-briefcase"></i> إدارة الخبرة المهنية</h3>
            <div id="doctor-experience-${index}">
                ${doctor.experience.map((exp, expIndex) => `
                    <div class="exp-item">
                        <div class="exp-header">
                            <h4>${exp.position} - ${exp.company}</h4>
                            <span class="exp-period">${exp.startYear} - ${exp.endYear}</span>
                        </div>
                        <p class="exp-desc">${exp.description}</p>
                        <div class="exp-actions">
                            <button class="edit-btn" onclick="editExperience(${index}, ${expIndex})">
                                <i class="fas fa-edit"></i> تعديل
                            </button>
                            <button class="delete-btn" onclick="deleteExperience(${index}, ${expIndex})">
                                <i class="fas fa-trash"></i> حذف
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <button class="add-exp-btn" onclick="addDoctorExperience(${index})">
                <i class="fas fa-plus"></i> إضافة خبرة جديدة
            </button>
        </div>
    `;
    
    // إضافة قسم التعليم في لوحة التحكم
    const educationSection = `
        <div class="education-management-section">
            <h3><i class="fas fa-graduation-cap"></i> إدارة التعليم والمؤهلات</h3>
            <div id="doctor-education-${index}">
                ${doctor.education.map((edu, eduIndex) => `
                    <div class="edu-item">
                        <div class="edu-header">
                            <h4>${edu.degree}</h4>
                            <span class="edu-year">${edu.year}</span>
                        </div>
                        <p class="edu-details">${edu.major} - ${edu.university}</p>
                        <div class="edu-actions">
                            <button class="edit-btn" onclick="editEducation(${index}, ${eduIndex})">
                                <i class="fas fa-edit"></i> تعديل
                            </button>
                            <button class="delete-btn" onclick="deleteEducation(${index}, ${eduIndex})">
                                <i class="fas fa-trash"></i> حذف
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <button class="add-edu-btn" onclick="addDoctorEducation(${index})">
                <i class="fas fa-plus"></i> إضافة مؤهل جديد
            </button>
        </div>
    `;
    
    return { experienceSection, educationSection };
}