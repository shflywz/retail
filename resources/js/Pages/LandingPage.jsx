import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function LandingPage() {
  return (
    <AuthenticatedLayout>
      <Head title="RetailApp" />

      <div className="relative h-[100%] w-screen flex items-center justify-center bg-gradient-to-tr from-blue-50 via-white to-purple-50 overflow-hidden">

        {/* Floating logo background glow */}
        <div className="absolute w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-3xl animate-pulse-slow -top-20 -left-32"></div>
        <div className="absolute w-[300px] h-[300px] bg-blue-300/20 rounded-full blur-2xl animate-pulse-slow -bottom-24 -right-16"></div>

        {/* Main content */}
        <div className="relative flex flex-col items-center space-y-6 sm:space-y-8">
          
          {/* Logo with smooth scale animation */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 relative animate-scale-in">
            <img 
              src="/images/company-logo.png"
              alt="Company Logo"
              className="w-full h-full object-cover rounded-3xl shadow-2xl ring-1 ring-white/30"
            />
          </div>

          {/* Company Name */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-wide animate-fade-in">
            RetailApp Corp
          </h1>

          {/* Tagline */}
          <p className="text-gray-600 sm:text-lg italic text-center max-w-md animate-fade-in-delay">
            1234 Market Street, City, Country — Transforming retail experiences
          </p>

        </div>

        {/* Extra floating subtle particles */}
        <div className="absolute top-10 left-1/4 w-3 h-3 bg-white/20 rounded-full animate-floating-slow"></div>
        <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-white/20 rounded-full animate-floating-slow delay-500"></div>
        <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-white/30 rounded-full animate-floating-slow delay-1000"></div>

      </div>

      <style jsx>{`
        @keyframes scaleIn {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scaleIn 1s ease-out forwards;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-fade-in-delay { animation: fadeIn 1.2s ease-out forwards; }

        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        .animate-pulse-slow { animation: pulseSlow 6s ease-in-out infinite; }

        @keyframes floatingSlow {
          0% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        .animate-floating-slow { animation: floatingSlow 8s ease-in-out infinite; }
      `}</style>
    </AuthenticatedLayout>
  );
}
