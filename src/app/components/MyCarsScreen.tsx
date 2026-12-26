import { useState } from "react";
import { ArrowRight, Car, Plus, Edit2, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface MyCarsScreenProps {
  onBack: () => void;
}

interface CarData {
  id: string;
  plateNumber: string;
  brand: string;
  model: string;
  color: string;
}

const mockCars: CarData[] = [
  { id: "1", plateNumber: "أ ب ج 1234", brand: "تويوتا", model: "كامري", color: "أبيض" },
  { id: "2", plateNumber: "د هـ و 5678", brand: "هوندا", model: "أكورد", color: "أسود" },
];

export function MyCarsScreen({ onBack }: MyCarsScreenProps) {
  const [cars, setCars] = useState<CarData[]>(mockCars);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newCar, setNewCar] = useState({
    plateNumber: "",
    brand: "",
    model: "",
    color: "",
  });

  const handleAddCar = () => {
    if (newCar.plateNumber && newCar.brand && newCar.model && newCar.color) {
      const car: CarData = {
        id: Date.now().toString(),
        ...newCar,
      };
      setCars([...cars, car]);
      setNewCar({ plateNumber: "", brand: "", model: "", color: "" });
      setShowAddDialog(false);
    }
  };

  const handleDeleteCar = (id: string) => {
    setCars(cars.filter(car => car.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
          <h1 className="text-xl">سياراتي</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Add Car Button */}
        <button
          onClick={() => setShowAddDialog(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 shadow-sm flex items-center justify-center gap-3 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة مركبة جديدة</span>
        </button>

        {/* Cars List */}
        {cars.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500">لا توجد مركبات مضافة</p>
            <p className="text-sm text-gray-400 mt-2">قم بإضافة مركبتك الأولى</p>
          </div>
        ) : (
          cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Car className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-1">{car.plateNumber}</h3>
                  <p className="text-gray-600">{car.brand} {car.model}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" style={{
                        backgroundColor: car.color === "أبيض" ? "#ffffff" : 
                                       car.color === "أسود" ? "#000000" :
                                       car.color === "أحمر" ? "#ef4444" :
                                       car.color === "أزرق" ? "#3b82f6" :
                                       car.color === "رمادي" ? "#6b7280" : "#9ca3af"
                      }}></div>
                      <span className="text-sm text-gray-500">{car.color}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteCar(car.id)}
                  className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Car Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right">إضافة مركبة جديدة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="plateNumber" className="text-right block mb-2">رقم اللوحة</Label>
              <Input
                id="plateNumber"
                value={newCar.plateNumber}
                onChange={(e) => setNewCar({ ...newCar, plateNumber: e.target.value })}
                placeholder="أ ب ج 1234"
                className="text-right"
              />
            </div>
            <div>
              <Label htmlFor="brand" className="text-right block mb-2">الماركة</Label>
              <Input
                id="brand"
                value={newCar.brand}
                onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                placeholder="تويوتا، هوندا، إلخ"
                className="text-right"
              />
            </div>
            <div>
              <Label htmlFor="model" className="text-right block mb-2">الموديل</Label>
              <Input
                id="model"
                value={newCar.model}
                onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                placeholder="كامري، أكورد، إلخ"
                className="text-right"
              />
            </div>
            <div>
              <Label htmlFor="color" className="text-right block mb-2">اللون</Label>
              <Input
                id="color"
                value={newCar.color}
                onChange={(e) => setNewCar({ ...newCar, color: e.target.value })}
                placeholder="أبيض، أسود، إلخ"
                className="text-right"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleAddCar}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-all"
              >
                إضافة
              </button>
              <button
                onClick={() => setShowAddDialog(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
