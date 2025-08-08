import React, { useState, useEffect } from 'react';
import { GameMode, LearnedItems } from '../types';
import { getLearnedItems } from '../services/storageService';
import WordBankModal from './WordBankModal';
import { BookOpenIcon, SoundIcon, ArchiveBoxIcon } from './Icons';

interface ModeSelectorProps {
  onModeSelect: (mode: GameMode) => void;
}

const ModeButton: React.FC<{ mode: GameMode, icon: React.ReactNode, onClick: (mode: GameMode) => void }> = ({ mode, icon, onClick }) => (
    <button
      onClick={() => onClick(mode)}
      className="group flex flex-col items-center justify-center w-full h-48 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-xl border-2 border-transparent hover:border-teal-400 hover:bg-white dark:hover:bg-slate-700 transform hover:-translate-y-2 transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-teal-300 dark:focus:ring-teal-500"
    >
        {icon}
        <span className="mt-4 text-2xl font-bold text-slate-700 dark:text-slate-200">{mode}</span>
    </button>
);


const ModeSelector: React.FC<ModeSelectorProps> = ({ onModeSelect }) => {
  const [isBankOpen, setIsBankOpen] = useState(false);
  const [learnedItems, setLearnedItems] = useState<LearnedItems>({});

  // This effect runs when the component mounts (e.g., when returning to menu).
  // It fetches the latest learned items from storage to update the count.
  useEffect(() => {
    setLearnedItems(getLearnedItems());
  }, []);

  const totalCount = Object.values(learnedItems).reduce((acc, items) => acc + (items?.length || 0), 0);

  return (
    <>
      <div className="flex flex-col items-center justify-center h-full animate-fade-in">
          <h2 className="text-3xl font-bold mb-8 text-slate-700 dark:text-slate-200">選擇遊戲模式</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              <ModeButton 
                  mode={GameMode.CharToPinyin} 
                  icon={<BookOpenIcon className="w-16 h-16 text-teal-500 dark:text-teal-400 transition-transform duration-300 group-hover:scale-110"/>} 
                  onClick={onModeSelect}
              />
              <ModeButton 
                  mode={GameMode.PinyinToChar} 
                  icon={<SoundIcon className="w-16 h-16 text-sky-500 dark:text-sky-400 transition-transform duration-300 group-hover:scale-110"/>} 
                  onClick={onModeSelect}
              />
          </div>
          <div className="mt-8 w-full">
            <button
              onClick={() => setIsBankOpen(true)}
              className="group flex items-center justify-center w-full p-4 bg-white dark:bg-slate-700/80 rounded-xl border-2 border-slate-200 dark:border-slate-600 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-md hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-500"
            >
              <ArchiveBoxIcon className="w-8 h-8 text-indigo-500 dark:text-indigo-400 mr-4 transition-transform duration-300 group-hover:scale-110"/>
              <div className="flex-grow text-left">
                <span className="text-xl font-bold text-slate-700 dark:text-slate-200">我的字庫 (Word Bank)</span>
                <p className="text-sm text-slate-500 dark:text-slate-400">已學習 {totalCount} 個字詞</p>
              </div>
            </button>
          </div>
      </div>
      <WordBankModal 
        isOpen={isBankOpen}
        onClose={() => setIsBankOpen(false)}
        learnedItems={learnedItems}
      />
    </>
  );
};

export default ModeSelector;
