# دليل إعداد Supabase لمشروع MediChat

## 1. إنشاء مشروع جديد في Supabase

1. اذهب إلى [https://supabase.com](https://supabase.com)
2. انقر على "New Project"
3. اختر اسم المشروع: `medichat`
4. اختر كلمة مرور قوية لقاعدة البيانات
5. اختر المنطقة الأقرب لك (Europe West أو US East)

## 2. تشغيل كود قاعدة البيانات

1. اذهب إلى "SQL Editor" في لوحة تحكم Supabase
2. انسخ محتوى ملف `medichat_database.sql`
3. الصق الكود في المحرر
4. انقر على "Run" لتنفيذ الكود

## 3. الحصول على معلومات الاتصال

اذهب إلى **Settings** > **API** وانسخ:

- **Project URL**: `https://your-project-id.supabase.co`
- **anon public key**: للعمليات العامة
- **service_role key**: للعمليات الإدارية (احتفظ بها سرية)

## 4. إعداد Row Level Security (اختياري)

```sql
-- تفعيل RLS للجداول الحساسة
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- السماح بالقراءة للجميع للأطباء النشطين
CREATE POLICY "Allow public read active doctors" ON doctors
    FOR SELECT USING (is_active = true);

-- السماح بالتحديث للمشرفين فقط
CREATE POLICY "Allow admin update doctors" ON doctors
    FOR UPDATE USING (auth.role() = 'service_role');
```

## 5. تثبيت Supabase JavaScript Client

### عبر npm:
```bash
npm install @supabase/supabase-js
```

### عبر CDN:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

## 6. إعداد الاتصال في JavaScript

أنشئ ملف `js/supabase-config.js`:

```javascript
// إعداد Supabase
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE'
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE'

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// تصدير للاستخدام في ملفات أخرى
window.supabaseClient = supabase
```

## 7. أمثلة على الاستعلامات

### جلب جميع الأطباء النشطين:
```javascript
async function getActiveDoctors() {
    const { data, error } = await supabase
        .from('doctors')
        .select(`
            *,
            doctor_specializations(specialization_ar, specialization_en),
            doctor_languages(language),
            reviews(patient_name, rating, review_text, review_date)
        `)
        .eq('is_active', true)
    
    if (error) {
        console.error('Error:', error)
        return []
    }
    
    return data
}
```

### جلب طبيب واحد مع جميع بياناته:
```javascript
async function getDoctorById(doctorId) {
    const { data, error } = await supabase
        .from('doctors')
        .select(`
            *,
            doctor_specializations(*),
            doctor_languages(*),
            work_experience(*),
            education(*),
            reviews(*)
        `)
        .eq('id', doctorId)
        .single()
    
    return { data, error }
}
```

### تحديث حالة نشاط الطبيب:
```javascript
async function updateDoctorStatus(doctorId, isActive) {
    const { data, error } = await supabase
        .from('doctors')
        .update({ is_active: isActive })
        .eq('id', doctorId)
    
    return { data, error }
}
```

### إضافة طبيب جديد:
```javascript
async function addNewDoctor(doctorData) {
    const { data, error } = await supabase
        .from('doctors')
        .insert([doctorData])
        .select()
    
    return { data, error }
}
```

### البحث في الأطباء:
```javascript
async function searchDoctors(searchTerm, language = 'ar') {
    const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .eq('is_active', true)
        .or(`name_${language}.ilike.%${searchTerm}%,specialty_${language}.ilike.%${searchTerm}%`)
    
    return { data, error }
}
```

## 8. إعداد Real-time (اختياري)

لتلقي التحديثات المباشرة:

```javascript
// الاستماع لتغييرات الأطباء
const doctorsSubscription = supabase
    .channel('doctors-changes')
    .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'doctors' },
        (payload) => {
            console.log('Doctor updated:', payload)
            // تحديث الواجهة
            renderDoctorsCards()
        }
    )
    .subscribe()
```

## 9. رفع الصور

### إعداد Storage Bucket:
1. اذهب إلى **Storage** في لوحة تحكم Supabase
2. أنشئ bucket جديد باسم `doctor-images`
3. اجعله public للقراءة

### رفع صورة:
```javascript
async function uploadDoctorImage(file, doctorId) {
    const fileName = `${doctorId}-${Date.now()}.${file.name.split('.').pop()}`
    
    const { data, error } = await supabase.storage
        .from('doctor-images')
        .upload(fileName, file)
    
    if (error) {
        console.error('Upload error:', error)
        return null
    }
    
    // الحصول على URL العام
    const { data: { publicUrl } } = supabase.storage
        .from('doctor-images')
        .getPublicUrl(fileName)
    
    return publicUrl
}
```

## 10. معلومات مهمة

- **Project URL**: ستجدها في Settings > API
- **API Keys**: 
  - `anon key`: للعمليات العامة
  - `service_role key`: للعمليات الإدارية (لا تعرضها في الكود العام)
- **Database Password**: ستحتاجها للاتصال المباشر بقاعدة البيانات

## 11. حالة الإعداد

✅ **تم إعداد Supabase بنجاح!**

**معلومات المشروع:**
- **Project URL**: `https://oritjoxvnonrgtefhpbj.supabase.co`
- **anon key**: تم تكوينها
- **service_role key**: تم تكوينها

**الملفات المُنشأة:**
- `js/supabase-config.js` - ملف التكوين الرئيسي
- `test-supabase.html` - صفحة اختبار الاتصال

**الخطوات التالية:**
1. افتح `test-supabase.html` في المتصفح لاختبار الاتصال
2. تأكد من تشغيل كود قاعدة البيانات في Supabase SQL Editor
3. ابدأ في استخدام الموقع مع قاعدة البيانات المتصلة