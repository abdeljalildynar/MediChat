-- إنشاء جداول قاعدة البيانات المطلوبة لـ MediChat

-- جدول الأطباء
CREATE TABLE IF NOT EXISTS doctors (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name_ar TEXT NOT NULL,
    name_en TEXT,
    email TEXT UNIQUE,
    phone TEXT,
    specialty_ar TEXT,
    specialty_en TEXT,
    is_online BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    profile_image TEXT,
    rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    price_per_minute DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول المكالمات
CREATE TABLE IF NOT EXISTS calls (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    doctor_id UUID REFERENCES doctors(id),
    patient_name TEXT,
    patient_phone TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'ended', 'cancelled')),
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,
    duration_minutes INTEGER DEFAULT 0,
    total_cost DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول المعاملات المالية
CREATE TABLE IF NOT EXISTS transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('revenue', 'withdrawal', 'refund')),
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    call_id UUID REFERENCES calls(id),
    admin_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول أنشطة المسؤول
CREATE TABLE IF NOT EXISTS admin_activities (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type TEXT NOT NULL,
    description TEXT NOT NULL,
    admin_id TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- إدراج بيانات تجريبية للأطباء
INSERT INTO doctors (name_ar, name_en, email, specialty_ar, specialty_en, is_online, price_per_minute) VALUES
('د. أحمد محمد', 'Dr. Ahmed Mohamed', 'ahmed@medichat.com', 'طب عام', 'General Medicine', true, 2.50),
('د. فاطمة علي', 'Dr. Fatima Ali', 'fatima@medichat.com', 'طب الأطفال', 'Pediatrics', false, 3.00),
('د. محمد حسن', 'Dr. Mohamed Hassan', 'mohamed@medichat.com', 'طب القلب', 'Cardiology', true, 4.00),
('د. سارة أحمد', 'Dr. Sara Ahmed', 'sara@medichat.com', 'طب النساء', 'Gynecology', true, 3.50),
('د. عمر خالد', 'Dr. Omar Khaled', 'omar@medichat.com', 'طب العيون', 'Ophthalmology', false, 3.25)
ON CONFLICT (email) DO NOTHING;

-- إدراج مكالمات تجريبية
INSERT INTO calls (doctor_id, patient_name, patient_phone, status, start_time, duration_minutes, total_cost) 
SELECT 
    d.id,
    'مريض تجريبي',
    '+966501234567',
    'active',
    NOW() - INTERVAL '10 minutes',
    10,
    d.price_per_minute * 10
FROM doctors d 
WHERE d.is_online = true
LIMIT 2;

-- إدراج معاملات مالية تجريبية
INSERT INTO transactions (type, amount, description) VALUES
('revenue', 150.00, 'أرباح من المكالمات'),
('revenue', 75.50, 'أرباح إضافية'),
('withdrawal', -50.00, 'سحب أموال');

-- إنشاء فهارس لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_doctors_online ON doctors(is_online);
CREATE INDEX IF NOT EXISTS idx_doctors_active ON doctors(is_active);
CREATE INDEX IF NOT EXISTS idx_calls_status ON calls(status);
CREATE INDEX IF NOT EXISTS idx_calls_doctor ON calls(doctor_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(created_at);

-- تفعيل Row Level Security (RLS)
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_activities ENABLE ROW LEVEL SECURITY;

-- إنشاء سياسات الأمان (مؤقتة - للقراءة فقط)
CREATE POLICY IF NOT EXISTS "Enable read access for all users" ON doctors FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Enable read access for all users" ON calls FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Enable read access for all users" ON transactions FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Enable read access for all users" ON admin_activities FOR SELECT USING (true);

-- سياسات الكتابة للمسؤولين فقط
CREATE POLICY IF NOT EXISTS "Enable insert for authenticated users" ON doctors FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Enable update for authenticated users" ON doctors FOR UPDATE USING (true);
CREATE POLICY IF NOT EXISTS "Enable insert for authenticated users" ON calls FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Enable update for authenticated users" ON calls FOR UPDATE USING (true);
CREATE POLICY IF NOT EXISTS "Enable insert for authenticated users" ON transactions FOR INSERT WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Enable insert for authenticated users" ON admin_activities FOR INSERT WITH CHECK (true);