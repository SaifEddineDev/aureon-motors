import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TestDriveModal } from './components/TestDriveModal';
import { LogoIntroLoader } from './components/brand/LogoIntroLoader';
import { CustomCursor } from './components/ui/CustomCursor';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function AppContent() {
  const { route } = useRouter();

  const renderCurrentPage = () => {
    switch (route.path) {
      case '/':
        return <HomePage />;
      case '/collection':
        return <CollectionPage />;
      case '/vehicles/:slug':
        return <VehicleDetailPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/admin':
        return <AdminPage />;
      default:
        // Check if path is e.g. /vehicles/...
        if (route.path.startsWith('/vehicles/')) {
          return <VehicleDetailPage />;
        }
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F3EF] flex flex-col justify-between selection:bg-[#B49A75]/30 selection:text-white">
      <LogoIntroLoader />
      <CustomCursor />
      <Navbar />
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      <Footer />
      <TestDriveModal />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
