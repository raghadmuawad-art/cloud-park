import { useState } from "react";
import { ArrowRight, MapPin, Plus, Trash2, Home, Building2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface MyAddressesScreenProps {
  onBack: () => void;
}

interface AddressData {
  id: string;
  title: string;
  shortCode: string;
  fullAddress: string;
  type: "home" | "work" | "other";
}

const mockAddresses: AddressData[] = [
  { 
    id: "1", 
    title: "المنزل", 
    shortCode: "RYKH-1234-5678", 
    fullAddress: "الرياض، حي العليا، شارع الملك فهد",
    type: "home"
  },
  { 
    id: "2", 
    title: "العمل", 
    shortCode: "RYKH-9876-5432", 
    fullAddress: "الرياض، حي الملز، طريق الملك عبدالله",
    type: "work"
  },
];

export function MyAddressesScreen({ onBack }: MyAddressesScreenProps) {
  const [addresses, setAddresses] = useState<AddressData[]>(mockAddresses);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newAddress, setNewAddress] = useState({
    title: "",
    shortCode: "",
    fullAddress: "",
    type: "other" as "home" | "work" | "other",
  });

  const handleAddAddress = () => {
    if (newAddress.title && newAddress.shortCode && newAddress.fullAddress) {
      const address: AddressData = {
        id: Date.now().toString(),
        ...newAddress,
      };
      setAddresses([...addresses, address]);
      setNewAddress({ title: "", shortCode: "", fullAddress: "", type: "other" });
      setShowAddDialog(false);
    }
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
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
          <h1 className="text-xl">عناويني الوطنية</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Add Address Button */}
        <button
          onClick={() => setShowAddDialog(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 shadow-sm flex items-center justify-center gap-3 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة عنوان وطني جديد</span>
        </button>

        {/* Addresses List */}
        {addresses.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500">لا توجد عناوين وطنية مضافة</p>
            <p className="text-sm text-gray-400 mt-2">قم بإضافة عنوانك الوطني الأول</p>
          </div>
        ) : (
          addresses.map((address) => (
            <div
              key={address.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  address.type === "home" ? "bg-gradient-to-br from-green-500 to-emerald-600" :
                  address.type === "work" ? "bg-gradient-to-br from-purple-500 to-indigo-600" :
                  "bg-gradient-to-br from-blue-500 to-indigo-600"
                }`}>
                  {address.type === "home" ? (
                    <Home className="w-8 h-8 text-white" />
                  ) : address.type === "work" ? (
                    <Building2 className="w-8 h-8 text-white" />
                  ) : (
                    <MapPin className="w-8 h-8 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-1">{address.title}</h3>
                  <div className="bg-blue-50 text-blue-700 inline-block px-3 py-1 rounded-lg text-sm mb-2 font-mono">
                    {address.shortCode}
                  </div>
                  <p className="text-gray-600 text-sm">{address.fullAddress}</p>
                </div>
                <button
                  onClick={() => handleDeleteAddress(address.id)}
                  className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Address Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right">إضافة عنوان وطني جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="title" className="text-right block mb-2">عنوان الموقع</Label>
              <Input
                id="title"
                value={newAddress.title}
                onChange={(e) => setNewAddress({ ...newAddress, title: e.target.value })}
                placeholder="المنزل، العمل، إلخ"
                className="text-right"
              />
            </div>
            <div>
              <Label htmlFor="type" className="text-right block mb-2">نوع العنوان</Label>
              <select
                id="type"
                value={newAddress.type}
                onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value as "home" | "work" | "other" })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              >
                <option value="home">منزل</option>
                <option value="work">عمل</option>
                <option value="other">أخرى</option>
              </select>
            </div>
            <div>
              <Label htmlFor="shortCode" className="text-right block mb-2">الرمز المختصر</Label>
              <Input
                id="shortCode"
                value={newAddress.shortCode}
                onChange={(e) => setNewAddress({ ...newAddress, shortCode: e.target.value })}
                placeholder="RYKH-1234-5678"
                className="text-right font-mono"
              />
            </div>
            <div>
              <Label htmlFor="fullAddress" className="text-right block mb-2">العنوان الكامل</Label>
              <Input
                id="fullAddress"
                value={newAddress.fullAddress}
                onChange={(e) => setNewAddress({ ...newAddress, fullAddress: e.target.value })}
                placeholder="الرياض، حي العليا، شارع الملك فهد"
                className="text-right"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleAddAddress}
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
