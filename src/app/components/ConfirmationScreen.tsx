import { useState } from "react";
import { ArrowRight, MapPin, Clock, CreditCard, CheckCircle, Calendar } from "lucide-react";

interface ConfirmationScreenProps {
  onBack: () => void;
  onPaymentComplete: () => void;
  booking: {
    spotId: string;
    spotName: string;
    floor: string;
    location: string;
    duration: number;
    price: number;
    isAutoSelect: boolean;
  };
}

export function ConfirmationScreen({
  onBack,
  onPaymentComplete,
  booking,
}: ConfirmationScreenProps) {
  const [step, setStep] = useState<"payment" | "success">("payment");
  const [selectedPayment, setSelectedPayment] = useState<"card" | "applepay" | "stcpay">("card");

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      setStep("success");
    }, 1000);
  };

  if (step === "success") {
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
              <div className="text-4xl mb-2">{booking.spotId}</div>
              <p className="text-white/80">رقم الموقف</p>
            </div>

            <div className="space-y-4 text-right mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">الموقع</p>
                  <p className="text-gray-900">{booking.spotName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">الدور</p>
                  <p className="text-gray-900">{booking.floor}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">المدة</p>
                  <p className="text-gray-900">{booking.duration} ساعة</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">المبلغ المدفوع</p>
                  <p className="text-gray-900">{booking.price} ﷼</p>
                </div>
              </div>
            </div>

            <button
              onClick={onPaymentComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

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
          <h1 className="text-xl text-gray-900">
            {step === "payment" ? "الدفع" : "تأكيد الحجز"}
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-6 pb-24">
        {/* Booking Summary */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-lg text-gray-900 mb-4">ملخص الحجز</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">الموقف</p>
                <p className="text-gray-900">{booking.spotId}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">الدور</p>
                <p className="text-gray-900">{booking.floor}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">الموقع</p>
                <p className="text-gray-900">{booking.spotName}</p>
                <p className="text-sm text-gray-500">{booking.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">مدة الحجز</p>
                <p className="text-gray-900">{booking.duration} ساعة</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">المجموع</span>
              <span className="text-2xl text-gray-900">{booking.price} ﷼</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        {step === "payment" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg text-gray-900 mb-4">طريقة الدفع</h2>
            
            <div className="space-y-3">
              <button
                onClick={() => setSelectedPayment("card")}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                  selectedPayment === "card"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-200">
                  <CreditCard className="w-6 h-6 text-gray-700" />
                </div>
                <div className="flex-1 text-right">
                  <p className="text-gray-900">بطاقة الائتمان</p>
                  <p className="text-sm text-gray-500">Visa, Mastercard, Mada</p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPayment === "card"
                      ? "border-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {selectedPayment === "card" && (
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </button>

              <button
                onClick={() => setSelectedPayment("applepay")}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                  selectedPayment === "applepay"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <span className="text-white">Apple Pay</span>
                </div>
                <div className="flex-1 text-right">
                  <p className="text-gray-900">Apple Pay</p>
                  <p className="text-sm text-gray-500">دفع سريع وآمن</p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPayment === "applepay"
                      ? "border-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {selectedPayment === "applepay" && (
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </button>

              <button
                onClick={() => setSelectedPayment("stcpay")}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                  selectedPayment === "stcpay"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white">STC Pay</span>
                </div>
                <div className="flex-1 text-right">
                  <p className="text-gray-900">STC Pay</p>
                  <p className="text-sm text-gray-500">محفظة إلكترونية</p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPayment === "stcpay"
                      ? "border-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {selectedPayment === "stcpay" && (
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </button>
            </div>

            {selectedPayment === "card" && (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">رقم البطاقة</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">تاريخ الانتهاء</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 right-0 left-0 bg-white border-t border-gray-200 p-4">
        {step === "payment" ? (
          <button
            onClick={handlePayment}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all"
          >
            دفع {booking.price} ﷼
          </button>
        ) : (
          <button
            onClick={onPaymentComplete}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all"
          >
            العودة للرئيسية
          </button>
        )}
      </div>
    </div>
  );
}