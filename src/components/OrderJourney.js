import React, { useState } from 'react';
import { ChevronRight, MapPin, Package, User, CheckCircle } from 'lucide-react';

const OrderJourney = ({ order, currentStep, onNextStep }) => {
  const [isSliding, setIsSliding] = useState(false);

  const steps = [
    { id: 1, title: 'التوجه للمطعم', icon: MapPin, description: 'اذهب إلى المطعم لاستلام الطلب' },
    { id: 2, title: 'استلام الطلب', icon: Package, description: 'استلم الطلب من المطعم' },
    { id: 3, title: 'التوجه للعميل', icon: MapPin, description: 'اذهب إلى موقع العميل' },
    { id: 4, title: 'تم التسليم', icon: CheckCircle, description: 'سلم الطلب للعميل' }
  ];

  const currentStepData = steps[currentStep - 1];

  const handleSlideComplete = () => {
    setIsSliding(false);
    onNextStep();
  };

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'inactive';
  };

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          رحلة التوصيل
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          طلب رقم: {order.id}
        </p>
      </div>

      {/* شريط التقدم */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => {
            const status = getStepStatus(step.id);
            const Icon = step.icon;
            
            return (
              <div key={step.id} className="flex flex-col items-center flex-1">
                <div className={`progress-step ${status}`}>
                  <Icon size={20} />
                </div>
                <span className={`text-xs mt-2 text-center ${
                  status === 'active' 
                    ? 'text-primary font-semibold' 
                    : status === 'completed'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {step.title}
                </span>
                
                {index < steps.length - 1 && (
                  <div className={`absolute top-5 w-full h-0.5 ${
                    status === 'completed' 
                      ? 'bg-green-500' 
                      : 'bg-gray-200 dark:bg-gray-600'
                  }`} style={{ 
                    right: '50%', 
                    width: 'calc(100% - 40px)',
                    zIndex: -1
                  }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* الخطوة الحالية */}
      {currentStepData && (
        <div className="bg-primary-light bg-opacity-10 dark:bg-primary dark:bg-opacity-20 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-3 space-x-reverse mb-3">
            <currentStepData.icon className="text-primary" size={24} />
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">
              {currentStepData.title}
            </h3>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            {currentStepData.description}
          </p>
        </div>
      )}

      {/* زر الانتقال للخطوة التالية */}
      <div className="relative">
        <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-16 flex items-center px-2">
          <div 
            className={`bg-primary rounded-full h-12 flex items-center justify-center transition-all duration-300 ${
              isSliding ? 'w-full' : 'w-12'
            }`}
          >
            {isSliding ? (
              <span className="text-white font-semibold">جاري التنفيذ...</span>
            ) : (
              <ChevronRight className="text-white" size={24} />
            )}
          </div>
        </div>
        
        <button
          onMouseDown={() => setIsSliding(true)}
          onMouseUp={handleSlideComplete}
          onTouchStart={() => setIsSliding(true)}
          onTouchEnd={handleSlideComplete}
          className="absolute inset-0 w-full h-full rounded-full focus:outline-none"
        >
          <span className="sr-only">اسحب لتأكيد الخطوة</span>
        </button>
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-gray-600 dark:text-gray-300 font-semibold">
            اسحب لتأكيد {currentStepData?.title}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderJourney;