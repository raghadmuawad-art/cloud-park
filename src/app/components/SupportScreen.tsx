import { ArrowRight, MessageCircle, Phone } from "lucide-react";

interface SupportScreenProps {
  onBack: () => void;
  onOpenChat: () => void;
}

export function SupportScreen({ onBack, onOpenChat }: SupportScreenProps) {
  const handleCallSupport = () => {
    // In a real app, this would initiate a phone call
    window.location.href = "tel:920012345";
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
          <h1 className="text-xl">الدعم والمساعدة</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Chatbot Option */}
        <button
          onClick={onOpenChat}
          className="w-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-right group"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">شات بوت - المساعد الذكي</h3>
              <p className="text-gray-600 text-sm">احصل على إجابات فورية على أسئلتك على مدار الساعة</p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-2 text-blue-600">
            <span className="text-sm">ابدأ المحادثة الآن</span>
            <span className="group-hover:translate-x-1 transition-transform">←</span>
          </div>
        </button>

        {/* Call Support Option */}
        <button
          onClick={handleCallSupport}
          className="w-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-right group"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">اتصل بالدعم</h3>
              <p className="text-gray-600 text-sm">تحدث مباشرة مع فريق الدعم الفني</p>
            </div>
          </div>
          
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">رقم الدعم</span>
              <span className="text-gray-900 font-mono">920012345</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">ساعات العمل</span>
              <span className="text-gray-900">على مدار الساعة</span>
            </div>
          </div>
        </button>

        {/* Support Info */}
        <div className="bg-blue-50 rounded-2xl p-6 mt-6">
          <h3 className="text-gray-900 mb-3">معلومات إضافية</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">البريد الإلكتروني</span>
              <span className="text-blue-600">support@mawqif.sa</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">وقت الاستجابة</span>
              <span className="text-gray-900">خلال 24 ساعة</span>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
          <h3 className="text-gray-900 mb-4">الأسئلة الشائعة</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-gray-900 mb-1">كيف أقوم بالحجز؟</h4>
              <p className="text-sm text-gray-600">يمكنك اختيار موقف من الخريطة ثم اتباع خطوات الحجز والدفع.</p>
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">ماذا لو تأخرت عن موعد الحجز؟</h4>
              <p className="text-sm text-gray-600">سيتم فرض رسوم إضافية بناءً على المدة الإضافية.</p>
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">كيف ألغي الحجز؟</h4>
              <p className="text-sm text-gray-600">يمكنك إلغاء الحجز من خلال قائمة "حجوزاتي" قبل 30 دقيقة من الموعد.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
