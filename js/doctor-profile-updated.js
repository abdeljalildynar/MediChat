// ملف JavaScript المحدث للملف الشخصي للطبيب - إصدار محسن

// متغيرات عامة
let doctorData = {};
let currentLanguage = 'ar';

// قاعدة بيانات الأطباء الكاملة مع معلومات مختلفة لكل طبيب
const doctorsDatabase = {
    1: {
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
        bio: {
            ar: "طبيب أسرة معتمد مع أكثر من 10 سنوات خبرة في تشخيص وعلاج الأمراض الشائعة والمزمنة. يقدم استشارات طبية شاملة لجميع أفراد الأسرة باستخدام أحدث الطرق العلاجية.",
            en: "Board-certified family physician with over 10 years of experience in diagnosing and treating common and chronic diseases.",
            fr: "Médecin de famille certifié avec plus de 10 ans d'expérience dans le diagnostic et le traitement des maladies courantes.",
            es: "Médico de familia certificado con más de 10 años de experiencia en el diagnóstico y tratamiento de enfermedades comunes."
        },
        image: "https://i.pravatar.cc/150?img=1",
        email: "ahmed@medichat.com",
        phone: "0123456789",
        rating: 4.8,
        experience: 10,
        experienceDetails: "متخصص في طب الأسرة والطب الباطني مع خبرة واسعة في علاج الأمراض المزمنة",
        specializations: {
            ar: ["طب الأسرة", "الطب الباطني", "طب الأطفال"],
            en: ["Family Medicine", "Internal Medicine", "Pediatrics"],
            fr: ["Médecine familiale", "Médecine interne", "Pédiatrie"],
            es: ["Medicina Familiar", "Medicina Interna", "Pediatría"]
        },
        workExperience: [
            {
                period: "2020 - الآن",
                position: "طبيب أسرة أول - مستشفى الملك فهد",
                description: "إدارة وعلاج المرضى في قسم طب الأسرة، تقديم الاستشارات الطبية الشاملة",
                details: [
                    "تشخيص وعلاج أكثر من 2000 حالة سنوياً",
                    "إدارة فريق طبي مكون من 8 أطباء مقيمين",
                    "تطوير برامج الرعاية الصحية الوقائية"
                ]
            },
            {
                period: "2015 - 2020",
                position: "طبيب مقيم - مستشفى الجامعة",
                description: "التدريب في مختلف الأقسام الطبية واكتساب الخبرة العملية",
                details: [
                    "التدريب في أقسام الطب الباطني والجراحة",
                    "المناوبات الطبية في قسم الطوارئ"
                ]
            }
        ],
        education: [
            {
                degree: "دكتوراه في الطب - جامعة الملك سعود",
                period: "2009 - 2015",
                description: "تخصص طب ��لأسرة والمجتمع"
            },
            {
                degree: "البورد السعودي لطب الأسرة",
                period: "2018",
                description: "شهادة معتمدة من الهيئة السعودية للتخصصات الصحية"
            }
        ]
    },
    2: {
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
        bio: {
            ar: "معالجة نفسية مرخصة متخصصة في علاج القلق والاكتئاب واضطرابات ما بعد الصدمة. تقدم جلسات علاجية فردية وجماعية بأحدث الأساليب العلمية المعتمدة.",
            en: "Licensed psychotherapist specializing in treating anxiety, depression, and post-traumatic stress disorders.",
            fr: "Psychothérapeute agréée spécialisée dans le traitement de l'anxiété, de la dépression et des troubles de stress post-traumatique.",
            es: "Psicoterapeuta licenciada especializada en el tratamiento de ansiedad, depresión y trastornos de estrés postraumático."
        },
        image: "https://i.pravatar.cc/150?img=5",
        email: "sara@medichat.com",
        phone: "0123456790",
        rating: 4.9,
        experience: 8,
        experienceDetails: "متخصصة في العلاج النفسي المعرفي السلوكي وعلاج اضطرابات القلق والمزاج",
        specializations: {
            ar: ["العلاج النفسي", "علاج القلق", "علاج الاكتئاب"],
            en: ["Psychotherapy", "Anxiety Treatment", "Depression Treatment"],
            fr: ["Psychothérapie", "Traitement de l'anxiété", "Traitement de la dépression"],
            es: ["Psicoterapia", "Tratamiento de ansiedad", "Tratamiento de depresión"]
        },
        workExperience: [
            {
                period: "2018 - الآن",
                position: "أخصائية نفسية أولى - مركز الصحة النفسية",
                description: "تقديم العلاج النفسي للمرضى الذين يعانون من اضطرابات نفسية مختلفة",
                details: [
                    "علاج أكثر من 500 حالة نفسية سنوياً",
                    "تطوير برامج العلاج الجماعي",
                    "التدريب والإشراف على الأخصائيين الجدد"
                ]
            },
            {
                period: "2016 - 2018",
                position: "أخصائية نفسية - مستشفى الأمل",
                description: "العمل في قسم الطب النفسي وتقديم الاستشارات النفسية",
                details: [
                    "تقييم الحالات النفسية الطارئة",
                    "وضع خطط العلاج النفسي"
                ]
            }
        ],
        education: [
            {
                degree: "ماجستير في علم النفس الإكلينيكي - جامعة الملك عبدالعزيز",
                period: "2014 - 2016",
                description: "تخصص في العلاج النفسي والتشخيص"
            },
            {
                degree: "بكالوريوس علم النفس - جامعة أم القرى",
                period: "2010 - 2014",
                description: "تخصص علم النفس العام"
            }
        ]
    },
    3: {
        name: {
            ar: "د. يوسف خالد",
            en: "Dr. Youssef Khaled",
            fr: "Dr. Youssef Khaled",
            es: "Dr. Youssef Khaled"
        },
        specialty: {
            ar: "أخصائي تغذية",
            en: "Nutrition Specialist",
            fr: "Spécialiste en nutrition",
            es: "Especialista en Nutrición"
        },
        bio: {
            ar: "خبير تغذية علاجية معتمد يساعدك في وضع خطط غذائية شخصية لإنقاص الوزن، بناء العضلات، أو التعامل مع الحالات المرضية مثل السكري وضغط الدم.",
            en: "Certified therapeutic nutrition expert who helps you develop personalized diet plans for weight loss, muscle building, or managing medical conditions.",
            fr: "Expert certifié en nutrition thérapeutique qui vous aide à élaborer des plans alimentaires personnalisés.",
            es: "Experto certificado en nutrición terapéutica que te ayuda a desarrollar planes dietéticos personalizados."
        },
        image: "https://i.pravatar.cc/150?img=11",
        email: "youssef@medichat.com",
        phone: "0123456791",
        rating: 4.7,
        experience: 7,
        experienceDetails: "متخصص في التغذية العلاجية وتغذية الرياضيين مع خبرة في علاج السمنة",
        specializations: {
            ar: ["التغذية العلاجية", "تغذية الرياضيين", "علاج السمنة"],
            en: ["Therapeutic Nutrition", "Sports Nutrition", "Obesity Treatment"],
            fr: ["Nutrition thérapeutique", "Nutrition sportive", "Traitement de l'obésité"],
            es: ["Nutrición terapéutica", "Nutrición deportiva", "Tratamiento de obesidad"]
        },
        workExperience: [
            {
                period: "2019 - الآن",
                position: "أخصائي تغذية أول - مركز اللياقة الطبي",
                description: "وضع برامج غذائية متخصصة للمرضى والرياضيين",
                details: [
                    "إعداد أكثر من 1000 برنامج غذائي سنوياً",
                    "متابعة حالات السمنة والنحافة",
                    "تطوير برامج التغذية الرياضية"
                ]
            },
            {
                period: "2017 - 2019",
                position: "أخصائي تغذية - مستشفى الحياة",
                description: "العمل في قسم التغذية العلاجية",
                details: [
                    "وضع الأنظمة الغذائية للمرضى",
                    "متابعة حالات السكري وضغط الدم"
                ]
            }
        ],
        education: [
            {
                degree: "ماجستير في التغذية العلاجية - جامعة الملك سعود",
                period: "2015 - 2017",
                description: "تخصص في التغذية العلاجية والإكلينيكية"
            },
            {
                degree: "بكالوريوس علوم الأغذية والتغذية - جامعة الملك فيصل",
                period: "2011 - 2015",
                description: "تخصص علوم التغذية"
            }
        ]
    },
    4: {
        name: {
            ar: "د. لينا وائل",
            en: "Dr. Lina Wael",
            fr: "Dr. Lina Wael",
            es: "Dr. Lina Wael"
        },
        specialty: {
            ar: "أخصائية أطفال",
            en: "Pediatrician",
            fr: "Pédiatre",
            es: "Pediatra"
        },
        bio: {
            ar: "طبيبة أطفال استشارية ذات خبرة واسعة في رعاية حديثي الولادة والمراهقين، متخصصة في متابعة النمو والتطور وتطعيمات الأطفال والاستشارات التربوية.",
            en: "Consultant pediatrician with extensive experience in caring for newborns and adolescents, specializing in growth and development follow-up.",
            fr: "Pédiatre consultante avec une vaste expérience dans les soins aux nouveau-nés et aux adolescents.",
            es: "Pediatra consultora con amplia experiencia en el cuidado de recién nacidos y adolescentes."
        },
        image: "https://i.pravatar.cc/150?img=7",
        email: "lina@medichat.com",
        phone: "0123456792",
        rating: 4.9,
        experience: 12,
        experienceDetails: "استشارية أطفال مع خبرة 12 سنة في طب حديثي الولادة والعناية المركزة",
        specializations: {
            ar: ["طب الأطفال", "طب حديثي الولادة", "التطعيمات"],
            en: ["Pediatrics", "Neonatology", "Vaccinations"],
            fr: ["Pédiatrie", "Néonatologie", "Vaccinations"],
            es: ["Pediatría", "Neonatología", "Vacunaciones"]
        },
        workExperience: [
            {
                period: "2015 - الآن",
                position: "استشارية أطفال - مستشفى الأطفال التخصصي",
                description: "رعاية الأطفال من الولادة حتى سن المراهقة",
                details: [
                    "فحص ومتابعة أكثر من 3000 طفل سنوياً",
                    "إدارة وحدة ال��ناية المركزة للأطفال",
                    "تطوير برامج التطعيمات"
                ]
            },
            {
                period: "2012 - 2015",
                position: "أخصائية أطفال - مستشفى الملك فهد",
                description: "العمل في قسم طب الأطفال العام",
                details: [
                    "علاج الأمراض الشائعة عند الأطفال",
                    "متابعة النمو والتطور"
                ]
            }
        ],
        education: [
            {
                degree: "زمالة طب الأطفال - مستشفى الملك فيصل التخصصي",
                period: "2010 - 2012",
                description: "تدريب متقدم في طب الأطفال"
            },
            {
                degree: "دكتوراه في الطب - جامعة الملك عبدالعزيز",
                period: "2004 - 2010",
                description: "تخصص طب الأطفال"
            }
        ]
    }
};

// ترجمة النصوص
const translations = {
    ar: {
        "home": "الرئيسية",
        "admin-dashboard": "لوحة تحكم المشرفين",
        "superadmin-dashboard": "لوحة تحكم المسؤول",
        "video-call": "مكالمة فيديو",
        "payment": "الدفع",
        "book-appointment": "حجز موعد",
        "about": "نبذة",
        "experience": "الخبرة",
        "education": "التعليم",
        "reviews": "التقييمات",
        "schedule": "المواعيد",
        "about-doctor": "نبذة عن الطبيب",
        "specializations": "التخصصات",
        "languages": "اللغات",
        "work-experience": "الخبرة العملية",
        "education-background": "الخلفية التعليمية",
        "patient-reviews": "تقييمات المرضى",
        "available-times": "الأوقات المتاحة",
        "patients": "مريض",
        "years-experience": "سنوات خبرة",
        "call-with": "مكالمة مع",
        "end-call": "إنهاء المكالمة",
        "loading": "جاري تحميل غرفة الفيديو...",
        "search-placeholder": "ابحث عن طبيب...",
        "online-now": "متصل الآن",
        "offline": "غير متصل"
    },
    en: {
        "home": "Home",
        "admin-dashboard": "Admin Dashboard",
        "superadmin-dashboard": "Super Admin Dashboard",
        "video-call": "Video Call",
        "payment": "Payment",
        "book-appointment": "Book Appointment",
        "about": "About",
        "experience": "Experience",
        "education": "Education",
        "reviews": "Reviews",
        "schedule": "Schedule",
        "about-doctor": "About Doctor",
        "specializations": "Specializations",
        "languages": "Languages",
        "work-experience": "Work Experience",
        "education-background": "Educational Background",
        "patient-reviews": "Patient Reviews",
        "available-times": "Available Times",
        "patients": "patients",
        "years-experience": "years experience",
        "call-with": "Call with",
        "end-call": "End Call",
        "loading": "Loading video room...",
        "search-placeholder": "Search for a doctor...",
        "online-now": "Online now",
        "offline": "Offline"
    }
};

// ===== Overrides from Admin Dashboard =====
function getDoctorsOverrides() {
    try { 
        return JSON.parse(localStorage.getItem('doctorsOverrides') || '{}'); 
    } catch (e) { 
        return {}; 
    }
}
function getDoctorOverride(doctorId) {
    const o = getDoctorsOverrides();
    return o[doctorId] || {};
}

// توليد تقييمات مختلفة لكل طبيب
function generateReviews(doctorId) {
    const reviewsData = {
        1: [
            { name: "محمد أحمد", avatar: "م", rating: 5, text: "طبيب ممتاز في طب الأسرة، شرح لي حالتي بوضوح وقدم العلاج المناسب.", date: "منذ أسبوع" },
            { name: "فاطمة علي", avatar: "ف", rating: 5, text: "خدمة ممتازة ووقت انتظار قصير. الطبيب محترف جداً في التعامل.", date: "منذ أسبوعين" },
            { name: "عبدالله محمد", avatar: "ع", rating: 4, text: "طبيب جيد ومتفهم، ساعدني كثيراً في علاج مشكلتي الصحية.", date: "منذ شهر" }
        ],
        2: [
            { name: "نورا سالم", avatar: "ن", rating: 5, text: "د. سارة ساعدتني كثيراً في التغلب على القلق. أسلوبها في العلاج رائع.", date: "منذ 3 أيام" },
            { name: "أحمد خالد", avatar: "أ", rating: 5, text: "معالجة نفسية ممتازة، تفهم المشكلة وتقدم حلول عملية.", date: "منذ أسبوع" },
            { name: "مريم عبدالله", avatar: "م", rating: 4, text: "جلسات مفيدة جداً، أشعر بتحسن كبير بعد العلاج.", date: "منذ أسبوعين" }
        ],
        3: [
            { name: "سعد ا��أحمد", avatar: "س", rating: 5, text: "د. يوسف وضع لي برنامج غذائي ممتاز، فقدت 15 كيلو في 3 أشهر.", date: "منذ يومين" },
            { name: "ليلى محمد", avatar: "ل", rating: 4, text: "خبير تغذية محترف، ساعدني في تنظيم نظامي الغذائي.", date: "منذ أسبوع" },
            { name: "خالد عبدالعزيز", avatar: "خ", rating: 5, text: "برنامج غذائي مناسب للرياضيين، نتائج ممتازة.", date: "منذ 10 أيام" }
        ],
        4: [
            { name: "أم سارة", avatar: "أ", rating: 5, text: "د. لينا طبيبة أطفال رائعة، ابنتي تحبها كثيراً.", date: "منذ يوم" },
            { name: "أبو محمد", avatar: "أ", rating: 5, text: "خبرة واسعة في طب الأطفال، تتعامل مع الأطفال بحب وصبر.", date: "منذ 4 أيام" },
            { name: "أم أحمد", avatar: "أ", rating: 4, text: "طبيبة ممتازة، متابعة دقيقة لنمو وتطور الطفل.", date: "منذ أسبوع" }
        ]
    };
    
    return reviewsData[doctorId] || reviewsData[1];
}

// تحميل بيانات الطبيب من localStorage أو قاعدة البيانات
async function loadDoctorFromStorage() {
    const selectedDoctor = localStorage.getItem('selectedDoctor');
    console.log('🔍 محاولة تحميل بيانات الطبيب من localStorage:', selectedDoctor);
    
    if (selectedDoctor) {
        try {
            const doctorInfo = JSON.parse(selectedDoctor);
            console.log('📋 بيانات الطبيب المحفوظة:', doctorInfo);
            
            currentLanguage = doctorInfo.currentLanguage || 'ar';
            
            // تحديث اللغة
            document.documentElement.lang = currentLanguage;
            document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
            const currentLangElement = document.getElementById('currentLang');
            if (currentLangElement) {
                currentLangElement.textContent = getLanguageName(currentLanguage);
            }
            
            const doctorId = doctorInfo.id;
            console.log('🆔 ID الطبيب:', doctorId);
            
            // أولاً: محاولة تحميل من قائمة الأطباء المحفوظة في localStorage
            const savedDoctors = localStorage.getItem('medichat_doctors');
            let doctorsFromStorage = [];
            
            if (savedDoctors) {
                try {
                    doctorsFromStorage = JSON.parse(savedDoctors);
                    console.log('📋 تم تحميل قائمة الأطباء من localStorage:', doctorsFromStorage.length);
                } catch (e) {
                    console.log('❌ خطأ في تحليل قائمة الأطباء من localStorage');
                }
            }
            
            // البحث عن الطبيب في القائمة المحفوظة
            const doctorFromStorage = doctorsFromStorage.find(d => d.id === doctorId);
            
            if (doctorFromStorage) {
                console.log('✅ تم العثور على الطبيب في localStorage:', doctorFromStorage.name);
                
                doctorData = {
                    id: doctorFromStorage.id,
                    name: doctorFromStorage.name[currentLanguage] || doctorFromStorage.name.ar,
                    specialty: doctorFromStorage.specialty[currentLanguage] || doctorFromStorage.specialty.ar,
                    rating: doctorFromStorage.rating || 4.5,
                    patientCount: "250+",
                    experience: 10,
                    experienceDetails: "متخصص في " + (doctorFromStorage.specialty[currentLanguage] || doctorFromStorage.specialty.ar),
                    bio: doctorFromStorage.bio[currentLanguage] || doctorFromStorage.bio.ar || 'لا توجد معلومات',
                    image: doctorFromStorage.image,
                    email: doctorFromStorage.email || '',
                    phone: doctorFromStorage.phone || '',
                    specializations: [doctorFromStorage.specialty[currentLanguage] || doctorFromStorage.specialty.ar],
                    languages: ["العربية", "الإنجليزية"],
                    workExperience: doctorFromStorage.experiences || [
                        {
                            period: "2020 - الآن",
                            position: `${doctorFromStorage.specialty[currentLanguage] || doctorFromStorage.specialty.ar} - مستشفى متخصص`,
                            description: "تقديم الخدمات الطبية المتخصصة",
                            details: [
                                "تشخيص وعلاج الحالات المختلفة",
                                "تقديم الاستشارات الطبية"
                            ]
                        }
                    ],
                    education: doctorFromStorage.education || [
                        {
                            degree: "دكتوراه في الطب",
                            period: "2010 - 2016",
                            description: `تخصص ${doctorFromStorage.specialty[currentLanguage] || doctorFromStorage.specialty.ar}`
                        }
                    ],
                    reviews: generateReviews(doctorId)
                };
            } else {
                console.log('⚠️ لم يتم العثور على الطبيب في localStorage، البحث في قاعدة البيانات المحلية');
                
                // الرجوع إلى قاعدة البيانات المحلية
                const doctorFromDB = doctorsDatabase[doctorId];
                
                if (doctorFromDB) {
                    doctorData = {
                        id: doctorId,
                        name: doctorFromDB.name[currentLanguage] || doctorFromDB.name.ar,
                        specialty: doctorFromDB.specialty[currentLanguage] || doctorFromDB.specialty.ar,
                        rating: doctorFromDB.rating,
                        patientCount: "250+",
                        experience: doctorFromDB.experience,
                        experienceDetails: doctorFromDB.experienceDetails,
                        bio: doctorFromDB.bio[currentLanguage] || doctorFromDB.bio.ar,
                        image: doctorFromDB.image,
                        email: doctorFromDB.email,
                        phone: doctorFromDB.phone,
                        specializations: doctorFromDB.specializations[currentLanguage] || doctorFromDB.specializations.ar,
                        languages: ["العربية", "الإنجليزية", "الفرنسية"],
                        workExperience: doctorFromDB.workExperience,
                        education: doctorFromDB.education,
                        reviews: generateReviews(doctorId)
                    };
                } else {
                    doctorData = getDefaultDoctorData();
                }
            }
            
            // دمج التعديلات القادمة من لوحة التحكم (Overrides)
            const o = getDoctorOverride(doctorId);
            if (o) {
                if (o.name && o.name[currentLanguage]) doctorData.name = o.name[currentLanguage];
                if (o.specialty && o.specialty[currentLanguage]) doctorData.specialty = o.specialty[currentLanguage];
                if (o.bio && o.bio[currentLanguage]) doctorData.bio = o.bio[currentLanguage];
                if (typeof o.rating !== 'undefined') doctorData.rating = o.rating;
                if (typeof o.experience !== 'undefined') doctorData.experience = o.experience;
                if (typeof o.experienceDetails !== 'undefined') doctorData.experienceDetails = o.experienceDetails;
                if (o.image) doctorData.image = o.image;
                if (o.coverImage) doctorData.coverImage = o.coverImage;
                if (o.email) doctorData.email = o.email;
                if (o.phone) doctorData.phone = o.phone;
                if (o.specializations && (o.specializations[currentLanguage] || o.specializations.ar)) {
                    doctorData.specializations = o.specializations[currentLanguage] || o.specializations.ar;
                }
                if (Array.isArray(o.languages)) doctorData.languages = o.languages;
                if (Array.isArray(o.workExperience)) doctorData.workExperience = o.workExperience;
                if (Array.isArray(o.education)) doctorData.education = o.education;
            }

            console.log('✅ تم إعداد بيانات الطبيب مع دمج التعديلات:', doctorData.name);
            return true;
            
        } catch (error) {
            console.error('❌ خطأ في تحميل بيانات الطبيب:', error);
            return false;
        }
    }
    
    console.log('⚠️ لا توجد بيانات محفوظة، سيتم استخدام البيانات الافتراضية');
    return false;
}

// بيانات الطبيب الافتراضية
function getDefaultDoctorData() {
    console.log('🔄 استخدام ا��بيانات الافتراضية');
    return {
        id: 1,
        name: "د. أحمد محمد",
        specialty: "أخصائي طب الأسرة",
        rating: 4.8,
        patientCount: "250+",
        experience: 10,
        experienceDetails: "متخصص في طب الأسرة والطب الباطني مع خبرة واسعة في علاج الأمراض المزمنة",
        bio: "طبيب أسرة معتمد مع أكثر من 10 سنوات خبرة. متخصص في تشخيص وعلاج الأمراض الشائعة والمزمنة.",
        image: "https://i.pravatar.cc/150?img=1",
        email: "doctor@medichat.com",
        phone: "0123456789",
        specializations: ["طب الأسرة", "الطب الباطني"],
        languages: ["العربية", "الإنجليزية", "الفرنسية"],
        workExperience: [
            {
                period: "2020 - الآن",
                position: "طبيب أسرة أول - مستشفى الملك فهد",
                description: "إدارة وعلاج المرضى في قسم طب الأسرة",
                details: [
                    "تشخيص وعلاج أكثر من 2000 حالة سنوياً",
                    "إدارة فريق طبي مكون من 8 أطباء مقيمين"
                ]
            }
        ],
        education: [
            {
                degree: "دكتوراه في الطب - جامعة الملك سعود",
                period: "2009 - 2015",
                description: "تخصص طب الأسرة والمجتمع"
            }
        ],
        reviews: generateReviews(1)
    };
}

// تحميل بيانات الطبيب عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 بدء تحميل صفحة الملف الشخصي للطبيب');
    
    // تحميل بيانات الطبيب من localStorage أو قاعدة البيانات
    if (!(await loadDoctorFromStorage())) {
        doctorData = getDefaultDoctorData();
    }
    
    console.log('📋 البيانات النهائية للطبيب:', doctorData);
    
    loadDoctorProfile();
    initializeCalendar();
    setupEventListeners();
    updateTranslations();
    updateDoctorImage();
    updateOnlineStatus();
    
    // تحديث حالة النشاط كل 5 ثوان
    setInterval(() => {
        updateOnlineStatus();
    }, 5000);
    
    console.log('✅ تم تحميل صفحة الملف الشخصي بنجاح');
});

// تحميل بيانات الملف الشخصي
function loadDoctorProfile() {
    console.log('📝 بدء تحميل بيانات الملف الشخصي');
    
    // تحديث المعلومات الأساسية
    const elements = {
        doctorName: document.getElementById('doctorName'),
        doctorSpecialty: document.getElementById('doctorSpecialty'),
        doctorRating: document.getElementById('doctorRating'),
        patientCount: document.getElementById('patientCount'),
        experience: document.getElementById('experience'),
        doctorBio: document.getElementById('doctorBio')
    };

    if (elements.doctorName) {
        elements.doctorName.textContent = doctorData.name;
        console.log('✅ تم تحديث اسم الطبيب:', doctorData.name);
    }
    if (elements.doctorSpecialty) {
        elements.doctorSpecialty.textContent = doctorData.specialty;
        console.log('✅ تم تحديث تخصص الطبيب:', doctorData.specialty);
    }
    if (elements.doctorRating) elements.doctorRating.textContent = doctorData.rating;
    if (elements.patientCount) elements.patientCount.textContent = doctorData.patientCount;
    if (elements.experience) elements.experience.textContent = doctorData.experience;
    if (elements.doctorBio) elements.doctorBio.textContent = doctorData.bio;

    // تحديث بطاقة ملخص الخبرة
    const experienceYears = document.getElementById('experienceYears');
    const experienceDescription = document.getElementById('experienceDescription');
    console.log('🔍 البحث عن عناصر بطاقة الخبرة:');
    console.log('experienceYears:', experienceYears);
    console.log('experienceDescription:', experienceDescription);
    console.log('doctorData.experience:', doctorData.experience);
    console.log('doctorData.experienceDetails:', doctorData.experienceDetails);
    
    if (experienceYears) {
        experienceYears.textContent = doctorData.experience;
        console.log('✅ تم تحديث سنوات الخبرة:', doctorData.experience);
    } else {
        console.log('❌ لم يتم العثور على عنصر experienceYears');
    }
    
    if (experienceDescription) {
        experienceDescription.textContent = doctorData.experienceDetails;
        console.log('✅ تم تحديث وصف الخبرة:', doctorData.experienceDetails);
    } else {
        console.log('❌ لم يتم العثور على عنصر experienceDescription');
    }

    // تحديث التخصصات
    const specializationsList = document.getElementById('specializationsList');
    if (specializationsList && doctorData.specializations) {
        specializationsList.innerHTML = '';
        doctorData.specializations.forEach(spec => {
            const tag = document.createElement('span');
            tag.className = 'specialization-tag';
            tag.textContent = spec;
            specializationsList.appendChild(tag);
        });
        console.log('✅ تم تحديث التخصصات:', doctorData.specializations);
    }

    // تحديث اللغات
    const languagesList = document.getElementById('languagesList');
    if (languagesList && doctorData.languages) {
        languagesList.innerHTML = '';
        doctorData.languages.forEach(lang => {
            const tag = document.createElement('span');
            tag.className = 'language-tag';
            tag.textContent = lang;
            languagesList.appendChild(tag);
        });
    }

    // تحديث الخبرة العملية
    const experienceTimeline = document.getElementById('experienceTimeline');
    if (experienceTimeline && doctorData.workExperience) {
        experienceTimeline.innerHTML = '';
        doctorData.workExperience.forEach(exp => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            
            let detailsHtml = '';
            if (exp.details && exp.details.length > 0) {
                detailsHtml = `
                    <div class="experience-details">
                        <ul>
                            ${exp.details.map(detail => `<li>${detail}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
            
            timelineItem.innerHTML = `
                <div class="timeline-date">${exp.period}</div>
                <div class="timeline-content">
                    <h4>${exp.position}</h4>
                    <p>${exp.description}</p>
                    ${detailsHtml}
                </div>
            `;
            experienceTimeline.appendChild(timelineItem);
        });
        console.log('✅ تم تحديث الخبرة العملية');
    }

    // تحديث التعليم
    const educationList = document.getElementById('educationList');
    if (educationList && doctorData.education) {
        educationList.innerHTML = '';
        doctorData.education.forEach(edu => {
            const educationItem = document.createElement('div');
            educationItem.className = 'education-item';
            educationItem.innerHTML = `
                <div class="education-icon">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="education-details">
                    <h4>${edu.degree}</h4>
                    <p>${edu.period}</p>
                    <p>${edu.description}</p>
                </div>
            `;
            educationList.appendChild(educationItem);
        });
        console.log('✅ تم تحديث التعليم');
    }

    // تحديث التقييمات
    const reviewsList = document.getElementById('reviewsList');
    if (reviewsList && doctorData.reviews) {
        reviewsList.innerHTML = '';
        doctorData.reviews.forEach(review => {
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';
            
            const stars = Array(5).fill().map((_, i) => 
                `<i class="fas fa-star${i < review.rating ? '' : ' far'}"></i>`
            ).join('');

            reviewItem.innerHTML = `
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${review.avatar}</div>
                    <div class="reviewer-details">
                        <h5>${review.name}</h5>
                        <div class="review-rating">
                            ${stars}
                        </div>
                    </div>
                </div>
                <p class="review-text">${review.text}</p>
                <div class="review-date">${review.date}</div>
            `;
            reviewsList.appendChild(reviewItem);
        });
        console.log('✅ تم تحديث التقييمات');
    }
    
    console.log('✅ تم تحميل جميع بيانات الملف الشخصي بنجاح');
}

// تحديث صورة الطبيب وصورة الغلاف
function updateDoctorImage() {
    // تحديث صورة الملف الشخصي
    if (doctorData.image) {
        const profilePicture = document.getElementById('profilePicture');
        if (profilePicture) {
            profilePicture.style.backgroundImage = `url('${doctorData.image}')`;
            profilePicture.style.backgroundSize = 'cover';
            profilePicture.style.backgroundPosition = 'center';
            profilePicture.style.backgroundRepeat = 'no-repeat';
            console.log('✅ تم تحديث صورة الطبيب:', doctorData.image);
        }
    }
    
    // تحديث صورة الغلاف
    const coverPhoto = document.getElementById('coverPhoto');
    if (coverPhoto && doctorData.id) {
        // إذا كانت هناك صورة غلاف مخصصة من لوحة التحكم، استخدمها
        if (doctorData.coverImage) {
            coverPhoto.style.backgroundImage = `url('${doctorData.coverImage}')`;
            coverPhoto.style.backgroundSize = 'cover';
            coverPhoto.style.backgroundPosition = 'center';
            coverPhoto.classList.remove('doctor-1', 'doctor-2', 'doctor-3', 'doctor-4');
            console.log('✅ تم تطبيق صورة الغلاف المخصصة');
        } else {
            // الافتراضي: حسب الـ ID
            coverPhoto.style.backgroundImage = '';
            coverPhoto.classList.remove('doctor-1', 'doctor-2', 'doctor-3', 'doctor-4');
            coverPhoto.classList.add(`doctor-${doctorData.id}`);
            console.log('✅ تم تحديث صورة الغلاف للطبيب:', doctorData.id);
        }
    }
}

// ترجمة النص
function translate(key) {
    return translations[currentLanguage] && translations[currentLanguage][key] ? translations[currentLanguage][key] : key;
}

// تحديث حالة الاتصال بناءً على حالة نشاط الطبيب
function updateOnlineStatus() {
    const onlineStatus = document.getElementById('onlineStatus');
    
    if (onlineStatus) {
        // التحقق من حالة نشاط الطبيب
        let isActive = true; // افتراضي
        
        if (doctorData && typeof doctorData.isActive !== 'undefined') {
            isActive = doctorData.isActive;
        }
        
        if (isActive) {
            onlineStatus.style.background = 'var(--primary-color)';
            onlineStatus.title = translate('online-now');
        } else {
            onlineStatus.style.background = '#f44336'; // أحمر للطبيب غير النشط
            onlineStatus.title = translate('offline');
        }
    }
}

// تبديل التبويبات
function switchProfileTab(tabName) {
    console.log('🔄 تبديل التبويب إلى:', tabName);
    
    // إزالة الفئة النشطة من جميع التبويبات والمحتوى
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // إضافة الفئة النشطة للتبويب والمحتوى المحدد
    const tabButton = document.querySelector(`[data-tab="${tabName}"]`);
    const tabContent = document.getElementById(tabName);
    
    if (tabButton) {
        tabButton.classList.add('active');
        console.log('✅ تم تفعيل زر التبويب:', tabName);
    }
    
    if (tabContent) {
        tabContent.classList.add('active');
        console.log('✅ تم تفعيل محتوى التبويب:', tabName);
        
        // إذا كان التبويب المفعل هو "الخبرة"، تحديث بطاقة الخبرة
        if (tabName === 'experience') {
            console.log('🔄 تحديث بطاقة الخبرة عند تفعيل التبويب');
            updateExperienceCard();
        }
    }
}

// وظيفة منفصلة لتحديث بطاقة الخبرة
function updateExperienceCard() {
    const experienceYears = document.getElementById('experienceYears');
    const experienceDescription = document.getElementById('experienceDescription');
    
    console.log('🔍 تحديث بطاقة الخبرة:');
    console.log('experienceYears:', experienceYears);
    console.log('experienceDescription:', experienceDescription);
    console.log('doctorData.experience:', doctorData.experience);
    console.log('doctorData.experienceDetails:', doctorData.experienceDetails);
    
    if (experienceYears && doctorData.experience) {
        experienceYears.textContent = doctorData.experience;
        console.log('✅ تم تحديث سنوات الخبرة:', doctorData.experience);
    }
    
    if (experienceDescription && doctorData.experienceDetails) {
        experienceDescription.textContent = doctorData.experienceDetails;
        console.log('✅ تم تحديث وصف الخبرة:', doctorData.experienceDetails);
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    console.log('🎧 إعداد مستمعي الأحداث...');
    
    // معالجات أحداث التبويبات
    document.querySelectorAll('.tab-button').forEach((btn, index) => {
        const tabName = btn.getAttribute('data-tab');
        console.log(`🔧 إعداد مستمع الحدث للتبويب ${index}:`, tabName);
        
        btn.addEventListener('click', function(event) {
            event.preventDefault();
            const tabName = this.getAttribute('data-tab');
            console.log('👆 تم النقر على التبويب:', tabName);
            
            if (tabName) {
                switchProfileTab(tabName);
            }
        });
    });

    // معالجات أح��اث القائمة الجانبية
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', toggleSidebar);
    }

    // معالجات أحداث تغيير اللغة
    document.querySelectorAll('.dropdown-content a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.textContent === 'العربية' ? 'ar' : 
                        this.textContent === 'English' ? 'en' :
                        this.textContent === 'Français' ? 'fr' : 'es';
            changeLanguage(lang);
        });
    });

    // إغلاق القائمة المنسدلة للغة عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.language-dropdown')) {
            const dropdown = document.getElementById('languageDropdown');
            if (dropdown) {
                dropdown.style.display = 'none';
            }
        }
    });
    
    console.log('✅ تم إعداد جميع مستمعي الأحداث');
}

// بدء مكالمة فيديو
function startVideoCall() {
    const videoContainer = document.getElementById('videoCallContainer');
    const doctorName = document.getElementById('doctorName');
    const callDoctorName = document.getElementById('callDoctorName');
    
    if (callDoctorName && doctorName) {
        callDoctorName.textContent = `${translate('call-with')} ${doctorName.textContent}`;
    }
    
    if (videoContainer) {
        videoContainer.style.display = 'flex';
        
        setTimeout(() => {
            const waitingMessage = document.getElementById('waitingMessage');
            const iframe = document.getElementById('jitsiIframe');
            
            if (waitingMessage) waitingMessage.style.display = 'none';
            if (iframe) {
                iframe.src = `https://meet.jit.si/doctor-${Date.now()}`;
            }
        }, 2000);
    }
}

// إنهاء مكالمة الفيديو
function endVideoCall() {
    const videoContainer = document.getElementById('videoCallContainer');
    const iframe = document.getElementById('jitsiIframe');
    const waitingMessage = document.getElementById('waitingMessage');
    
    if (videoContainer) videoContainer.style.display = 'none';
    if (iframe) iframe.src = '';
    if (waitingMessage) waitingMessage.style.display = 'flex';
}

// حجز موعد
function bookAppointment() {
    switchProfileTab('schedule');
}

// تهيئة التقويم
function initializeCalendar() {
    const calendarDays = document.getElementById('calendarDays');
    if (!calendarDays) return;
    
    const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
    
    calendarDays.innerHTML = '';
    
    days.forEach((day, index) => {
        const dayColumn = document.createElement('div');
        dayColumn.className = 'day-column';
        
        const dayHeader = document.createElement('div');
        dayHeader.className = 'day-header';
        dayHeader.textContent = day;
        dayColumn.appendChild(dayHeader);
        
        const timeSlotsContainer = document.createElement('div');
        timeSlotsContainer.className = 'time-slots';
        
        timeSlots.forEach(time => {
            const timeSlot = document.createElement('button');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            
            const random = Math.random();
            if (random > 0.7) {
                timeSlot.classList.add('booked');
                timeSlot.disabled = true;
            } else {
                timeSlot.classList.add('available');
                timeSlot.addEventListener('click', function() {
                    document.querySelectorAll('.time-slot.selected').forEach(slot => {
                        slot.classList.remove('selected');
                        slot.classList.add('available');
                    });
                    
                    this.classList.remove('available');
                    this.classList.add('selected');
                    
                    showBookingConfirmation(day, time);
                });
            }
            
            timeSlotsContainer.appendChild(timeSlot);
        });
        
        dayColumn.appendChild(timeSlotsContainer);
        calendarDays.appendChild(dayColumn);
    });
}

// إظهار نافذة تأكيد الحجز
function showBookingConfirmation(day, time) {
    const confirmation = confirm(`هل تريد حجز موعد يوم ${day} في الساعة ${time}؟`);
    if (confirmation) {
        alert('تم حجز الموعد بنجاح! سيتم إرسال تأكيد عبر البريد الإلكتروني.');
        
        const selectedSlot = document.querySelector('.time-slot.selected');
        if (selectedSlot) {
            selectedSlot.classList.remove('selected');
            selectedSlot.classList.add('booked');
            selectedSlot.disabled = true;
            selectedSlot.textContent = time + ' (محجوز)';
        }
    } else {
        const selectedSlot = document.querySelector('.time-slot.selected');
        if (selectedSlot) {
            selectedSlot.classList.remove('selected');
            selectedSlot.classList.add('available');
        }
    }
}

// التنقل في التقويم
function previousWeek() {
    const currentWeekElement = document.getElementById('currentWeek');
    if (currentWeekElement) {
        currentWeekElement.textContent = 'الأسبوع السابق';
    }
    initializeCalendar();
}

function nextWeek() {
    const currentWeekElement = document.getElementById('currentWeek');
    if (currentWeekElement) {
        currentWeekElement.textContent = 'الأسبوع التالي';
    }
    initializeCalendar();
}

// تحديث الترجمات
function updateTranslations() {
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });
}

// تغيير اللغة
function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const currentLangElement = document.getElementById('currentLang');
    if (currentLangElement) {
        currentLangElement.textContent = getLanguageName(lang);
    }
    updateTranslations();
    updateOnlineStatus(); // تحديث حالة الاتصال بعد تغيير اللغة
}

// الحصول على اسم اللغة
function getLanguageName(code) {
    const names = {
        'ar': 'العربية',
        'en': 'English',
        'fr': 'Français',
        'es': 'Español'
    };
    return names[code] || code;
}


// فتح/إغلاق القائمة الجانبية
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (!sidebar || !overlay) return;
    
    if (sidebar.style.right === '0px' || sidebar.classList.contains('show')) {
        sidebar.style.right = '-300px';
        sidebar.classList.remove('show');
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 300);
    } else {
        sidebar.style.right = '0px';
        sidebar.classList.add('show');
        overlay.style.display = 'block';
        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 10);
    }
}

// فتح/إغلاق قائمة اللغات
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
        if (dropdown.style.display === 'block') {
            dropdown.style.display = 'none';
        } else {
            dropdown.style.display = 'block';
        }
    }
}

// عرض لوحة تحكم المشرفين
function showAdminDashboard() {
    window.location.href = 'index.html';
}

// عرض لوحة تحكم المسؤول
function showSuperAdminDashboard() {
    window.location.href = 'index.html';
}

// الدفع
function makePayment() {
    window.location.href = 'index.html';
}

// تحديث حالة الاتصال كل 30 ثانية
setInterval(updateOnlineStatus, 30000);

// تحديث الوقت الحالي في التقويم
function updateCurrentWeek() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    
    const currentWeekElement = document.getElementById('currentWeek');
    if (currentWeekElement) {
        currentWeekElement.textContent = `الأسبوع الحالي - ${now.toLocaleDateString('ar-SA', options)}`;
    }
}

// تحديث الأسبوع الحالي عند التحميل
document.addEventListener('DOMContentLoaded', updateCurrentWeek);

console.log('🎯 تم تحميل ملف doctor-profile-updated.js بنجاح');