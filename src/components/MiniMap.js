import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

const MiniMap = ({ order, currentStep, dataSaver }) => {
  const getDestination = () => {
    switch (currentStep) {
      case 1:
        return {
          title: 'المطعم',
          address: order.restaurantLocation,
          type: 'restaurant'
        };
      case 2:
        return {
          title: 'المطعم',
          address: order.restaurantLocation,
          type: 'restaurant'
        };
      case 3:
      case 4:
        return {
          title: 'العميل',
          address: order.customerLocation,
          type: 'customer'
        };
      default:
        return null;
    }
  };

  const destination = getDestination();

  const openInGoogleMaps = () => {
    const query = encodeURIComponent(destination.address);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  };

  if (!destination) return null;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            destination.type === 'restaurant' 
              ? 'bg-orange-100 dark:bg-orange-900' 
              : 'bg-blue-100 dark:bg-blue-900'
          }`}>
            <MapPin className={`${
              destination.type === 'restaurant' 
                ? 'text-orange-600 dark:text-orange-300' 
                : 'text-blue-600 dark:text-blue-300'
            }`} size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">
              الوجهة: {destination.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {destination.address}
            </p>
          </div>
        </div>
      </div>

      {/* خريطة مصغرة (محاكاة) */}
      <div className="relative mb-4">
        <div className={`w-full h-48 rounded-xl overflow-hidden ${
          dataSaver 
            ? 'bg-gray-200 dark:bg-gray-700' 
            : 'bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900'
        }`}>
          {dataSaver ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <MapPin className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  وضع توفير البيانات مفعل
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  الخريطة غير متاحة
                </p>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full">
              {/* محاكاة خريطة بسيطة */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900 dark:to-green-900">
                {/* طرق وهمية */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-300 dark:bg-gray-600 transform -translate-y-1/2"></div>
                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gray-300 dark:bg-gray-600 transform -translate-x-1/2"></div>
                
                {/* نقطة الوجهة */}
                <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-primary rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                
                {/* نقطة السائق */}
                <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-blue-500 rounded-full animate-bounce"></div>
              </div>
              
              {/* مسار وهمي */}
              <svg className="absolute inset-0 w-full h-full">
                <path
                  d="M 80 150 Q 120 100 160 80"
                  stroke="#6B21A8"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
              </svg>
            </div>
          )}
        </div>
        
        {/* معلومات المسار */}
        <div className="absolute bottom-2 left-2 right-2 bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 rounded-lg p-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">المسافة المتبقية:</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {destination.type === 'restaurant' ? order.distance : '1.2 كم'}
            </span>
          </div>
        </div>
      </div>

      {/* زر فتح في خرائط جوجل */}
      <button
        onClick={openInGoogleMaps}
        className="w-full btn-primary flex items-center justify-center space-x-2 space-x-reverse"
      >
        <Navigation size={20} />
        <span>فتح في خرائط جوجل</span>
        <ExternalLink size={16} />
      </button>
      
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
        سيتم فتح التطبيق في نافذة جديدة
      </p>
    </div>
  );
};

export default MiniMap;