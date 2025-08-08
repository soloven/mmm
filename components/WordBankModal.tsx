import React, { useState } from 'react';
import { GameMode, LearnedItems } from '../types';
import { XMarkIcon } from './Icons';

interface WordBankModalProps {
  isOpen: boolean;
  onClose: () => void;
  learnedItems: LearnedItems;
}

const WordBankModal: React.FC<WordBankModalProps> = ({ isOpen, onClose, learnedItems }) => {
  const [activeTab, setActiveTab] = useState<GameMode>(GameMode.CharToPinyin);

  if (!isOpen) return null;

  const charItems = learnedItems[GameMode.CharToPinyin] || [];
  const pinyinItems = learnedItems[GameMode.PinyinToChar] || [];

  const renderTabButton = (mode: GameMode, count: number) => (
    <button
      onClick={() => setActiveTab(mode)}
      className={`px-4 py-2 text-lg font-semibold transition-colors duration-200 ${
        activeTab === mode
          ? 'text-teal-500 border-b-2 border-teal-500'
          : 'text-slate-500 dark:text-slate-400 hover:text-teal-500'
      }`}
    >
      {mode} ({count})
    </button>
  );

  const itemsToDisplay = activeTab === GameMode.CharToPinyin ? charItems : pinyinItems;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in-fast"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col transform transition-transform duration-300 scale-95 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">我的字庫 (My Word Bank)</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            aria-label="關閉字庫"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </header>
        
        <nav className="flex-shrink-0 border-b border-slate-200 dark:border-slate-700 px-4">
          {renderTabButton(GameMode.CharToPinyin, charItems.length)}
          {renderTabButton(GameMode.PinyinToChar, pinyinItems.length)}
        </nav>

        <main className="p-6 overflow-y-auto">
          {itemsToDisplay.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {itemsToDisplay.map((item, index) => (
                <div key={index} className="bg-slate-100 dark:bg-slate-700 rounded-lg p-2 text-center text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">
              這個模式還沒有學過的字喔！趕快開始遊戲吧！
            </p>
          )}
        </main>
      </div>
      <style>{`
        .animate-fade-in-fast { animation: fadeIn 0.2s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0.8; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
};

export default WordBankModal;
