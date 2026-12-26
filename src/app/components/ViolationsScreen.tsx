import { useState } from "react";
import { ArrowRight, AlertCircle, Clock, CheckCircle, CreditCard } from "lucide-react";

interface ViolationsScreenProps {
  onBack: () => void;
}

interface Violation {
  id: string;
  type: string;
  description: string;
  amount: number;
  date: string;
  location: string;
  status: "pending" | "paid" | "processing";
}

const mockViolations: Violation[] = [
  {
    id: "V001",
    type: "تجاوز وقت الحجز",
    description: "تجاوز المدة المحجوزة بـ 45 دقيقة",
    amount: 50,
    date: "2025-12-15",
    location: "موقف مول الرياض",
    status: "pending",
  },
  {
    id: "V002",
    type: "ركن خاطئ",
    description: "الركن في موقف غير المحجوز",
    amount: 100,
    date: "2025-12-10",
    location: "موقف برج المملكة",
    status: "processing",
  },
  {
    id: "V003",
    type: "تجاوز وقت الحجز",
    description: "تجاوز المدة المحجوزة بـ 20 دقيقة",
    amount: 30,
    date: "2025-12-01",
    location: "موقف حياة مول",
    status: "paid",
  },
];

export function ViolationsScreen({ onBack }: ViolationsScreenProps) {
  const [selectedTab, setSelectedTab] = useState<"all" | "pending" | "paid" | "processing">("all");

  const filteredViolations = selectedTab === "all" 
    ? mockViolations 
    : mockViolations.filter(v => v.status === selectedTab);

  const getStatusColor = (status: Violation["status"]) => {
    switch (status) {
      case "pending":
        return "bg-red-100 text-red-700";
      case "processing":
        return "bg-yellow-100 text-yellow-700";
      case "paid":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: Violation["status"]) => {
    switch (status) {
      case "pending":
        return "غير مدفوعة";
      case "processing":
        return "قيد المعالجة";
      case "paid":
        return "مدفوعة";
      default:
        return "";
    }
  };

  const getStatusIcon = (status: Violation["status"]) => {
    switch (status) {
      case "pending":
        return <AlertCircle className="w-5 h-5" />;
      case "processing":
        return <Clock className="w-5 h-5" />;
      case "paid":
        return <CheckCircle className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const totalPending = mockViolations
    .filter(v => v.status === "pending")
    .reduce((sum, v) => sum + v.amount, 0);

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
          <h1 className="text-xl">مخالفاتي</h1>
        </div>

        {/* Summary */}
        {totalPending > 0 && (
          <div className="px-4 pb-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-white/80 text-sm mb-1">إجمالي المخالفات غير المدفوعة</p>
              <p className="text-2xl">{totalPending} ﷼</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex overflow-x-auto">
          <button
            onClick={() => setSelectedTab("all")}
            className={`flex-1 py-3 px-4 whitespace-nowrap ${
              selectedTab === "all"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            الكل ({mockViolations.length})
          </button>
          <button
            onClick={() => setSelectedTab("pending")}
            className={`flex-1 py-3 px-4 whitespace-nowrap ${
              selectedTab === "pending"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            غير مدفوعة ({mockViolations.filter(v => v.status === "pending").length})
          </button>
          <button
            onClick={() => setSelectedTab("processing")}
            className={`flex-1 py-3 px-4 whitespace-nowrap ${
              selectedTab === "processing"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            قيد المعالجة ({mockViolations.filter(v => v.status === "processing").length})
          </button>
          <button
            onClick={() => setSelectedTab("paid")}
            className={`flex-1 py-3 px-4 whitespace-nowrap ${
              selectedTab === "paid"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            } transition-colors`}
          >
            مدفوعة ({mockViolations.filter(v => v.status === "paid").length})
          </button>
        </div>
      </div>

      {/* Violations List */}
      <div className="p-4 space-y-3">
        {filteredViolations.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500">لا توجد مخالفات</p>
            <p className="text-sm text-gray-400 mt-2">رائع! سجلك نظيف</p>
          </div>
        ) : (
          filteredViolations.map((violation) => (
            <div
              key={violation.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">{violation.type}</h3>
                  <p className="text-sm text-gray-500">رقم المخالفة: {violation.id}</p>
                </div>
                <div className={`px-3 py-1 rounded-xl flex items-center gap-2 ${getStatusColor(violation.status)}`}>
                  {getStatusIcon(violation.status)}
                  <span className="text-sm">{getStatusText(violation.status)}</span>
                </div>
              </div>

              <p className="text-gray-600 mb-3">{violation.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <span>{violation.date}</span>
                <span>•</span>
                <span>{violation.location}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div>
                  <p className="text-sm text-gray-500">المبلغ</p>
                  <p className="text-xl text-gray-900">{violation.amount} ﷼</p>
                </div>
                {violation.status === "pending" && (
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition-all flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    <span>دفع الآن</span>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pay All Button */}
      {totalPending > 0 && selectedTab !== "paid" && (
        <div className="fixed bottom-0 right-0 left-0 bg-white border-t border-gray-200 p-4">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all shadow-lg">
            دفع جميع المخالفات ({totalPending} ﷼)
          </button>
        </div>
      )}
    </div>
  );
}
