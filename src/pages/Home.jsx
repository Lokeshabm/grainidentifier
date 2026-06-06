import { Link } from "react-router-dom";
import { ScanLine, History, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 mb-4 tracking-tight">
          AI-Powered Grain <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400">Classification</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Instantly identify grain types with high accuracy using advanced machine learning running directly in your browser.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="glass rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-green-100 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <ScanLine className="w-32 h-32 text-green-800" />
          </div>
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-green-700">
            <ScanLine className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Scan Grain</h2>
          <p className="text-gray-600 mb-8 relative z-10">
            Upload an image or use your camera to scan a grain. Our AI will identify the type and provide a confidence score instantly.
          </p>
          <Link
            to="/scanner"
            className="inline-flex items-center gap-2 text-white bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-medium transition-colors relative z-10"
          >
            Start Scanner <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="glass rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-green-100 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <History className="w-32 h-32 text-green-800" />
          </div>
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-green-700">
            <History className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Scan History</h2>
          <p className="text-gray-600 mb-8 relative z-10">
            Review your past scans, compare results, and manage your personalized grain identification history seamlessly.
          </p>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 text-green-700 bg-green-50 hover:bg-green-100 px-6 py-3 rounded-full font-medium transition-colors relative z-10"
          >
            View History <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
