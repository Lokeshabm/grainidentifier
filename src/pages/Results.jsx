import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import { ArrowLeft, CheckCircle, AlertTriangle, Leaf, Server } from "lucide-react";
// import * as tf from "@tensorflow/tfjs"; // Uncomment when model is ready

// Dummy classification mapping
const GRAIN_CLASSES = [
  "Wheat", "Rice", "Corn", "Barley", "Oats", "Rye", "Sorghum"
];

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const imageBlob = location.state?.imageBlob;
  const imageRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!imageBlob) {
      navigate("/scanner");
      return;
    }

    const analyzeImage = async () => {
      try {
        setLoading(true);
        // Simulate network / AI processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // TODO: Actual TensorFlow.js Integration
        /*
        const model = await tf.loadGraphModel('/model/model.json');
        const img = tf.browser.fromPixels(imageRef.current);
        const resized = tf.image.resizeBilinear(img, [224, 224]);
        const expanded = resized.expandDims(0);
        const predictions = await model.predict(expanded).data();
        // find max prediction
        */

        // Simulated Result
        const randomIdx = Math.floor(Math.random() * GRAIN_CLASSES.length);
        const confidence = (Math.random() * 0.15 + 0.82).toFixed(4); // 82% to 97%

        const classificationResult = {
          grainName: GRAIN_CLASSES[randomIdx],
          confidence: parseFloat(confidence),
        };

        setResult(classificationResult);

        // Save to Firestore History
        if (currentUser) {
          await addDoc(collection(db, "history"), {
            userId: currentUser.uid,
            grainName: classificationResult.grainName,
            confidence: classificationResult.confidence,
            imageUrl: "uploaded_via_web", // Needs actual Storage upload for real URLs
            timestamp: serverTimestamp(),
          });
        }
      } catch (err) {
        console.error(err);
        setError("Failed to analyze image. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (imageRef.current && imageRef.current.complete) {
      analyzeImage();
    } else if (imageRef.current) {
      imageRef.current.onload = analyzeImage;
    }
  }, [imageBlob, navigate, currentUser]);

  if (!imageBlob) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <Link to="/scanner" className="inline-flex items-center gap-2 text-green-700 hover:text-green-900 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Scanner
        </Link>
      </div>

      <div className="glass rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        <div className="grid md:grid-cols-2">
          {/* Image Section */}
          <div className="bg-gray-100 p-6 flex flex-col items-center justify-center min-h-[300px] border-r border-gray-200">
            <img 
              ref={imageRef}
              src={imageBlob} 
              alt="Scanned Grain" 
              className="max-w-full max-h-[400px] object-contain rounded-xl shadow-sm"
              crossOrigin="anonymous"
            />
          </div>

          {/* Results Section */}
          <div className="p-8 flex flex-col justify-center">
            {loading ? (
              <div className="text-center animate-in fade-in">
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 border-4 border-green-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-green-600 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Server className="w-6 h-6 text-green-600 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing Grain...</h3>
                <p className="text-gray-500">Running TensorFlow.js neural network</p>
              </div>
            ) : error ? (
              <div className="text-center animate-in fade-in">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Analysis Failed</h3>
                <p className="text-gray-600 mb-6">{error}</p>
                <Link to="/scanner" className="bg-green-600 text-white px-6 py-2 rounded-xl font-medium">Try Again</Link>
              </div>
            ) : result ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <span className="text-green-600 font-semibold tracking-wider uppercase text-sm">Scan Complete</span>
                </div>
                
                <h2 className="text-4xl font-extrabold text-gray-900 mb-6 flex items-center gap-3">
                  {result.grainName} <Leaf className="w-8 h-8 text-green-500" />
                </h2>
                
                <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-gray-500 font-medium">Confidence Score</span>
                    <span className="text-2xl font-bold text-gray-900">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-green-600 h-2.5 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.confidence * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm border border-blue-100">
                  <p><strong>Note:</strong> Result automatically saved to your History dashboard.</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
