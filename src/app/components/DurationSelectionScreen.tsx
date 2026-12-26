import { useState } from "react";
import { ArrowRight, Clock, MapPin, Calendar } from "lucide-react";

interface DurationSelectionScreenProps {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  onBack: () => void;
  onConfirm: (duration: number, price: number) => void;
}

const durationOptions = [
  { hours: 1, price: 4 },
  { hours: 2, price: 8 },
  { hours: 3, price: 12 },
  { hours: 4, price: 16 },
  { hours: 5, price: 20 },
  { hours: 6, price: 24 },
  { hours: 7, price: 28 },
  { hours: 8, price: 32 },
  { hours: 9, price: 36 },
  { hours: 10, price: 40 },
];

export function DurationSelectionScreen({
  spotId,
  spotName,
  floor,
  location,
  onBack,
  onConfirm,
}: DurationSelectionScreenProps) {
  const [selectedDuration, setSelectedDuration] = useState<number>(1);

  const selectedOption = durationOptions.find(d => d.hours === selectedDuration);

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
          <h1 className="text-xl text-gray-900">اختر المدة</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Selected Spot Info */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 text-white">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">{spotName}</div>
            <p className="text-white/80">الموقف المختار</p>
          </div>
          
          <div className="space-y-3 pt-4 border-t border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/80" />
                <span className="text-white/80">الموقع</span>
              </div>
              <span>{location}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-white/80" />
                <span className="text-white/80">الدور</span>
              </div>
              <span>{floor}</span>
            </div>
          </div>
        </div>

        {/* Duration Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-blue-600" />
            <h2 className="text-lg text-gray-900">كم ساعة تحتاج؟</h2>
          </div>
          
          <div className="grid grid-cols-5 gap-3 mb-6">
            {durationOptions.map((option) => (
              <button
                key={option.hours}
                onClick={() => setSelectedDuration(option.hours)}
                className={`py-3 rounded-xl transition-all ${
                  selectedDuration === option.hours
                    ? "bg-blue-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <div className="text-lg">{option.hours}</div>
                <div className="text-xs opacity-80">ساعة</div>
              </button>
            ))}
          </div>

          {/* Price Summary */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">المدة</span>
              <span className="text-gray-900">{selectedDuration} ساعة</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">السعر لكل ساعة</span>
              <span className="text-gray-900">4 ريال</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
              <span className="text-lg text-gray-900">المبلغ الإجمالي</span>
              <span className="text-2xl text-blue-600">{selectedOption?.price} ريال</span>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => selectedOption && onConfirm(selectedDuration, selectedOption.price)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all shadow-lg"
        >
          متابعة للدفع
        </button>
      </div>
    </div>
  );
}
