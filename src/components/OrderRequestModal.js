import React, { useState, useEffect } from 'react';
import { MapPin, Clock, DollarSign, X } from 'lucide-react';

const OrderRequestModal = ({ order, onAccept, onReject }) => {
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onReject(); // رفض تلقائي عند انتهاء الوقت
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onReject]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-pulse">
        {/* شريط علوي بنفسجي */}
        <div className="bg-primary p-4 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">طلب توصيل جديد</h2>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Clock size={20} />
              <span className="text-lg font-bold">{timeLeft}s</span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* معلومات المطعم */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                <span className="text-white font-bold">🍽️</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                  {order.restaurant}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center">
                  <MapPin size={16} className="ml-1" />
                  {order.restaurantLocation}
                </p>
              </div>
            </div>
          </div>

          {/* تفاصيل الطلب */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">المسافة:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {order.distance}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">الأرباح:</span>
              <span className="font-bold text-green-600 dark:text-green-400 text-lg">
                {order.earnings}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">إجمالي الطلب:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {order.totalAmount}
              </span>
            </div>
          </div>

          {/* الأزرار */}
          <div className="flex space-x-3 space-x-reverse pt-4">
            <button
              onClick={onAccept}
              className="flex-1 btn-primary flex items-center justify-center space-x-2 space-x-reverse"
            >
              <span>قبول الطلب</span>
              <span>✅</span>
            </button>
            
            <button
              onClick={onReject}
              className="flex-1 btn-secondary flex items-center justify-center space-x-2 space-x-reverse"
            >
              <span>رفض</span>
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderRequestModal;