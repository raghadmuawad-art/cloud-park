import { useState } from "react";
import { ArrowRight, MapPin, Clock, Calendar, CreditCard } from "lucide-react";

interface PaymentScreenProps {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  duration: number;
  price: number;
  onBack: () => void;
  onPaymentComplete: (startTime: string, endTime: string) => void;
}

export function PaymentScreen({
  spotId,
  spotName,
  floor,
  location,
  duration,
  price,
  onBack,
  onPaymentComplete,
}: PaymentScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState<"card" | "applepay" | "stcpay">("card");

  // حساب وقت البداية والنهاية
  const now = new Date();
  const startTime = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
  const endDate = new Date(now.getTime() + duration * 60 * 60 * 1000);
  const endTime = endDate.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      onPaymentComplete(startTime, endTime);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ArrowRight className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl text-gray-900">إتمام الدفع</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Booking Summary Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">{spotName}</div>
            <p className="text-white/80">رقم الموقف</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/80" />
                <span className="text-white/80">الموقع</span>
              </div>
              <span>{location}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-white/80" />
                <span className="text-white/80">الدور</span>
              </div>
              <span>{floor}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/80" />
                <span className="text-white/80">وقت البداية</span>
              </div>
              <span>{startTime}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/80" />
                <span className="text-white/80">وقت النهاية</span>
              </div>
              <span>{endTime}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/80" />
                <span className="text-white/80">المدة</span>
              </div>
              <span>{duration} ساعة</span>
            </div>

            <div className="flex items-center justify-between pt-4">
              <span className="text-xl">المبلغ الإجمالي</span>
              <span className="text-3xl">{price} ريال</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-lg text-gray-900 mb-4">وسيلة الدفع</h2>
          <div className="space-y-3">
            <button
              onClick={() => setSelectedPayment("card")}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                selectedPayment === "card"
                  ? "bg-blue-50 border-2 border-blue-600"
                  : "bg-gray-50 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <p className="text-gray-900">بطاقة ائتمان</p>
                  <p className="text-sm text-gray-500">Visa, Mastercard, Mada</p>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === "card"
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedPayment === "card" && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment("applepay")}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                selectedPayment === "applepay"
                  ? "bg-blue-50 border-2 border-blue-600"
                  : "bg-gray-50 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl"></span>
                </div>
                <div className="text-right">
                  <p className="text-gray-900">Apple Pay</p>
                  <p className="text-sm text-gray-500">الدفع السريع</p>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === "applepay"
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedPayment === "applepay" && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment("stcpay")}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                selectedPayment === "stcpay"
                  ? "bg-blue-50 border-2 border-blue-600"
                  : "bg-gray-50 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-sm">STC</span>
                </div>
                <div className="text-right">
                  <p className="text-gray-900">STC Pay</p>
                  <p className="text-sm text-gray-500">محفظة إلكترونية</p>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === "stcpay"
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedPayment === "stcpay" && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all shadow-lg"
        >
          دفع {price} ريال
        </button>
      </div>
    </div>
  );
}
