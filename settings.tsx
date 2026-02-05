
import React, { useRef, useState } from 'react';
import { AppSettings, AppTheme, User } from '../types';

interface Props {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  currentUser: User;
  updateProfile: (user: User) => void;
  addLog: (action: string, id?: string, details?: string) => void;
}

const Settings: React.FC<Props> = ({ settings, setSettings, currentUser, updateProfile, addLog }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscription = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setSettings(prev => ({ ...prev, isSubscribed: true }));
      setIsProcessing(false);
      addLog('Subscription', undefined, 'User paid R10 to remove branding watermark');
      alert('Subscription confirmed! IYANA GLOBAL TECHNOLOGIES watermark has been removed.');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Branding & Premium</h1>
        <p className="text-gray-500">Manage your generator settings and watermark removal.</p>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-bold text-gray-800">Watermark Removal</h3>
           {settings.isSubscribed ? <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Premium Active</span> : null}
        </div>
        
        <div className={`p-8 rounded-[2rem] border transition-all ${settings.isSubscribed ? 'bg-green-50/50 border-green-100' : 'bg-amber-50 border-amber-100'}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-sm">
              <p className="text-lg font-black text-gray-900 mb-2">Remove "IYANA GLOBAL TECHNOLOGIES" Branding</p>
              <p className="text-sm text-gray-600">Upgrade to the professional tier to remove the diagonal watermark from all PDF exports and client emails.</p>
            </div>
            {!settings.isSubscribed ? (
               <button onClick={handleSubscription} disabled={isProcessing} className="px-10 py-5 bg-amber-600 text-white rounded-2xl font-black shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all active:scale-95">
                  {isProcessing ? 'Processing Payment...' : 'Pay R10 to Remove Watermark'}
               </button>
            ) : (
               <div className="text-green-600 font-black flex items-center gap-2 text-xl">
                 <span>✨</span> Branding Removed
               </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Existing settings fields for theme/currency can be added here */}
    </div>
  );
};

export default Settings;
