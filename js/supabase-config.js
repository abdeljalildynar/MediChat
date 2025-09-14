// إعداد Supabase
const SUPABASE_URL = 'https://oritjoxvnonrgtefhpbj.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yaXRqb3h2bm9ucmd0ZWZocGJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc2NTEzOTYsImV4cCI6MjA3MzIyNzM5Nn0.nsSTPHghUhZV2bZufgX7uFu0BfTiJprc-AcDV85B9hc'
const SUPABASE_SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yaXRqb3h2bm9ucmd0ZWZocGJqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NzY1MTM5NiwiZXhwIjoyMDczMjI3Mzk2fQ.GRhphpg3_VoJEDPA1pA2x_U-M4CrioUMVpRVaQN07xM'

// إنشاء عميل Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// تصدير للاستخدام في ملفات أخرى
window.supabaseClient = supabase
window.supabaseConfig = {
    url: SUPABASE_URL,
    anonKey: SUPABASE_ANON_KEY,
    serviceRoleKey: SUPABASE_SERVICE_ROLE_KEY
}

// دوال مساعدة للتعامل مع قاعدة البيانات
window.supabaseHelpers = {
    // جلب جميع الأطباء النشطين
    async getActiveDoctors() {
        const { data, error } = await supabase
            .from('doctors')
            .select('*')
            .eq('is_active', true)
        
        if (error) {
            console.error('Error fetching doctors:', error)
            throw error
        }
        
        return data || []
    },

    // جلب طبيب واحد مع جميع بياناته
    async getDoctorById(doctorId) {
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
    },

    // البحث في الأطباء
    async searchDoctors(searchTerm, language = 'ar') {
        const { data, error } = await supabase
            .from('doctors')
            .select('*')
            .eq('is_active', true)
            .or(`name_${language}.ilike.%${searchTerm}%,specialty_${language}.ilike.%${searchTerm}%`)
        
        return { data, error }
    },

    // إضافة طبيب جديد
    async addNewDoctor(doctorData) {
        const { data, error } = await supabase
            .from('doctors')
            .insert([doctorData])
            .select()
        
        return { data, error }
    },

    // تحديث بيانات طبيب
    async updateDoctor(doctorId, updates) {
        const { data, error } = await supabase
            .from('doctors')
            .update(updates)
            .eq('id', doctorId)
            .select()
        
        return { data, error }
    }
}