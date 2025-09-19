// نظام الإشعارات المباشرة
class NotificationManager {
    constructor() {
        this.notifications = [];
        this.maxNotifications = 5;
        this.defaultDuration = 5000;
        this.container = null;
        this.init();
    }

    init() {
        this.createContainer();
        this.setupStyles();
    }

    createContainer() {
        this.container = document.createElement('div');
        this.container.id = 'notifications-container';
        this.container.className = 'notifications-container';
        document.body.appendChild(this.container);
    }

    setupStyles() {
        if (document.getElementById('notification-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notifications-container {
                position: fixed;
                top: 20px;
                left: 20px;
                z-index: 10000;
                pointer-events: none;
            }

            .notification {
                background: white;
                border-radius: 8px;
                padding: 15px 20px;
                margin-bottom: 10px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 300px;
                max-width: 400px;
                transform: translateX(-100%);
                transition: all 0.3s ease;
                pointer-events: auto;
                border-right: 4px solid #3498db;
            }

            .notification.show {
                transform: translateX(0);
            }

            .notification.success {
                border-right-color: #27ae60;
            }

            .notification.error {
                border-right-color: #e74c3c;
            }

            .notification.warning {
                border-right-color: #f39c12;
            }

            .notification.info {
                border-right-color: #3498db;
            }

            .notification-icon {
                font-size: 1.2rem;
                flex-shrink: 0;
            }

            .notification.success .notification-icon {
                color: #27ae60;
            }

            .notification.error .notification-icon {
                color: #e74c3c;
            }

            .notification.warning .notification-icon {
                color: #f39c12;
            }

            .notification.info .notification-icon {
                color: #3498db;
            }

            .notification-content {
                flex: 1;
            }

            .notification-title {
                font-weight: 600;
                color: #2c3e50;
                margin-bottom: 4px;
            }

            .notification-message {
                color: #7f8c8d;
                font-size: 0.9rem;
                line-height: 1.4;
            }

            .notification-close {
                background: none;
                border: none;
                color: #bdc3c7;
                cursor: pointer;
                font-size: 1.1rem;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.2s ease;
            }

            .notification-close:hover {
                background: #ecf0f1;
                color: #7f8c8d;
            }

            .notification-progress {
                position: absolute;
                bottom: 0;
                right: 0;
                height: 3px;
                background: rgba(52, 152, 219, 0.3);
                border-radius: 0 0 8px 0;
                transition: width linear;
            }

            .notification.success .notification-progress {
                background: rgba(39, 174, 96, 0.3);
            }

            .notification.error .notification-progress {
                background: rgba(231, 76, 60, 0.3);
            }

            .notification.warning .notification-progress {
                background: rgba(243, 156, 18, 0.3);
            }

            @media (max-width: 480px) {
                .notifications-container {
                    left: 10px;
                    right: 10px;
                }

                .notification {
                    min-width: auto;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    show(message, type = 'info', options = {}) {
        const notification = this.createNotification(message, type, options);
        this.addNotification(notification);
        return notification.id;
    }

    createNotification(message, type, options) {
        const id = 'notification_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        const duration = options.duration || this.defaultDuration;
        const title = options.title || this.getDefaultTitle(type);
        const persistent = options.persistent || false;

        const notification = {
            id,
            type,
            title,
            message,
            duration,
            persistent,
            element: null,
            progressElement: null,
            timeoutId: null
        };

        notification.element = this.createElement(notification);
        return notification;
    }

    createElement(notification) {
        const element = document.createElement('div');
        element.className = `notification ${notification.type}`;
        element.setAttribute('data-id', notification.id);

        const icon = this.getIcon(notification.type);
        
        element.innerHTML = `
            <div class="notification-icon">
                <i class="fas fa-${icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
            </div>
            ${!notification.persistent ? '<button class="notification-close"><i class="fas fa-times"></i></button>' : ''}
            ${!notification.persistent ? '<div class="notification-progress"></div>' : ''}
        `;

        // إضافة مستمع للإغلاق
        const closeBtn = element.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.remove(notification.id));
        }

        notification.element = element;
        notification.progressElement = element.querySelector('.notification-progress');

        return element;
    }

    addNotification(notification) {
        // إزالة الإشعارات الزائدة
        while (this.notifications.length >= this.maxNotifications) {
            const oldest = this.notifications.shift();
            this.removeElement(oldest);
        }

        this.notifications.push(notification);
        this.container.appendChild(notification.element);

        // إظهار الإشعار
        setTimeout(() => {
            notification.element.classList.add('show');
        }, 100);

        // بدء شريط التقدم والإزالة التلقائية
        if (!notification.persistent) {
            this.startProgress(notification);
            notification.timeoutId = setTimeout(() => {
                this.remove(notification.id);
            }, notification.duration);
        }
    }

    startProgress(notification) {
        if (!notification.progressElement) return;

        notification.progressElement.style.width = '100%';
        notification.progressElement.style.transition = `width ${notification.duration}ms linear`;
        
        setTimeout(() => {
            notification.progressElement.style.width = '0%';
        }, 50);
    }

    remove(id) {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index === -1) return;

        const notification = this.notifications[index];
        this.removeElement(notification);
        this.notifications.splice(index, 1);
    }

    removeElement(notification) {
        if (notification.timeoutId) {
            clearTimeout(notification.timeoutId);
        }

        if (notification.element) {
            notification.element.classList.remove('show');
            setTimeout(() => {
                if (notification.element.parentNode) {
                    notification.element.parentNode.removeChild(notification.element);
                }
            }, 300);
        }
    }

    clear() {
        this.notifications.forEach(notification => {
            this.removeElement(notification);
        });
        this.notifications = [];
    }

    getIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getDefaultTitle(type) {
        const titles = {
            success: 'نجح',
            error: 'خطأ',
            warning: 'تحذير',
            info: 'معلومات'
        };
        return titles[type] || 'إشعار';
    }

    // طرق مختصرة
    success(message, options = {}) {
        return this.show(message, 'success', options);
    }

    error(message, options = {}) {
        return this.show(message, 'error', options);
    }

    warning(message, options = {}) {
        return this.show(message, 'warning', options);
    }

    info(message, options = {}) {
        return this.show(message, 'info', options);
    }
}

// إنشاء مثيل عام
const notificationManager = new NotificationManager();

// دالة عامة للإشعارات (للتوافق مع الكود الموجود)
function showNotification(message, type = 'info', options = {}) {
    return notificationManager.show(message, type, options);
}

// تصدير للاستخدام في ملفات أخرى
window.notificationManager = notificationManager;
window.showNotification = showNotification;