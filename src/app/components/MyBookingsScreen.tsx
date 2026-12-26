import { useState } from "react";
import { ArrowRight, MapPin, Clock, Calendar, Car, Navigation, X } from "lucide-react";

interface Booking {
  id: string;
  spotId: string;
  spotName: string;
  location: string;
  floor: string;
  startTime: string;
  endTime: string;
  duration: number;
  price: number;
  status: "active" | "completed" | "cancelled";
  date: string;
}

interface MyBookingsScreenProps {
  onBack: () => void;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
}

export function MyBookingsScreen({ onBack, bookings, onCancelBooking }: MyBookingsScreenProps) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  
  const activeBookings = bookings.filter((b) => b.status === "active");
  const pastBookings = bookings.filter((b) => b.status === "completed");

  const handleCancelClick = (bookingId: string) => {
    setSelectedBookingId(bookingId);
    setShowCancelModal(true);
    setPolicyAccepted(false);
  };

  const handleConfirmCancel = () => {
    if (policyAccepted && selectedBookingId) {
      onCancelBooking(selectedBookingId);
      alert(`تم إلغاء الحجز رقم ${selectedBookingId}`);
      setShowCancelModal(false);
      setSelectedBookingId(null);
    }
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
          <h1 className="text-xl text-gray-900">حجوزاتي</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Active Bookings */}
        <div>
          <h2 className="text-lg text-gray-900 mb-3">الحجوزات النشطة</h2>
          {activeBookings.length > 0 ? (
            <div className="space-y-3">
              {activeBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl p-4 shadow-sm border-2 border-blue-500"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900 mb-1">{booking.spotName}</h3>
                      <p className="text-sm text-gray-500">{booking.location}</p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      نشط
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <div>
                        <p className="text-xs text-gray-500">الموقف</p>
                        <p className="text-gray-900">{booking.spotId}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <div>
                        <p className="text-xs text-gray-500">الدور</p>
                        <p className="text-gray-900">{booking.floor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <div>
                        <p className="text-xs text-gray-500">البداية</p>
                        <p className="text-gray-900">{booking.startTime}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <div>
                        <p className="text-xs text-gray-500">النهاية</p>
                        <p className="text-gray-900">{booking.endTime || "غير محدد"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <span className="text-gray-600">المبلغ المدفوع</span>
                    <span className="text-lg text-gray-900">
                      {booking.price > 0 ? `${booking.price} ريال` : "في انتظار الدفع"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <button 
                      onClick={onBack}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      التوجيه
                    </button>
                    <button 
                      onClick={() => handleCancelClick(booking.id)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl transition-colors"
                    >
                      إلغاء الحجز
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">لا توجد حجوزات نشطة</p>
            </div>
          )}
        </div>

        {/* Past Bookings */}
        <div>
          <h2 className="text-lg text-gray-900 mb-3">الحجوزات السابقة</h2>
          {pastBookings.length > 0 ? (
            <div className="space-y-3">
              {pastBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900 mb-1">{booking.spotName}</h3>
                      <p className="text-sm text-gray-500">{booking.location}</p>
                    </div>
                    <div className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      مكتمل
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
                    <div>
                      <p className="text-xs text-gray-500">الموقف</p>
                      <p className="text-gray-900">{booking.spotId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">التاريخ</p>
                      <p className="text-gray-900">{booking.date}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">المبلغ</p>
                      <p className="text-gray-900">{booking.price} ريال</p>
                    </div>
                  </div>

                  <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl transition-colors text-sm">
                    حجز مرة أخرى
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center">
              <p className="text-gray-600">لا توجد حجوزات سابقة</p>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-3xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-gray-900">تأكيد إلغاء الحجز</h3>
              <button
                onClick={() => setShowCancelModal(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <p className="text-gray-600 mb-6">
              هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟
            </p>

            {/* Cancellation Policy */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
              <h4 className="text-amber-900 mb-2">سياسات إلغاء الحجز</h4>
              <ul className="text-sm text-amber-800 space-y-2">
                <li>• يمكن إلغاء الحجز قبل ساعة واحدة من وقت البداية</li>
                <li>• سيتم استرجاع كامل المبلغ في حالة الإلغاء المبكر</li>
                <li>• الإلغاء المتأخر قد يؤدي لخصم رسوم إدارية</li>
                <li>• في حالة عدم الحضور، لن يتم استرجاع المبلغ</li>
              </ul>
            </div>

            {/* Policy Acceptance Checkbox */}
            <label className="flex items-start gap-3 mb-6 cursor-pointer">
              <input
                type="checkbox"
                checked={policyAccepted}
                onChange={(e) => setPolicyAccepted(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">
                لقد قرأت وأوافق على سياسات إلغاء الحجز
              </span>
            </label>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={handleConfirmCancel}
                disabled={!policyAccepted}
                className={`py-3 rounded-xl transition-colors ${
                  policyAccepted
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                تأكيد الإلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}