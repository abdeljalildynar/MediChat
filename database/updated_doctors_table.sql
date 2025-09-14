-- حذف جميع البيانات القديمة وإعادة إنشاء الجدول
DROP TABLE IF EXISTS doctors CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- جدول الأطباء الشامل مع جميع الأعمدة المطلوبة

CREATE TABLE doctors (
    id SERIAL PRIMARY KEY,
    
    -- معلومات الاسم بجميع اللغات
    name_ar VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    name_fr VARCHAR(255),
    name_es VARCHAR(255),
    
    -- معلومات التخصص بجميع اللغات
    specialty_ar VARCHAR(255) NOT NULL,
    specialty_en VARCHAR(255),
    specialty_fr VARCHAR(255),
    specialty_es VARCHAR(255),
    
    -- السيرة الذاتية بجميع اللغات
    bio_ar TEXT,
    bio_en TEXT,
    bio_fr TEXT,
    bio_es TEXT,
    
    -- معلومات الاتصال
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    
    -- الصور
    profile_image_url TEXT,
    
    -- التقييم والحالة
    rating DECIMAL(2,1) DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
    is_active BOOLEAN DEFAULT true,
    
    -- معلومات إضافية بسيطة
    years_of_experience INTEGER DEFAULT 0,
    
    -- معلومات الدراسة
    degree_ar VARCHAR(255),
    degree_en VARCHAR(255),
    university_ar VARCHAR(255),
    university_en VARCHAR(255),
    graduation_year INTEGER,
    
    -- معلومات النظام
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- إدراج بيانات تجريبية
INSERT INTO doctors (
    name_ar, name_en, 
    specialty_ar, specialty_en,
    bio_ar, bio_en,
    email, phone, 
    profile_image_url,
    rating, years_of_experience,
    degree_ar, degree_en, university_ar, university_en, graduation_year
) VALUES 
(
    'د. أحمد محمد', 'Dr. Ahmed Mohamed',
    'أخصائي طب الأسرة', 'Family Medicine Specialist',
    'طبيب أسرة معتمد مع أكثر من 10 سنوات خبرة في تشخيص وعلاج الأمراض الشائعة والمزمنة', 
    'Board-certified family physician with over 10 years of experience in diagnosing and treating common and chronic diseases',
    'ahmed@medichat.com', '0123456789',
    'https://i.pravatar.cc/150?img=1',
    4.8, 10,
    'دكتوراه في الطب', 'Doctor of Medicine', 'جامعة الملك سعود', 'King Saud University', 2015
),
(
    'د. سارة علي', 'Dr. Sara Ali',
    'أخصائية نفسية', 'Psychologist',
    'معالجة نفسية مرخصة متخصصة في علاج القلق والاكتئاب واضطرابات ما بعد الصدمة',
    'Licensed psychotherapist specializing in treating anxiety, depression, and post-traumatic stress disorders',
    'sara@medichat.com', '0123456790',
    'https://i.pravatar.cc/150?img=5',
    4.9, 8,
    'ماجستير علم النفس', 'Master of Psychology', 'جامعة الملك عبدالعزيز', 'King Abdulaziz University', 2018
),
(
    'د. خالد العتيبي', 'Dr. Khalid Al-Otaibi',
    'أخصائي عظام ومفاصل', 'Orthopedic Surgeon',
    'جراح عظام ومفاصل متخصص في جراحة العمود الفقري والمفاصل الصناعية',
    'Orthopedic surgeon specializing in spine surgery and joint replacement',
    'khalid@medichat.com', '0123456793',
    'https://i.pravatar.cc/150?img=7',
    4.6, 14,
    'دكتوراه جراحة عظام', 'PhD in Orthopedic Surgery', 'جامعة الملك خالد', 'King Khalid University', 2011
),
(
    'د. لينا الأحمد', 'Dr. Lina Al-Ahmad',
    'أخصائية جلدية', 'Dermatologist',
    'أخصائية أمراض جلدية وتجميل مع خبرة في علاج الأمراض الجلدية المختلفة',
    'Dermatologist and cosmetic specialist with experience in treating various skin conditions',
    'lina@medichat.com', '0123456794',
    'https://i.pravatar.cc/150?img=11',
    4.8, 9,
    'ماجستير أمراض جلدية', 'Master in Dermatology', 'جامعة الإمام عبدالرحمن', 'Imam Abdulrahman University', 2016
);

-- إنشاء الفهارس لتحسين الأداء
CREATE INDEX idx_doctors_active ON doctors(is_active);
CREATE INDEX idx_doctors_specialty ON doctors(specialty_ar, specialty_en);
CREATE INDEX idx_doctors_rating ON doctors(rating);

-- إنشاء trigger لتحديث updated_at تلقائياً
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_doctors_updated_at 
    BEFORE UPDATE ON doctors 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- تفعيل Row Level Security (RLS)
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

-- إنشاء سياسة RLS للقراءة (يمكن للجميع قراءة الأطباء النشطين)
CREATE POLICY doctors_select_policy ON doctors
    FOR SELECT
    USING (is_active = true);

-- إنشاء سياسة RLS للإدراج (السماح للجميع بإضافة أطباء)
CREATE POLICY doctors_insert_policy ON doctors
    FOR INSERT
    WITH CHECK (true);

-- إنشاء سياسة RLS للتحديث (السماح بتحديث البيانات)
CREATE POLICY doctors_update_policy ON doctors
    FOR UPDATE
    USING (true)
    WITH CHECK (true);

-- منح الصلاحيات
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;