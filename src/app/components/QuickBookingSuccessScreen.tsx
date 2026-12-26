import { MapPin, Navigation, CreditCard, Calendar, CheckCircle } from "lucide-react";

interface QuickBookingSuccessScreenProps {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  onNavigate: () => void;
  onPayment: () => void;
}

export function QuickBookingSuccessScreen({
  spotId,
  spotName,
  floor,
  location,
  onNavigate,
  onPayment,
}: QuickBookingSuccessScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">تم الحجز بنجاح!</h2>
          <p className="text-gray-600 mb-8">
            تم تأكيد حجزك وإرسال التفاصيل إلى الرقم المسجل
          </p>

          {/* Booking Details */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
            <div className="text-4xl mb-2">{spotName}</div>
            <p className="text-white/80">رقم الموقف</p>
          </div>

          <div className="space-y-4 text-right mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">الموقع</p>
                <p className="text-gray-900">{location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">الدور</p>
                <p className="text-gray-900">{floor}</p>
              </div>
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
              onClick={onPayment}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              الدفع
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}