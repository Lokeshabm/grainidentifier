import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { Users, Activity, ScanLine, Database, AlertCircle, RefreshCw } from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    scans: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      // Fetch Total Users
      const usersSnap = await getDocs(collection(db, "users"));
      // Fetch Total Scans
      const historySnap = await getDocs(collection(db, "history"));
      
      setStats({
        users: usersSnap.size,
        scans: historySnap.size,
      });
    } catch (err) {
      console.error("Error fetching admin stats", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gray-900 text-white pb-24 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-gray-400 mt-1">System Overview & Analytics</p>
            </div>
            <button 
              onClick={fetchStats}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors border border-gray-700"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
        </div>
      </div>

      <main className="-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stat Card 1 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Users className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-medium">Total Users</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">{loading ? "..." : stats.users}</div>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ScanLine className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-green-100 p-3 rounded-lg text-green-600">
                <ScanLine className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-medium">Total Scans</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">{loading ? "..." : stats.scans}</div>
          </div>

          {/* Stat Card 3 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Activity className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-medium">AI Model Status</h3>
            </div>
            <div className="text-xl font-bold text-green-600 flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div> Online
            </div>
          </div>

          {/* Stat Card 4 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Database className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-medium">Database Load</h3>
            </div>
            <div className="text-xl font-bold text-gray-900">Normal</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" /> User Reports
            </h2>
            <div className="text-center py-12 text-gray-500">
              No active reports or flags.
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-gray-600" /> Dataset Management
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div>
                  <h4 className="font-medium text-gray-900">Current AI Model Version</h4>
                  <p className="text-sm text-gray-500">v1.2 (TensorFlow.js)</p>
                </div>
                <button className="text-sm bg-white border border-gray-200 px-3 py-1 rounded hover:bg-gray-50">Update</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
