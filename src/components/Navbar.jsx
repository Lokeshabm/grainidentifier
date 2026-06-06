import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";
import { Wheat, LogOut, History, ScanLine, Home } from "lucide-react";

const Navbar = () => {
  const { currentUser, isAdmin, logoutAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      if (isAdmin) {
        logoutAdmin();
      }
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to={currentUser ? "/home" : "/login"} className="flex items-center gap-2">
              <Wheat className="h-8 w-8 text-green-700" />
              <span className="font-bold text-xl text-green-900 hidden sm:block">Grain Identifier</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link to="/admin-dashboard" className="text-green-700 hover:text-green-900 font-medium">
                Admin Panel
              </Link>
            )}

            {currentUser && (
              <>
                <Link to="/home" className="text-gray-600 hover:text-green-700 flex flex-col items-center p-2">
                  <Home className="h-5 w-5" />
                  <span className="text-xs hidden md:block">Home</span>
                </Link>
                <Link to="/scanner" className="text-gray-600 hover:text-green-700 flex flex-col items-center p-2">
                  <ScanLine className="h-5 w-5" />
                  <span className="text-xs hidden md:block">Scanner</span>
                </Link>
                <Link to="/history" className="text-gray-600 hover:text-green-700 flex flex-col items-center p-2">
                  <History className="h-5 w-5" />
                  <span className="text-xs hidden md:block">History</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="ml-4 flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full hover:bg-green-100 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:block">Logout</span>
                </button>
              </>
            )}
            
            {!currentUser && !isAdmin && (
              <div className="flex gap-2">
                <Link to="/login" className="text-green-700 hover:bg-green-50 px-4 py-2 rounded-full transition-colors font-medium">
                  Login
                </Link>
                <Link to="/register" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full transition-colors shadow-sm font-medium">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
