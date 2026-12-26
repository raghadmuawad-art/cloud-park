import { useState } from "react";
import { RegisterScreen } from "./components/RegisterScreen";
import { LocationPermissionScreen } from "./components/LocationPermissionScreen";
import { MainScreen } from "./components/MainScreen";
import { BookingScreen } from "./components/BookingScreen";
import { DurationSelectionScreen } from "./components/DurationSelectionScreen";
import { PaymentScreen } from "./components/PaymentScreen";
import { ReceiptScreen } from "./components/ReceiptScreen";
import { ConfirmationScreen } from "./components/ConfirmationScreen";
import { QuickBookingSuccessScreen } from "./components/QuickBookingSuccessScreen";
import { QuickPaymentScreen } from "./components/QuickPaymentScreen";
import { ChatBot } from "./components/ChatBot";
import { AdminDashboard } from "./components/AdminDashboard";
import { MyBookingsScreen } from "./components/MyBookingsScreen";
import { AccountScreen } from "./components/AccountScreen";
import { MyCarsScreen } from "./components/MyCarsScreen";
import { MyAddressesScreen } from "./components/MyAddressesScreen";
import { ViolationsScreen } from "./components/ViolationsScreen";
import { SupportScreen } from "./components/SupportScreen";
import { LanguageScreen } from "./components/LanguageScreen";

type Screen = "register" | "location" | "main" | "booking" | "duration" | "payment" | "receipt" | "confirmation" | "quickSuccess" | "quickPayment" | "admin" | "myBookings" | "account" | "cars" | "address" | "violations" | "support" | "language";

interface User {
  name: string;
  phone: string;
}

interface Booking {
  id: string;
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  duration: number;
  price: number;
  isAutoSelect: boolean;
  startTime: string;
  endTime: string;
  status: "active" | "completed" | "cancelled";
  date: string;
}

interface BookingRequest {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  duration: number;
  price: number;
  isAutoSelect: boolean;
}

interface QuickBookingSpot {
  id: string;
  name: string;
  location: string;
  floor: string;
  price: number;
}

interface ManualBookingData {
  spotId: string;
  spotName: string;
  floor: string;
  location: string;
  duration?: number;
  price?: number;
  startTime?: string;
  endTime?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("register");
  const [user, setUser] = useState<User | null>(null);
  const [currentBooking, setCurrentBooking] = useState<BookingRequest | null>(null);
  const [manualBookingData, setManualBookingData] = useState<ManualBookingData | null>(null);
  const [quickBookingSpot, setQuickBookingSpot] = useState<QuickBookingSpot | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [highlightUserLocation, setHighlightUserLocation] = useState(false);

  const handleRegister = (userData: User) => {
    setUser(userData);
    setCurrentScreen("location");
  };

  const handleNavigateToBooking = () => {
    setCurrentScreen("booking");
  };

  const handleQuickBooking = (spot: QuickBookingSpot) => {
    setQuickBookingSpot(spot);
    setCurrentScreen("quickSuccess");
  };

  const handleBookingConfirm = (booking: BookingRequest) => {
    setCurrentBooking(booking);
    setCurrentScreen("confirmation");
  };

  const handlePaymentComplete = () => {
    if (currentBooking) {
      // إنشاء حجز جديد وإضافته إلى القائمة
      const now = new Date();
      const endTime = new Date(now.getTime() + currentBooking.duration * 60 * 60 * 1000);
      
      const newBooking: Booking = {
        id: `B${Date.now()}`,
        ...currentBooking,
        startTime: now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
        endTime: endTime.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
        status: "active",
        date: "اليوم"
      };
      
      setBookings([newBooking, ...bookings]);
      setCurrentBooking(null);
    }
    setCurrentScreen("main");
  };

  // Quick access to admin dashboard (for demo purposes)
  // In production, this would be a separate authenticated route
  const showAdminDashboard = () => {
    setCurrentScreen("admin");
  };

  return (
    <div className="size-full">
      {currentScreen === "register" && (
        <RegisterScreen onRegister={handleRegister} />
      )}
      
      {currentScreen === "location" && (
        <LocationPermissionScreen onPermissionGranted={() => setCurrentScreen("main")} />
      )}
      
      {currentScreen === "main" && user && (
        <MainScreen
          userName={user.name}
          onNavigateToBooking={handleNavigateToBooking}
          onOpenChat={() => setShowChat(true)}
          onNavigateToMyBookings={() => setCurrentScreen("myBookings")}
          onNavigateToAccount={() => setCurrentScreen("account")}
          onQuickBooking={handleQuickBooking}
        />
      )}
      
      {currentScreen === "booking" && (
        <BookingScreen
          onBack={() => setCurrentScreen("main")}
          onSpotSelect={(spot) => {
            setManualBookingData(spot);
            setCurrentScreen("duration");
          }}
        />
      )}
      
      {currentScreen === "duration" && manualBookingData && (
        <DurationSelectionScreen
          spotId={manualBookingData.spotId}
          spotName={manualBookingData.spotName}
          floor={manualBookingData.floor}
          location={manualBookingData.location}
          onBack={() => setCurrentScreen("booking")}
          onConfirm={(duration, price) => {
            setManualBookingData({
              ...manualBookingData,
              duration,
              price,
            });
            setCurrentScreen("payment");
          }}
        />
      )}
      
      {currentScreen === "payment" && manualBookingData && manualBookingData.duration && manualBookingData.price && (
        <PaymentScreen
          spotId={manualBookingData.spotId}
          spotName={manualBookingData.spotName}
          floor={manualBookingData.floor}
          location={manualBookingData.location}
          duration={manualBookingData.duration}
          price={manualBookingData.price}
          onBack={() => setCurrentScreen("duration")}
          onPaymentComplete={(startTime, endTime) => {
            setManualBookingData({
              ...manualBookingData,
              startTime,
              endTime,
            });
            setCurrentScreen("receipt");
          }}
        />
      )}
      
      {currentScreen === "receipt" && manualBookingData && manualBookingData.duration && manualBookingData.price && manualBookingData.startTime && manualBookingData.endTime && (
        <ReceiptScreen
          spotId={manualBookingData.spotId}
          spotName={manualBookingData.spotName}
          floor={manualBookingData.floor}
          location={manualBookingData.location}
          duration={manualBookingData.duration}
          price={manualBookingData.price}
          startTime={manualBookingData.startTime}
          endTime={manualBookingData.endTime}
          onNavigate={() => setCurrentScreen("main")}
          onGoHome={() => {
            // إضافة الحجز إلى قائمة الحجوزات
            const newBooking: Booking = {
              id: `B${Date.now()}`,
              spotId: manualBookingData.spotId,
              spotName: manualBookingData.spotName,
              floor: manualBookingData.floor,
              location: manualBookingData.location,
              duration: manualBookingData.duration!,
              price: manualBookingData.price!,
              isAutoSelect: false,
              startTime: manualBookingData.startTime!,
              endTime: manualBookingData.endTime!,
              status: "active",
              date: "اليوم"
            };
            
            setBookings([newBooking, ...bookings]);
            setManualBookingData(null);
            setCurrentScreen("main");
          }}
        />
      )}
      
      {currentScreen === "confirmation" && currentBooking && (
        <ConfirmationScreen
          onBack={() => setCurrentScreen("booking")}
          onPaymentComplete={handlePaymentComplete}
          booking={currentBooking}
        />
      )}
      
      {currentScreen === "quickSuccess" && quickBookingSpot && (
        <QuickBookingSuccessScreen
          spotId={quickBookingSpot.id}
          spotName={quickBookingSpot.name}
          floor={quickBookingSpot.floor}
          location={quickBookingSpot.location}
          onNavigate={() => setCurrentScreen("main")}
          onPayment={() => setCurrentScreen("quickPayment")}
        />
      )}
      
      {currentScreen === "quickPayment" && quickBookingSpot && (
        <QuickPaymentScreen
          spotId={quickBookingSpot.id}
          spotName={quickBookingSpot.name}
          floor={quickBookingSpot.floor}
          location={quickBookingSpot.location}
          onBack={() => setCurrentScreen("quickSuccess")}
          onPaymentComplete={(duration, price, startTime, endTime) => {
            // إضافة الحجز إلى قائمة الحجوزات بعد الدفع
            const newBooking: Booking = {
              id: `B${Date.now()}`,
              spotId: quickBookingSpot.id,
              spotName: quickBookingSpot.name,
              floor: quickBookingSpot.floor,
              location: quickBookingSpot.location,
              duration: duration,
              price: price,
              isAutoSelect: false,
              startTime: startTime,
              endTime: endTime,
              status: "active",
              date: "اليوم"
            };
            
            setBookings([newBooking, ...bookings]);
            setQuickBookingSpot(null);
            setCurrentScreen("main");
          }}
        />
      )}
      
      {currentScreen === "myBookings" && (
        <MyBookingsScreen 
          onBack={() => setCurrentScreen("main")} 
          bookings={bookings}
          onCancelBooking={(bookingId) => {
            setBookings(bookings.map(b => 
              b.id === bookingId ? { ...b, status: "cancelled" as const } : b
            ));
          }}
        />
      )}
      
      {currentScreen === "account" && user && (
        <AccountScreen
          onBack={() => setCurrentScreen("main")}
          userName={user.name}
          onNavigateTo={(screen) => setCurrentScreen(screen as Screen)}
          onOpenChat={() => setShowChat(true)}
        />
      )}
      
      {currentScreen === "cars" && (
        <MyCarsScreen onBack={() => setCurrentScreen("account")} />
      )}
      
      {currentScreen === "address" && (
        <MyAddressesScreen onBack={() => setCurrentScreen("account")} />
      )}
      
      {currentScreen === "violations" && (
        <ViolationsScreen onBack={() => setCurrentScreen("account")} />
      )}
      
      {currentScreen === "support" && (
        <SupportScreen 
          onBack={() => setCurrentScreen("account")} 
          onOpenChat={() => setShowChat(true)}
        />
      )}
      
      {currentScreen === "language" && (
        <LanguageScreen onBack={() => setCurrentScreen("account")} />
      )}
      
      {currentScreen === "admin" && <AdminDashboard />}
      
      {showChat && <ChatBot onClose={() => setShowChat(false)} />}

      {/* Admin Access Button (Demo Only) */}
      {currentScreen === "main" && (
        <button
          onClick={showAdminDashboard}
          className="fixed top-4 left-4 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl text-sm shadow-lg transition-all z-10"
        >
          لوحة الأدمن
        </button>
      )}
    </div>
  );
}