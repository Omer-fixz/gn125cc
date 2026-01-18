import React, { useState } from 'react';
import { Wallet, Camera, Upload, DollarSign, TrendingUp } from 'lucide-react';

const DriverWallet = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  // بيانات وهمية للمحفظة
  const walletData = {
    totalCash: 450, // إجمالي الكاش المجمع
    earnings: 85,   // صافي الأرباح
    pendingAmount: 365, // المبلغ المطلوب توريده
    todayOrders: 12,
    weeklyEarnings: 520
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReceipt = () => {
    // هنا يتم إرسال الإيصال للخادم
    alert('تم رفع إيصال التحويل بنجاح!');
    setShowUploadModal(false);
    setUploadedImage(null);
  };

  return (
    <>
      <div className="card">
        <div className="flex items-center space-x-3 space-x-reverse mb-6">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Wallet className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              المحفظة المالية
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              إدارة أموالك وأرباحك
            </p>
          </div>
        </div>

        {/* الإحصائيات المالية */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-600 dark:text-red-400 text-sm font-medium">
                إجمالي الكاش
              </span>
              <DollarSign className="text-red-600 dark:text-red-400" size={20} />
            </div>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300">
              {walletData.totalCash} جنيه
            </p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              يجب توريده للوكيل
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                صافي الأرباح
              </span>
              <TrendingUp className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {walletData.earnings} جنيه
            </p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              أرباحك اليوم
            </p>
          </div>
        </div>

        {/* إحصائيات إضافية */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{walletData.todayOrders}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">طلبات اليوم</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{walletData.weeklyEarnings}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">أرباح الأسبوع</p>
            </div>
          </div>
        </div>

        {/* زر رفع إيصال التحويل */}
        <button
          onClick={() => setShowUploadModal(true)}
          className="w-full btn-primary flex items-center justify-center space-x-2 space-x-reverse"
        >
          <Camera size={20} />
          <span>رفع إشعار بنكي</span>
        </button>

        <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
          صور إيصال تحويل العمولة للوكيل
        </p>
      </div>

      {/* مودال رفع الإيصال */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                رفع إيصال التحويل البنكي
              </h3>
              
              <div className="mb-6">
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center">
                  {uploadedImage ? (
                    <div>
                      <img 
                        src={uploadedImage} 
                        alt="إيصال التحويل" 
                        className="max-w-full h-48 object-contain mx-auto mb-4 rounded-lg"
                      />
                      <p className="text-green-600 dark:text-green-400 font-semibold">
                        تم رفع الصورة بنجاح
                      </p>
                    </div>
                  ) : (
                    <div>
                      <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        اضغط لاختيار صورة الإيصال
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="receipt-upload"
                      />
                      <label
                        htmlFor="receipt-upload"
                        className="btn-primary cursor-pointer inline-block"
                      >
                        اختيار صورة
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-3 space-x-reverse">
                <button
                  onClick={handleSubmitReceipt}
                  disabled={!uploadedImage}
                  className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                    uploadedImage
                      ? 'bg-primary text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  إرسال الإيصال
                </button>
                
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    setUploadedImage(null);
                  }}
                  className="flex-1 btn-secondary"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DriverWallet;