// إدارة البيانات في الوقت الفعلي
class RealTimeDataManager {
    constructor() {
        this.subscriptions = new Map();
        this.updateCallbacks = new Map();
        this.isConnected = false;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.init();
    }

    async init() {
        try {
            await this.connectToSupabase();
            this.setupRealtimeSubscriptions();
            this.startHeartbeat();
        } catch (error) {
            console.error('خطأ في تهيئة البيانات المباشرة:', error);
            this.scheduleReconnect();
        }
    }

    async connectToSupabase() {
        if (!window.supabaseClient) {
            throw new Error('Supabase client غير متاح');
        }
        this.isConnected = true;
        this.reconnectAttempts = 0;
    }

    setupRealtimeSubscriptions() {
        // الاستماع لتغييرات الأطباء
        this.subscriptions.set('doctors', 
            window.supabaseClient
                .channel('doctors_realtime')
                .on('postgres_changes', 
                    { event: '*', schema: 'public', table: 'doctors' },
                    (payload) => this.handleDoctorsChange(payload)
                )
                .subscribe()
        );

        // الاستماع لتغييرات المكالمات
        this.subscriptions.set('calls',
            window.supabaseClient
                .channel('calls_realtime')
                .on('postgres_changes',
                    { event: '*', schema: 'public', table: 'calls' },
                    (payload) => this.handleCallsChange(payload)
                )
                .subscribe()
        );

        // الاستماع لتغييرات المعاملات المالية
        this.subscriptions.set('transactions',
            window.supabaseClient
                .channel('transactions_realtime')
                .on('postgres_changes',
                    { event: '*', schema: 'public', table: 'transactions' },
                    (payload) => this.handleTransactionsChange(payload)
                )
                .subscribe()
        );

        // الاستماع لأنشطة المسؤول
        this.subscriptions.set('activities',
            window.supabaseClient
                .channel('activities_realtime')
                .on('postgres_changes',
                    { event: '*', schema: 'public', table: 'admin_activities' },
                    (payload) => this.handleActivitiesChange(payload)
                )
                .subscribe()
        );
    }

    // معالجة تغييرات الأطباء
    handleDoctorsChange(payload) {
        const { eventType, new: newRecord, old: oldRecord } = payload;
        
        switch (eventType) {
            case 'INSERT':
                this.notifyCallbacks('doctor_added', newRecord);
                this.logActivity('doctor_added', `تم إضافة طبيب جديد: ${newRecord.name_ar}`);
                break;
            case 'UPDATE':
                this.notifyCallbacks('doctor_updated', newRecord);
                if (oldRecord.is_online !== newRecord.is_online) {
                    this.notifyCallbacks('doctor_status_changed', {
                        doctor: newRecord,
                        status: newRecord.is_online ? 'online' : 'offline'
                    });
                }
                break;
            case 'DELETE':
                this.notifyCallbacks('doctor_deleted', oldRecord);
                break;
        }
        
        this.updateDoctorStats();
    }

    // معالجة تغييرات المكالمات
    handleCallsChange(payload) {
        const { eventType, new: newRecord, old: oldRecord } = payload;
        
        switch (eventType) {
            case 'INSERT':
                if (newRecord.status === 'active') {
                    this.notifyCallbacks('call_started', newRecord);
                    this.logActivity('call_started', 'بدأت مكالمة جديدة');
                }
                break;
            case 'UPDATE':
                if (oldRecord.status !== newRecord.status) {
                    this.notifyCallbacks('call_status_changed', {
                        call: newRecord,
                        oldStatus: oldRecord.status,
                        newStatus: newRecord.status
                    });
                    
                    if (newRecord.status === 'ended') {
                        this.logActivity('call_ended', 'انتهت مكالمة');
                    }
                }
                break;
        }
        
        this.updateCallStats();
    }

    // معالجة تغييرات المعاملات المالية
    handleTransactionsChange(payload) {
        const { eventType, new: newRecord } = payload;
        
        if (eventType === 'INSERT') {
            this.notifyCallbacks('transaction_added', newRecord);
            
            if (newRecord.type === 'revenue') {
                this.logActivity('payment_received', `تم استلام دفعة: $${newRecord.amount}`);
            } else if (newRecord.type === 'withdrawal') {
                this.logActivity('withdrawal', `تم سحب: $${Math.abs(newRecord.amount)}`);
            }
        }
        
        this.updateFinancialStats();
    }

    // معالجة تغييرات الأنشطة
    handleActivitiesChange(payload) {
        const { eventType, new: newRecord } = payload;
        
        if (eventType === 'INSERT') {
            this.notifyCallbacks('activity_added', newRecord);
        }
    }

    // تسجيل نشاط جديد
    async logActivity(type, description, metadata = null) {
        try {
            await window.supabaseClient
                .from('admin_activities')
                .insert([{
                    type,
                    description,
                    admin_id: 'system',
                    metadata
                }]);
        } catch (error) {
            console.error('خطأ في تسجيل النشاط:', error);
        }
    }

    // تحديث إحصائيات الأطباء
    async updateDoctorStats() {
        try {
            const { data: doctors } = await window.supabaseClient
                .from('doctors')
                .select('id, is_online, is_active');

            const totalDoctors = doctors?.length || 0;
            const activeDoctors = doctors?.filter(d => d.is_online)?.length || 0;
            const activePercentage = totalDoctors > 0 ? Math.round((activeDoctors / totalDoctors) * 100) : 0;

            this.notifyCallbacks('stats_updated', {
                type: 'doctors',
                totalDoctors,
                activeDoctors,
                activePercentage
            });
        } catch (error) {
            console.error('خطأ في تحديث إحصائيات الأطباء:', error);
        }
    }

    // تحديث إحصائيات المكالمات
    async updateCallStats() {
        try {
            const { data: activeCalls } = await window.supabaseClient
                .from('calls')
                .select('id')
                .eq('status', 'active');

            this.notifyCallbacks('stats_updated', {
                type: 'calls',
                activeCalls: activeCalls?.length || 0
            });
        } catch (error) {
            console.error('خطأ في تحديث إحصائيات المكالمات:', error);
        }
    }

    // تحديث الإحصائيات المالية
    async updateFinancialStats() {
        try {
            const { data: transactions } = await window.supabaseClient
                .from('transactions')
                .select('amount, type, created_at');

            if (!transactions) return;

            const today = new Date().toISOString().split('T')[0];
            const thisWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
            const thisMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();

            const todayRevenue = this.calculateRevenue(transactions, today);
            const weekRevenue = this.calculateRevenue(transactions, thisWeek);
            const monthRevenue = this.calculateRevenue(transactions, thisMonth);
            const totalRevenue = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);

            this.notifyCallbacks('stats_updated', {
                type: 'financial',
                todayRevenue,
                weekRevenue,
                monthRevenue,
                totalRevenue
            });
        } catch (error) {
            console.error('خطأ في تحديث الإحصائيات المالية:', error);
        }
    }

    calculateRevenue(transactions, fromDate) {
        return transactions
            .filter(t => t.created_at >= fromDate && t.type === 'revenue')
            .reduce((sum, t) => sum + (t.amount || 0), 0);
    }

    // تسجيل callback للتحديثات
    onUpdate(eventType, callback) {
        if (!this.updateCallbacks.has(eventType)) {
            this.updateCallbacks.set(eventType, []);
        }
        this.updateCallbacks.get(eventType).push(callback);
    }

    // إشعار جميع callbacks
    notifyCallbacks(eventType, data) {
        const callbacks = this.updateCallbacks.get(eventType);
        if (callbacks) {
            callbacks.forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`خطأ في callback ${eventType}:`, error);
                }
            });
        }
    }

    // بدء نبضة القلب للتحقق من الاتصال
    startHeartbeat() {
        setInterval(() => {
            if (!this.isConnected) {
                this.scheduleReconnect();
            }
        }, 30000); // كل 30 ثانية
    }

    // جدولة إعادة الاتصال
    scheduleReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.error('فشل في إعادة الاتصال بعد عدة محاولات');
            return;
        }

        this.reconnectAttempts++;
        const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
        
        setTimeout(() => {
            this.reconnect();
        }, delay);
    }

    // إعادة الاتصال
    async reconnect() {
        try {
            this.cleanup();
            await this.init();
            console.log('تم إعادة الاتصال بنجاح');
        } catch (error) {
            console.error('فشل في إعادة الاتصال:', error);
            this.scheduleReconnect();
        }
    }

    // تنظيف الاشتراكات
    cleanup() {
        this.subscriptions.forEach((subscription, key) => {
            try {
                subscription.unsubscribe();
            } catch (error) {
                console.error(`خطأ في إلغاء اشتراك ${key}:`, error);
            }
        });
        this.subscriptions.clear();
        this.isConnected = false;
    }

    // إيقاف جميع الاشتراكات
    destroy() {
        this.cleanup();
        this.updateCallbacks.clear();
    }
}

// مدير البيانات المباشرة العام
let realTimeManager;

// تهيئة المدير عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // انتظار تحميل Supabase
    const initRealTime = () => {
        if (window.supabaseClient) {
            realTimeManager = new RealTimeDataManager();
            window.realTimeManager = realTimeManager;
        } else {
            setTimeout(initRealTime, 1000);
        }
    };
    
    initRealTime();
});

// تنظيف عند إغلاق الصفحة
window.addEventListener('beforeunload', () => {
    if (realTimeManager) {
        realTimeManager.destroy();
    }
});