import { useState } from "react";
import { MapPin, Clock, User, Mail, Phone, Calendar, TrendingUp, Car, DollarSign } from "lucide-react";
import adminMap from "../../assets/Admin.png";

interface ParkingSpot {
  id: string;
  name: string;
  floor: string;
  status: "available" | "occupied";
  bookedBy?: {
    name: string;
    email: string;
    phone: string;
    startTime: string;
    endTime: string;
    duration: number;
    price: number;
  };
}

const parkingData: ParkingSpot[] = [
  { id: "P1", name: "موقف A-1", floor: "الدور الأول", status: "occupied", bookedBy: { name: "أحمد محمد", email: "ahmed@example.com", phone: "0501234567", startTime: "10:00 صباحاً", endTime: "12:00 ظهراً", duration: 2, price: 20 } },
  { id: "P2", name: "موقف A-2", floor: "الدور الأول", status: "available" },
  { id: "P3", name: "موقف A-3", floor: "الدور الأول", status: "occupied", bookedBy: { name: "سارة علي", email: "sara@example.com", phone: "0509876543", startTime: "09:30 صباحاً", endTime: "11:30 صباحاً", duration: 2, price: 20 } },
  { id: "P4", name: "موقف A-4", floor: "الدور الأول", status: "available" },
  { id: "P5", name: "موقف B-1", floor: "الدور الثاني", status: "occupied", bookedBy: { name: "محمد خالد", email: "mohammed@example.com", phone: "0551234567", startTime: "11:00 صباحاً", endTime: "12:00 ظهراً", duration: 1, price: 10 } },
  { id: "P6", name: "موقف B-2", floor: "الدور الثاني", status: "available" },
  { id: "P7", name: "موقف B-3", floor: "الدور الثاني", status: "available" },
  { id: "P8", name: "موقف B-4", floor: "الدور الثاني", status: "occupied", bookedBy: { name: "فاطمة أحمد", email: "fatima@example.com", phone: "0567891234", startTime: "10:30 صباحاً", endTime: "12:30 ظهراً", duration: 2, price: 20 } },
  { id: "P9", name: "موقف C-1", floor: "الدور الثالث", status: "available" },
  { id: "P10", name: "موقف C-2", floor: "الدور الثالث", status: "available" },
  { id: "P11", name: "موقف C-3", floor: "الدور الثالث", status: "occupied", bookedBy: { name: "عبدالله سعيد", email: "abdullah@example.com", phone: "0543219876", startTime: "09:00 صباحاً", endTime: "11:00 صباحاً", duration: 2, price: 20 } },
  { id: "P12", name: "موقف C-4", floor: "الدور الثالث", status: "available" },
];

export function AdminDashboard() {
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");

  const occupiedSpots = parkingData.filter((spot) => spot.status === "occupied").length;
  const availableSpots = parkingData.filter((spot) => spot.status === "available").length;
  const occupancyRate = Math.round((occupiedSpots / parkingData.length) * 100);
  const totalRevenue = parkingData
    .filter((spot) => spot.status === "occupied")
    .reduce((sum, spot) => sum + (spot.bookedBy?.price || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl text-gray-900">لوحة التحكم</h1>
              <p className="text-sm text-gray-500">إدارة مواقف السيارات</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-2 rounded-xl transition-colors ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                شبكة
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`px-4 py-2 rounded-xl transition-colors ${
                  viewMode === "map"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                خريطة
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-4 text-white">
              <Car className="w-6 h-6 mb-2 opacity-80" />
              <p className="text-2xl mb-1">{parkingData.length}</p>
              <p className="text-xs text-white/80">إجمالي المواقف</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-4 text-white">
              <TrendingUp className="w-6 h-6 mb-2 opacity-80" />
              <p className="text-2xl mb-1">{occupancyRate}%</p>
              <p className="text-xs text-white/80">نسبة الإشغال</p>
            </div>
            <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-4 text-white">
              <MapPin className="w-6 h-6 mb-2 opacity-80" />
              <p className="text-2xl mb-1">{occupiedSpots}</p>
              <p className="text-xs text-white/80">مواقف مشغولة</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-4 text-white">
              <DollarSign className="w-6 h-6 mb-2 opacity-80" />
              <p className="text-2xl mb-1">{totalRevenue}</p>
              <p className="text-xs text-white/80">الإيرادات (ريال)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {parkingData.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedSpot(spot)}
                className={`relative rounded-2xl p-4 transition-all hover:scale-105 shadow-sm ${
                  spot.status === "available"
                    ? "bg-green-100 hover:bg-green-200"
                    : "bg-red-100 hover:bg-red-200"
                }`}
              >
                <div
                  className={`absolute top-2 left-2 w-3 h-3 rounded-full ${
                    spot.status === "available" ? "bg-green-500" : "bg-red-500"
                  } animate-pulse`}
                ></div>
                <div className="text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-2 rounded-2xl flex items-center justify-center ${
                      spot.status === "available"
                        ? "bg-green-200"
                        : "bg-red-200"
                    }`}
                  >
                    <Car
                      className={`w-8 h-8 ${
                        spot.status === "available"
                          ? "text-green-700"
                          : "text-red-700"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-lg mb-1 ${
                      spot.status === "available"
                        ? "text-green-900"
                        : "text-red-900"
                    }`}
                  >
                    {spot.id}
                  </p>
                  <p
                    className={`text-xs ${
                      spot.status === "available"
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {spot.floor}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      spot.status === "available"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {spot.status === "available" ? "متاح" : "مشغول"}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <div className="relative">
              <img
                src={adminMap}
                alt="خريطة المواقف"
                className="w-full h-[500px] object-cover rounded-2xl"
              />
              {/* Overlay to make it look more like a map */}
              <div className="absolute inset-0 bg-blue-900/10 rounded-2xl pointer-events-none"></div>
              
              {parkingData.map((spot, index) => {
                const hasVehicle = spot.status === "occupied";
                return (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedSpot(spot)}
                    className="absolute group z-10"
                    style={{
                      right: `${15 + (index % 4) * 22}%`,
                      top: `${20 + Math.floor(index / 4) * 30}%`,
                    }}
                  >
                    {/* Parking spot indicator */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all group-hover:scale-110 border-2 ${
                        hasVehicle
                          ? "bg-red-500 border-red-600"
                          : "bg-green-500 border-green-600"
                      }`}
                    >
                      {hasVehicle ? (
                        <Car className="w-7 h-7 text-white" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-8 h-6 border-2 border-white rounded-sm border-dashed"></div>
                        </div>
                      )}
                    </div>
                    {/* Spot ID label */}
                    <div className={`absolute -bottom-6 right-1/2 translate-x-1/2 px-2 py-1 rounded text-xs whitespace-nowrap ${
                      hasVehicle ? "bg-red-600" : "bg-green-600"
                    } text-white`}>
                      {spot.id}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Spot Details Modal */}
      {selectedSpot && (
        <div
          className="fixed inset-0 bg-black/50 z-20 flex items-end md:items-center md:justify-center"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            className="bg-white rounded-t-3xl md:rounded-3xl w-full md:max-w-md p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6 md:hidden"></div>

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl text-gray-900 mb-1">{selectedSpot.id}</h2>
                <p className="text-gray-600">{selectedSpot.floor}</p>
              </div>
              <div
                className={`px-4 py-2 rounded-xl ${
                  selectedSpot.status === "available"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {selectedSpot.status === "available" ? "متاح" : "مشغول"}
              </div>
            </div>

            {selectedSpot.status === "occupied" && selectedSpot.bookedBy && (
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-2xl p-4">
                  <h3 className="text-gray-900 mb-4">معلومات الحجز</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">اسم المستخدم</p>
                        <p className="text-gray-900">{selectedSpot.bookedBy.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                        <p className="text-gray-900">{selectedSpot.bookedBy.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">رقم الجوال</p>
                        <p className="text-gray-900">{selectedSpot.bookedBy.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">وقت البدء</p>
                        <p className="text-gray-900">{selectedSpot.bookedBy.startTime}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">وقت الانتهاء</p>
                        <p className="text-gray-900">{selectedSpot.bookedBy.endTime}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">المدة</span>
                        <span className="text-gray-900">{selectedSpot.bookedBy.duration} ساعة</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-gray-600">المبلغ</span>
                        <span className="text-xl text-gray-900">{selectedSpot.bookedBy.price} ريال</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedSpot.status === "available" && (
              <div className="bg-green-50 rounded-2xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Car className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-gray-900 mb-1">الموقف متاح</p>
                <p className="text-sm text-gray-600">لا توجد حجوزات نشطة</p>
              </div>
            )}

            <button
              onClick={() => setSelectedSpot(null)}
              className="w-full mt-6 bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-2xl transition-all"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}