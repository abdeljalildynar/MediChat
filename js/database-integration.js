// ربط الموقع مع قاعدة البيانات Supabase

class DatabaseManager {
    constructor() {
        this.supabase = window.supabaseClient;
        this.isOnline = navigator.onLine;
        this.setupEventListeners();
    }

    setupEventListeners() {
        // مراقبة حالة الاتصال
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.syncLocalData();
        });
        
        window.addEventListener('offline', () => {
            this.isOnline = false;
        });
    }

    // جلب الأطباء من قاعدة البيانات
    async fetchDoctors() {
        try {
            if (!this.isOnline) {
                return this.getLocalDoctors();
            }

            const { data, error } = await this.supabase
                .from('doctors')
                .select('*')
                .eq('is_active', true)
                .order('rating', { ascending: false });

            if (error) throw error;

            // تحويل البيانات لتتماشى مع الهيكل الحالي
            const formattedDoctors = data.map(doctor => ({
                id: doctor.id,
                name: {
                    ar: doctor.name_ar,
                    en: doctor.name_en || doctor.name_ar,
                    fr: doctor.name_fr || doctor.name_en || doctor.name_ar,
                    es: doctor.name_es || doctor.name_en || doctor.name_ar
                },
                specialty: {
                    ar: doctor.specialty_ar,
                    en: doctor.specialty_en || doctor.specialty_ar,
                    fr: doctor.specialty_fr || doctor.specialty_en || doctor.specialty_ar,
                    es: doctor.specialty_es || doctor.specialty_en || doctor.specialty_ar
                },
                bio: {
                    ar: doctor.bio_ar || '',
                    en: doctor.bio_en || doctor.bio_ar || '',
                    fr: doctor.bio_fr || doctor.bio_en || doctor.bio_ar || '',
                    es: doctor.bio_es || doctor.bio_en || doctor.bio_ar || ''
                },
                image: doctor.profile_image_url,
                email: doctor.email,
                phone: doctor.phone,
                rating: doctor.rating,
                experience: doctor.years_of_experience,
                isActive: doctor.is_active,
                activeCall: false
            }));

            // حفظ في localStorage كنسخة احتياطية
            localStorage.setItem('medichat_doctors', JSON.stringify(formattedDoctors));
            
            return formattedDoctors;
        } catch (error) {
            console.error('Error fetching doctors:', error);
            return this.getLocalDoctors();
        }
    }

    // جلب طبيب واحد
    async fetchDoctorById(doctorId) {
        try {
            if (!this.isOnline) {
                return this.getLocalDoctorById(doctorId);
            }

            const { data, error } = await this.supabase
                .from('doctors')
                .select('*')
                .eq('id', doctorId)
                .single();

            if (error) throw error;

            return this.formatSingleDoctor(data);
        } catch (error) {
            console.error('Error fetching doctor:', error);
            return this.getLocalDoctorById(doctorId);
        }
    }

    // تحديث حالة نشاط الطبيب
    async updateDoctorStatus(doctorId, isActive) {
        try {
            // تحديث محلي أولاً
            this.updateLocalDoctorStatus(doctorId, isActive);

            if (!this.isOnline) {
                // حفظ للمزامنة لاحقاً
                this.saveForLaterSync('updateStatus', { doctorId, isActive });
                return { success: true };
            }

            const { data, error } = await this.supabase
                .from('doctors')
                .update({ is_active: isActive })
                .eq('id', doctorId)
                .select();

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('Error updating doctor status:', error);
            return { success: false, error };
        }
    }

    // تحديث بيانات الطبيب
    async updateDoctorData(doctorId, doctorData) {
        try {
            // تحديث محلي أولاً
            this.updateLocalDoctorData(doctorId, doctorData);

            if (!this.isOnline) {
                this.saveForLaterSync('updateDoctor', { doctorId, doctorData });
                return { success: true };
            }

            // تحويل البيانات لهيكل قاعدة البيانات
            const dbData = {
                name_ar: doctorData.name?.ar,
                name_en: doctorData.name?.en,
                specialty_ar: doctorData.specialty?.ar,
                specialty_en: doctorData.specialty?.en,
                bio_ar: doctorData.bio?.ar,
                bio_en: doctorData.bio?.en,
                email: doctorData.email,
                phone: doctorData.phone,
                rating: doctorData.rating,
                years_of_experience: doctorData.experience,
                is_active: doctorData.isActive,
                profile_image_url: doctorData.image
            };

            const { data, error } = await this.supabase
                .from('doctors')
                .update(dbData)
                .eq('id', doctorId)
                .select();

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('Error updating doctor:', error);
            return { success: false, error };
        }
    }

    // دوال مساعدة للعمل المحلي
    getLocalDoctors() {
        const stored = localStorage.getItem('medichat_doctors');
        return stored ? JSON.parse(stored) : [];
    }

    getLocalDoctorById(doctorId) {
        const doctors = this.getLocalDoctors();
        return doctors.find(d => d.id === doctorId);
    }

    updateLocalDoctorStatus(doctorId, isActive) {
        const doctors = this.getLocalDoctors();
        const doctorIndex = doctors.findIndex(d => d.id === doctorId);
        
        if (doctorIndex !== -1) {
            doctors[doctorIndex].isActive = isActive;
            localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
        }
    }

    updateLocalDoctorData(doctorId, doctorData) {
        const doctors = this.getLocalDoctors();
        const doctorIndex = doctors.findIndex(d => d.id === doctorId);
        
        if (doctorIndex !== -1) {
            doctors[doctorIndex] = { ...doctors[doctorIndex], ...doctorData };
            localStorage.setItem('medichat_doctors', JSON.stringify(doctors));
        }
    }

    formatSingleDoctor(doctor) {
        return {
            id: doctor.id,
            name: {
                ar: doctor.name_ar,
                en: doctor.name_en || doctor.name_ar,
                fr: doctor.name_fr || doctor.name_en || doctor.name_ar,
                es: doctor.name_es || doctor.name_en || doctor.name_ar
            },
            specialty: {
                ar: doctor.specialty_ar,
                en: doctor.specialty_en || doctor.specialty_ar,
                fr: doctor.specialty_fr || doctor.specialty_en || doctor.specialty_ar,
                es: doctor.specialty_es || doctor.specialty_en || doctor.specialty_ar
            },
            bio: {
                ar: doctor.bio_ar || '',
                en: doctor.bio_en || doctor.bio_ar || '',
                fr: doctor.bio_fr || doctor.bio_en || doctor.bio_ar || '',
                es: doctor.bio_es || doctor.bio_en || doctor.bio_ar || ''
            },
            image: doctor.profile_image_url,
            email: doctor.email,
            phone: doctor.phone,
            rating: doctor.rating,
            experience: doctor.years_of_experience,
            isActive: doctor.is_active,
            activeCall: false
        };
    }

    // حفظ العمليات للمزامنة لاحقاً
    saveForLaterSync(operation, data) {
        const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
        pending.push({ operation, data, timestamp: Date.now() });
        localStorage.setItem('pending_sync', JSON.stringify(pending));
    }

    // مزامنة البيانات المحلية مع قاعدة البيانات
    async syncLocalData() {
        try {
            const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
            
            for (const item of pending) {
                switch (item.operation) {
                    case 'updateStatus':
                        await this.updateDoctorStatus(item.data.doctorId, item.data.isActive);
                        break;
                    case 'updateDoctor':
                        await this.updateDoctorData(item.data.doctorId, item.data.doctorData);
                        break;
                }
            }

            // مسح العمليات المعلقة بعد المزامنة
            localStorage.removeItem('pending_sync');
        } catch (error) {
            console.error('Error syncing data:', error);
        }
    }
}

// إنشاء مثيل عام لمدير قاعدة البيانات
window.dbManager = new DatabaseManager();