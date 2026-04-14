import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage, languageOptions, Language } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

export function LanguageSelector() {
  const { language, setLanguage, currentLangOption } = useLanguage();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm ${
          isDark
            ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600'
            : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
        }`}
      >
        <Globe className="w-4 h-4 text-[#3B82F6]" />
        <span className="hidden sm:inline">{currentLangOption.flag}</span>
        <span className="hidden md:inline">{currentLangOption.nativeName}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-2xl border overflow-hidden z-50 ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
          style={{ animation: 'fadeInDown 0.15s ease' }}
        >
          {/* Header */}
          <div className={`px-4 py-3 border-b ${isDark ? 'border-gray-700 bg-gray-750' : 'border-gray-100 bg-gray-50'}`}>
            <p className={`text-xs font-medium uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Select Language
            </p>
          </div>

          {/* Language Options */}
          <div className="py-1 max-h-64 overflow-y-auto">
            {languageOptions.map((option) => {
              const isSelected = language === option.code;
              return (
                <button
                  key={option.code}
                  onClick={() => {
                    setLanguage(option.code as Language);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    isSelected
                      ? isDark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-700'
                      : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg leading-none">{option.flag}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{option.nativeName}</p>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{option.name}</p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
