import { useState, useEffect } from "react";
import { collection, query, where, getDocs, deleteDoc, doc, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import { Search, Trash2, Calendar, Wheat, Filter, AlertCircle } from "lucide-react";

const History = () => {
  const { currentUser } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    const fetchHistory = async () => {
      if (!currentUser) return;
      try {
        const q = query(
          collection(db, "history"),
          where("userId", "==", currentUser.uid),
          orderBy("timestamp", "desc")
        );
        const querySnapshot = await getDocs(q);
        const records = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setHistory(records);
      } catch (err) {
        // Fallback if index doesn't exist yet for ordering
        console.warn("Firestore index might be missing, falling back to unordered fetch", err);
        try {
          const q2 = query(collection(db, "history"), where("userId", "==", currentUser.uid));
          const snap2 = await getDocs(q2);
          const records2 = snap2.docs.map(d => ({id: d.id, ...d.data()}));
          // Sort locally
          records2.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
          setHistory(records2);
        } catch (e2) {
          console.error("Failed to fetch history:", e2);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [currentUser]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this scan record?")) {
      try {
        await deleteDoc(doc(db, "history", id));
        setHistory(prev => prev.filter(item => item.id !== id));
      } catch (err) {
        console.error("Error deleting document:", err);
        alert("Failed to delete record.");
      }
    }
  };

  // Get unique grain types for filter dropdown
  const uniqueTypes = ["All", ...new Set(history.map(item => item.grainName))];

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.grainName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "All" || item.grainName === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scan History</h1>
          <p className="text-gray-600">View and manage your previous grain classifications</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search grains..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-green-500 focus:border-green-500 bg-white shadow-sm w-full sm:w-64"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-gray-400" />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-200 rounded-xl focus:ring-green-500 focus:border-green-500 bg-white shadow-sm appearance-none cursor-pointer w-full sm:w-auto"
            >
              {uniqueTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass p-6 rounded-2xl animate-pulse h-48 border border-gray-100"></div>
          ))}
        </div>
      ) : history.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No History Found</h3>
          <p className="text-gray-500">You haven't scanned any grains yet. Head to the scanner to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHistory.map((record) => (
            <div key={record.id} className="glass bg-white/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Wheat className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{record.grainName}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-3 h-3" />
                      {record.timestamp ? new Date(record.timestamp.seconds * 1000).toLocaleDateString() : 'Recent'}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(record.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Delete record"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-end mb-1 text-sm">
                  <span className="text-gray-600">Confidence</span>
                  <span className="font-semibold text-green-700">{(record.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-green-500 h-1.5 rounded-full"
                    style={{ width: `${record.confidence * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredHistory.length === 0 && history.length > 0 && (
             <div className="col-span-full py-12 text-center text-gray-500">
               No grains match your current search filters.
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default History;
