import { CheckCircle, MapPin, Clock, Calendar, Navigation, Home } from "lucide-react";

interface ReceiptScreenProps {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  duration: number;
  price: number;
  startTime: string;
  endTime: string;
  onNavigate: () => void;
  onGoHome: () => void;
}

export function ReceiptScreen({
  spotId,
  spotName,
  floor,
  location,
  duration,
  price,
  startTime,
  endTime,
  onNavigate,
  onGoHome,
}: ReceiptScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">تم الدفع بنجاح!</h2>
          <p className="text-gray-600 mb-8">
            تم تأكيد حجزك ودفع المبلغ بنجاح
          </p>

          {/* Receipt Details */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
            <div className="text-4xl mb-2">{spotName}</div>
            <p className="text-white/80 mb-4">رقم الموقف</p>
            <div className="text-xs text-white/60 border-t border-white/20 pt-3">
              رقم الحجز: {spotId}-{Date.now()}
            </div>
          </div>

          <div className="space-y-4 text-right mb-8">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">الموقع</span>
              </div>
              <span className="text-gray-900">{location}</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">الدور</span>
              </div>
              <span className="text-gray-900">{floor}</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">وقت البداية</span>
              </div>
              <span className="text-gray-900">{startTime}</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">وقت النهاية</span>
              </div>
              <span className="text-gray-900">{endTime}</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">المدة</span>
              </div>
              <span className="text-gray-900">{duration} ساعة</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-gray-600">المبلغ المدفوع</span>
              <span className="text-xl text-blue-600">{price} ريال</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={onNavigate}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              توجيه للموقف
            </button>
            <button
              onClick={onGoHome}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
