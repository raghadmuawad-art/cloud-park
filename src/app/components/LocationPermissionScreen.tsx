import { MapPin, CheckCircle } from "lucide-react";
import { useState } from "react";

interface LocationPermissionScreenProps {
  onPermissionGranted: () => void;
}

export function LocationPermissionScreen({ onPermissionGranted }: LocationPermissionScreenProps) {
  const [requesting, setRequesting] = useState(false);

  const handleRequestPermission = () => {
    setRequesting(true);
    
    // Request geolocation permission
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Permission granted
          setTimeout(() => {
            onPermissionGranted();
          }, 500);
        },
        () => {
          // Permission denied or error
          // For demo purposes, we'll still proceed
          setTimeout(() => {
            onPermissionGranted();
          }, 500);
        }
      );
    } else {
      // Geolocation not supported
      setTimeout(() => {
        onPermissionGranted();
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-6">
            <MapPin className="w-12 h-12 text-blue-600" />
          </div>

          {/* Title */}
          <h2 className="text-2xl text-gray-900 mb-3">
            السماح بالوصول للموقع
          </h2>

          {/* Description */}
          <p className="text-gray-600 mb-8 leading-relaxed">
            للاستفادة من جميع ميزات التطبيق والعثور على أقرب المواقف المتاحة، نحتاج إلى الوصول إلى موقعك الحالي
          </p>

          {/* Features List */}
          <div className="space-y-4 mb-8 text-right">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900">العثور على أقرب المواقف</p>
                <p className="text-sm text-gray-500">نعرض لك المواقف الأقرب لموقعك الحالي</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900">التنقل السهل</p>
                <p className="text-sm text-gray-500">نوجهك إلى الموقف المحجوز بسهولة</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900">توفير الوقت</p>
                <p className="text-sm text-gray-500">احجز أقرب موقف متاح في ثوانٍ</p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleRequestPermission}
            disabled={requesting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mb-3"
          >
            {requesting ? "جارٍ الطلب..." : "السماح بالوصول للموقع"}
          </button>

          <button
            onClick={onPermissionGranted}
            className="w-full text-gray-500 hover:text-gray-700 py-3 transition-colors"
          >
            تخطي الآن
          </button>
        </div>

        {/* Privacy Note */}
        <p className="text-center text-gray-600 text-sm mt-6">
          🔒 نحن نحترم خصوصيتك ولا نشارك بياناتك مع أطراف خارجية
        </p>
      </div>
    </div>
  );
}
