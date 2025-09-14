// مدير قاعدة البيانات
class DatabaseManager {
    constructor() {
        this.db = null;
        this.dbName = 'MediChatDB';
        this.version = 1;
    }

    // تهيئة قاعدة البيانات
    async initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // إنشاء جدول الأطباء
                if (!db.objectStoreNames.contains('doctors')) {
                    const doctorsStore = db.createObjectStore('doctors', { keyPath: 'id' });
                    doctorsStore.createIndex('isActive', 'isActive', { unique: false });
                    
                    // إضافة بيانات الأطباء الافتراضية
                    const defaultDoctors = [
                        {
                            id: 1,
                            name: { ar: 'د. أحمد محمد', en: 'Dr. Ahmed Mohamed', fr: 'Dr. Ahmed Mohamed', es: 'Dr. Ahmed Mohamed' },
                            specialty: { ar: 'طب الأطفال', en: 'Pediatrics', fr: 'Pédiatrie', es: 'Pediatría' },
                            image: 'images/doctor1.jpg',
                            rating: 4.8,
                            price: 150,
                            isActive: true,
                            activeCall: false
                        },
                        {
                            id: 2,
                            name: { ar: 'د. فاطمة علي', en: 'Dr. Fatima Ali', fr: 'Dr. Fatima Ali', es: 'Dr. Fatima Ali' },
                            specialty: { ar: 'طب النساء', en: 'Gynecology', fr: 'Gynécologie', es: 'Ginecología' },
                            image: 'images/doctor2.jpg',
                            rating: 4.9,
                            price: 200,
                            isActive: true,
                            activeCall: false
                        },
                        {
                            id: 3,
                            name: { ar: 'د. محمد حسن', en: 'Dr. Mohamed Hassan', fr: 'Dr. Mohamed Hassan', es: 'Dr. Mohamed Hassan' },
                            specialty: { ar: 'طب القلب', en: 'Cardiology', fr: 'Cardiologie', es: 'Cardiología' },
                            image: 'images/doctor3.jpg',
                            rating: 4.7,
                            price: 250,
                            isActive: false,
                            activeCall: false
                        }
                    ];
                    
                    // إضافة الأطباء الافتراضيين
                    request.transaction.oncomplete = () => {
                        const transaction = db.transaction(['doctors'], 'readwrite');
                        const store = transaction.objectStore('doctors');
                        defaultDoctors.forEach(doctor => store.add(doctor));
                    };
                }
            };
        });
    }

    // جلب جميع الأطباء
    async fetchDoctors() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['doctors'], 'readonly');
            const store = transaction.objectStore('doctors');
            const request = store.getAll();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // تحديث حالة الطبيب
    async updateDoctorStatus(doctorId, isActive) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['doctors'], 'readwrite');
            const store = transaction.objectStore('doctors');
            const getRequest = store.get(doctorId);
            
            getRequest.onsuccess = () => {
                const doctor = getRequest.result;
                if (doctor) {
                    doctor.isActive = isActive;
                    const updateRequest = store.put(doctor);
                    
                    updateRequest.onsuccess = () => resolve({ success: true });
                    updateRequest.onerror = () => reject({ success: false, error: updateRequest.error });
                } else {
                    reject({ success: false, error: { message: 'Doctor not found' } });
                }
            };
            
            getRequest.onerror = () => reject({ success: false, error: getRequest.error });
        });
    }

    // جلب طبيب محدد
    async getDoctorById(doctorId) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['doctors'], 'readonly');
            const store = transaction.objectStore('doctors');
            const request = store.get(doctorId);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

// إنشاء مثيل من مدير قاعدة البيانات
window.dbManager = new DatabaseManager();