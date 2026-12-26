import { useState } from "react";
import { User, Phone } from "lucide-react";
import logo from "../../assets/CloudPark.png";

interface RegisterScreenProps {
  onRegister: (userData: {
    name: string;
    phone: string;
  }) => void;
}

export function RegisterScreen({ onRegister }: RegisterScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      onRegister(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img 
              src={logo} 
              alt="Cloud Park Logo"
              className="w-32 h-32 object-contain"
            />
          </div>
          <h1 className="text-4xl mb-3 text-gray-900" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: '700' }}>
            Cloud Park
          </h1>
          <p className="text-xl text-gray-600 mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
            موقفك صار أسهل ومضمون
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl mb-6 text-center text-gray-900">إنشاء حساب جديد</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 mb-2">الاسم الكامل</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-12 pl-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 mb-2">رقم الجوال</label>
              <div className="relative">
                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pr-12 pl-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="05xxxxxxxx"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl mt-6"
            >
              تسجيل
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            لديك حساب بالفعل؟{" "}
            <button className="text-blue-600 hover:text-blue-700">
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}