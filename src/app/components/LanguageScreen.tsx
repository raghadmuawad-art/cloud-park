import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface LanguageScreenProps {
  onBack: () => void;
}

type Language = "ar" | "en";

export function LanguageScreen({ onBack }: LanguageScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("ar");

  const languages = [
    { code: "ar" as Language, name: "العربية", nativeName: "العربية", flag: "🇸🇦" },
    { code: "en" as Language, name: "الإنجليزية", nativeName: "English", flag: "🇬🇧" },
  ];

  const handleLanguageChange = (code: Language) => {
    setSelectedLanguage(code);
    // In a real app, this would change the app's language
    // For now, we'll just update the state
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
          <h1 className="text-xl">اللغة</h1>
        </div>
      </div>

      <div className="p-4">
        {/* Info Card */}
        <div className="bg-blue-50 rounded-2xl p-4 mb-4">
          <p className="text-sm text-gray-700">
            اختر اللغة المفضلة لديك. سيتم تطبيق التغييرات فوراً على التطبيق بالكامل.
          </p>
        </div>

        {/* Language Options */}
        <div className="space-y-3">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full bg-white rounded-2xl p-4 shadow-sm transition-all ${
                selectedLanguage === language.code
                  ? "border-2 border-blue-600 shadow-md"
                  : "border-2 border-transparent hover:border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{language.flag}</div>
                  <div className="text-right">
                    <h3 className="text-lg text-gray-900">{language.name}</h3>
                    <p className="text-sm text-gray-500">{language.nativeName}</p>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedLanguage === language.code
                      ? "border-blue-600 bg-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {selectedLanguage === language.code && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Note */}
        <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-600 text-center">
            💡 ملاحظة: تغيير اللغة سيؤثر على جميع أجزاء التطبيق
          </p>
        </div>
      </div>
    </div>
  );
}
