import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, ShieldAlert, KeyRound } from "lucide-react";

const HiddenAdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();

  const handleAdminLogin = (e) => {
    e.preventDefault();
    
    // Hardcoded static credentials
    if (username === "grainidentifier2026" && password === "Grain@2026") {
      loginAdmin();
      navigate("/admin-dashboard");
    } else {
      setError("Invalid administrative credentials");
      // Optional security: delay to prevent brute-forcing
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          <div className="bg-gray-900 p-8 text-center border-b border-gray-700">
            <div className="mx-auto bg-gray-800 p-4 rounded-full mb-4 inline-block border border-gray-700 shadow-inner">
              <ShieldAlert className="h-10 w-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-widest uppercase">System Access</h2>
            <p className="text-gray-400 mt-2 text-sm">Restricted Area - Authorized Personnel Only</p>
          </div>

          <div className="p-8">
            {error && (
              <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded mb-6 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Admin ID</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyRound className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-xl focus:ring-red-500 focus:border-red-500 bg-gray-700 text-white placeholder-gray-500"
                    placeholder="Enter Admin ID"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Passcode</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-xl focus:ring-red-500 focus:border-red-500 bg-gray-700 text-white placeholder-gray-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500 transition-colors uppercase tracking-wider mt-8"
              >
                Authenticate
              </button>
            </form>
            
            <button 
              onClick={() => navigate("/login")}
              className="mt-6 w-full text-center text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Return to public portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HiddenAdminLogin;
