import React from 'react';
import { Moon, Sun, Wifi, WifiOff, LogOut } from 'lucide-react';

const Header = ({ darkMode, setDarkMode, dataSaver, setDataSaver, user, onLogout }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">س</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                واجهة السائق
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                مرحباً {user?.email} - متصل ومتاح للطلبات
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={onLogout}
              className="p-2 rounded-lg bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 transition-colors hover:bg-red-200 dark:hover:bg-red-800"
              title="تسجيل الخروج"
            >
              <LogOut size={20} />
            </button>
            
            <button
              onClick={() => setDataSaver(!dataSaver)}
              className={`p-2 rounded-lg transition-colors ${
                dataSaver 
                  ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300' 
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              }`}
              title={dataSaver ? 'إيقاف توفير البيانات' : 'تفعيل توفير البيانات'}
            >
              {dataSaver ? <WifiOff size={20} /> : <Wifi size={20} />}
            </button>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
              title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;