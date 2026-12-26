import { useState } from "react";
import { MapPin, Navigation, MessageCircle, Menu, User, Clock, Search, Zap } from "lucide-react";
import mapImage from "../../assets/map.png";

interface ParkingSpot {
  id: string;
  name: string;
  location: string;
  floor: string;
  available: boolean;
  position: { x: number; y: number };
  price: number;
  distance: string;
}

interface MainScreenProps {
  onNavigateToBooking: () => void;
  onOpenChat: () => void;
  userName: string;
  onNavigateToMyBookings: () => void;
  onNavigateToAccount: () => void;
  onQuickBooking?: (spot: ParkingSpot) => void;
}

const parkingSpots: ParkingSpot[] = [
  { id: "A1", name: "P1", location: "شارع الملك فهد", floor: "الدور الأول", available: true, position: { x: 20, y: 40 }, price: 4, distance: "0.3 كم" },
  { id: "A2", name: "P2", location: "طريق الملك فهد", floor: "الدور الثاني", available: true, position: { x: 35, y: 40 }, price: 4, distance: "0.5 كم" },
  { id: "B1", name: "P3", location: "طريق الملك عبدالعزيز", floor: "الدور الثاني", available: false, position: { x: 60, y: 35 }, price: 4, distance: "1.2 كم" },
  { id: "B2", name: "P4", location: "شارع العليا", floor: "الدور الأرضي", available: true, position: { x: 25, y: 40 }, price: 4, distance: "0.8 كم" },
  { id: "C1", name: "P5", location: "شارع التخصصي", floor: "الدور الأول", available: false, position: { x: 70, y: 20 }, price: 4, distance: "1.1 كم" },
  { id: "C2", name: "P6", location: "طريق الملك فهد", floor: "الدور الأول", available: false, position: { x: 45, y: 50 }, price: 4, distance: "0.9 كم" },
  { id: "D1", name: "P7", location: "شارع الأمير محمد", floor: "الدور الأرضي", available: true, position: { x: 30, y: 40 }, price: 4, distance: "1.5 كم" },
  { id: "D2", name: "P8", location: "طريق المدينة", floor: "الدور الثالث", available: false, position: { x: 80, y: 55 }, price: 4, distance: "2.0 كم" },
  { id: "E1", name: "P9", location: "شارع العليا العام", floor: "الدور الثاني", available: false, position: { x: 15, y: 40 }, price: 4, distance: "0.6 كم" },
];

export function MainScreen({ onNavigateToBooking, onOpenChat, userName, onNavigateToMyBookings, onNavigateToAccount, onQuickBooking }: MainScreenProps) {
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [activeTab, setActiveTab] = useState<"map" | "list">("map");

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">مرحباً</p>
                <p className="text-gray-900">{userName}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن موقف قريب..."
              className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="bg-white border-b">
        <div className="flex">
          <button
            onClick={() => setActiveTab("map")}
            className={`flex-1 py-3 ${
              activeTab === "map"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            الخريطة
          </button>
          <button
            onClick={() => setActiveTab("list")}
            className={`flex-1 py-3 ${
              activeTab === "list"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            القائمة
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pb-20">
        {activeTab === "map" ? (
          <div className="relative">
            {/* Map */}
            <div className="relative h-[500px] bg-gray-200">
              <img
                src={mapImage}
                alt="خريطة مواقف الرياض"
                className="w-full h-full object-cover"
              />
              
              {/* User Location */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                </div>
              </div>

              {/* Parking Spots */}
              {parkingSpots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setSelectedSpot(spot)}
                  className="absolute group"
                  style={{
                    right: `${spot.position.x}%`,
                    top: `${spot.position.y}%`,
                    transform: "translate(50%, -50%)",
                  }}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all group-hover:scale-110 ${
                      spot.available
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-red-500 hover:bg-red-600"
                    }`}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-8 right-1/2 translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {spot.id}
                  </div>
                </button>
              ))}
            </div>

            {/* Auto Select Button Below Map */}
            <div className="p-4 bg-white border-b">
              <button
                onClick={() => {
                  // Select closest available spot
                  const availableSpot = parkingSpots.find(s => s.available);
                  if (availableSpot) {
                    setSelectedSpot(availableSpot);
                  }
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Zap className="w-5 h-5" />
                <span>تحديد الموقف تلقائياً</span>
              </button>
            </div>

            {/* Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm">متاح</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm">مشغول</span>
              </div>
            </div>

            {/* Locate Me Button */}
            <button className="absolute bottom-4 left-4 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-105">
              <Navigation className="w-6 h-6" />
            </button>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {/* Sort available spots first */}
            {parkingSpots
              .sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0))
              .map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedSpot(spot)}
                className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-gray-900 mb-1">{spot.name}</h3>
                    <p className="text-sm text-gray-500">{spot.location}</p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm ${
                      spot.available
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {spot.available ? "متاح" : "مشغول"}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{spot.floor}</span>
                  <span>•</span>
                  <span>{spot.distance}</span>
                  <span>•</span>
                  <span>{spot.price} ريال/ساعة</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected Spot Details Modal */}
      {selectedSpot && (
        <div
          className="fixed inset-0 bg-black/50 z-20 flex items-end"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            className="bg-white rounded-t-3xl w-full p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl text-gray-900 mb-1">{selectedSpot.name}</h2>
                <p className="text-gray-600">{selectedSpot.location}</p>
              </div>
              <div
                className={`px-4 py-2 rounded-xl ${
                  selectedSpot.available
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {selectedSpot.available ? "متاح" : "مشغول"}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">الدور</p>
                  <p>{selectedSpot.floor}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Navigation className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">المسافة</p>
                  <p>{selectedSpot.distance}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">السعر</p>
                  <p>{selectedSpot.price} ريال/ساعة</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (selectedSpot.available && onQuickBooking) {
                  onQuickBooking(selectedSpot);
                  setSelectedSpot(null);
                }
              }}
              disabled={!selectedSpot.available}
              className={`w-full py-4 rounded-2xl transition-all ${
                selectedSpot.available
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              {selectedSpot.available ? "احجز الآن" : "غير متاح"}
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 right-0 left-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around py-3">
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <MapPin className="w-6 h-6" />
            <span className="text-xs">الخريطة</span>
          </button>
          <button
            onClick={onNavigateToMyBookings}
            className="flex flex-col items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <Clock className="w-6 h-6" />
            <span className="text-xs">حجوزاتي</span>
          </button>
          <button
            onClick={onOpenChat}
            className="flex flex-col items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-xs">المساعدة</span>
          </button>
          <button
            onClick={onNavigateToAccount}
            className="flex flex-col items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <User className="w-6 h-6" />
            <span className="text-xs">حسابي</span>
          </button>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={onOpenChat}
        className="fixed bottom-24 left-4 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-xl transition-all hover:scale-110 z-10"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}