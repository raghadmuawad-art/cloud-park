import { ArrowRight, Car, MapPin, Clock, AlertCircle, HelpCircle, Globe, Info, FileText, Trash2, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";

interface AccountScreenProps {
  onBack: () => void;
  userName: string;
  onNavigateTo: (screen: string) => void;
  onOpenChat: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  color?: string;
}

const menuItems: MenuItem[] = [
  { id: "cars", label: "سياراتي", icon: Car },
  { id: "address", label: "عنواني الوطني", icon: MapPin },
  { id: "bookings", label: "حجوزاتي", icon: Clock },
  { id: "violations", label: "مخالفاتي", icon: AlertCircle },
  { id: "support", label: "الدعم والمساعدة", icon: HelpCircle },
  { id: "language", label: "اللغة", icon: Globe },
  { id: "about", label: "من نحن", icon: Info },
  { id: "violations-guide", label: "دليل المخالفات", icon: FileText },
  { id: "terms", label: "الشروط والأحكام", icon: FileText },
  { id: "delete", label: "حذف الحساب", icon: Trash2, color: "text-red-600" },
];

export function AccountScreen({ onBack, userName, onNavigateTo, onOpenChat }: AccountScreenProps) {
  const handleMenuClick = (id: string) => {
    // Handle navigation to different sections
    if (id === "delete") {
      // Open delete account dialog
      setDeleteDialogOpen(true);
    } else if (id === "support") {
      // Open chat
      onOpenChat();
    } else {
      onNavigateTo(id);
    }
  };

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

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
          <h1 className="text-xl">حسابي</h1>
        </div>

        {/* User Info */}
        <div className="px-4 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl">
              {userName.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl mb-1">{userName}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item.id)}
            className={`w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center justify-between ${
              item.id === "delete" ? "border-2 border-red-200" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  item.id === "delete"
                    ? "bg-red-50"
                    : "bg-gray-50"
                }`}
              >
                <item.icon
                  className={`w-6 h-6 ${
                    item.color || "text-gray-700"
                  }`}
                />
              </div>
              <span
                className={`${
                  item.color || "text-gray-900"
                }`}
              >
                {item.label}
              </span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>

      {/* App Info */}
      <div className="p-4 mt-8">
        <div className="bg-white rounded-2xl p-4 text-center">
          <p className="text-gray-500 text-sm mb-1">نسخة التطبيق</p>
          <p className="text-gray-900">1.0.0</p>
        </div>
      </div>

      {/* Delete Account Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right">حذف الحساب</DialogTitle>
            <DialogDescription className="text-right">
              هل أنت متأكد من حذفك للحساب؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل دائم. هذا الإجراء لا يمكن التراجع عنه.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setDeleteDialogOpen(false)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl transition-all"
            >
              إلغاء
            </button>
            <button
              onClick={() => {
                // Handle account deletion
                alert("تم حذف الحساب");
                setDeleteDialogOpen(false);
              }}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition-all"
            >
              حذف الحساب
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}