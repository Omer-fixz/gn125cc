import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Auth from './components/Auth';
import OrderRequestModal from './components/OrderRequestModal';
import OrderJourney from './components/OrderJourney';
import DriverWallet from './components/DriverWallet';
import MiniMap from './components/MiniMap';
import Header from './components/Header';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOrderRequest, setShowOrderRequest] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [orderStep, setOrderStep] = useState(0);

  // تطبيق الوضع الليلي
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // مراقبة حالة تسجيل الدخول
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // محاكاة طلب جديد
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOrderRequest(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleAcceptOrder = (order) => {
    setCurrentOrder(order);
    setShowOrderRequest(false);
    setOrderStep(1);
  };

  const handleRejectOrder = () => {
    setShowOrderRequest(false);
  };

  const handleNextStep = () => {
    if (orderStep < 4) {
      setOrderStep(orderStep + 1);
    } else {
      // إنهاء الطلب
      setCurrentOrder(null);
      setOrderStep(0);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    }
  };

  const mockOrder = {
    id: '12345',
    restaurant: 'مطعم الشام',
    restaurantLocation: 'شارع الجامعة، الخرطوم',
    distance: '2.5 كم',
    earnings: '15 جنيه',
    customerLocation: 'حي الرياض، الخرطوم',
    totalAmount: '85 جنيه'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        dataSaver={dataSaver}
        setDataSaver={setDataSaver}
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        {currentOrder ? (
          <>
            <OrderJourney 
              order={currentOrder}
              currentStep={orderStep}
              onNextStep={handleNextStep}
            />
            <MiniMap 
              order={currentOrder}
              currentStep={orderStep}
              dataSaver={dataSaver}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🛵</div>
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
              في انتظار طلبات جديدة
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              سيتم إشعارك عند وجود طلب توصيل جديد
            </p>
          </div>
        )}
        
        <DriverWallet />
      </main>

      {showOrderRequest && (
        <OrderRequestModal
          order={mockOrder}
          onAccept={() => handleAcceptOrder(mockOrder)}
          onReject={handleRejectOrder}
        />
      )}
    </div>
  );
}

export default App;