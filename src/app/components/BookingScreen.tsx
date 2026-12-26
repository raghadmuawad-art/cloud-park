import { useState } from "react";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";

interface BookingScreenProps {
  onBack: () => void;
  onSpotSelect: (spot: {
    spotId: string;
    spotName: string;
    floor: string;
    location: string;
  }) => void;
}

interface ParkingSpot {
  id: string;
  name: string;
  location: string;
  floor: string;
  available: boolean;
  price: number;
  distance: string;
}

const availableSpots: ParkingSpot[] = [
  { id: "A1", name: "موقف مول الرياض", location: "شارع الملك فهد", floor: "الدور الأول", available: true, price: 4, distance: "0.3 كم" },
  { id: "A2", name: "موقف برج الفيصلية", location: "طريق الملك فهد", floor: "الدور الثاني", available: true, price: 4, distance: "0.5 كم" },
  { id: "B2", name: "موقف حياة مول", location: "شارع العليا", floor: "الدور الأرضي", available: true, price: 4, distance: "0.8 كم" },
  { id: "C1", name: "موقف الرياض بارك", location: "شارع التخصصي", floor: "الدور الأول", available: true, price: 4, distance: "1.1 كم" },
  { id: "D1", name: "موقف العثيم مول", location: "شارع الأمير محمد", floor: "الدور الأرضي", available: true, price: 4, distance: "1.5 كم" },
  { id: "E1", name: "موقف الرياض غاليري", location: "شارع العليا العام", floor: "الدور الثاني", available: true, price: 4, distance: "0.6 كم" },
];

export function BookingScreen({ onBack, onSpotSelect }: BookingScreenProps) {
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);

  const handleConfirm = () => {
    if (selectedSpot) {
      onSpotSelect({
        spotId: selectedSpot.id,
        spotName: selectedSpot.name,
        floor: selectedSpot.floor,
        location: selectedSpot.location,
      });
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
          <h1 className="text-xl text-gray-900">حجز موقف</h1>
        </div>
      </div>

      <div className="p-4 space-y-6 pb-24">
        {/* Manual Selection */}
        <div>
          <h2 className="text-xl text-gray-900 mb-4">اختر موقف</h2>
          <div className="space-y-3">
            {availableSpots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedSpot(spot)}
                className={`w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right border-2 ${
                  selectedSpot?.id === spot.id
                    ? "border-blue-600"
                    : "border-transparent"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-gray-900 mb-1">{spot.name}</h3>
                    <p className="text-sm text-gray-500">{spot.location}</p>
                  </div>
                  {selectedSpot?.id === spot.id && (
                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  )}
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
        </div>

        {/* Selected Spot Details */}
        {selectedSpot && (
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-white" />
              <h3 className="text-lg">الموقف المحدد</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xl mb-1">{selectedSpot.name}</p>
                <p className="text-sm text-white/80">{selectedSpot.location}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80 pt-3 border-t border-white/20">
                <MapPin className="w-4 h-4" />
                <span>{selectedSpot.floor}</span>
                <span>•</span>
                <span>{selectedSpot.distance}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 right-0 left-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={handleConfirm}
          disabled={!selectedSpot}
          className={`w-full py-4 rounded-2xl transition-all ${
            selectedSpot
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          متابعة لاختيار المدة
        </button>
      </div>
    </div>
  );
}
