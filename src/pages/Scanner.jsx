import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, Camera, Image as ImageIcon, X } from "lucide-react";

const Scanner = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearSelection = () => {
    setSelectedImage(null);
    setPreviewUrl("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleAnalyze = () => {
    if (selectedImage && previewUrl) {
      // Pass the image URL via state to the results page
      navigate("/results", { state: { imageBlob: previewUrl } });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Scan Grain</h1>
        <p className="text-gray-600">Upload an image of a grain kernel for instant AI classification</p>
      </div>

      <div className="glass rounded-3xl p-8 shadow-sm border border-gray-100">
        {!previewUrl ? (
          <div
            className={`border-3 border-dashed rounded-2xl p-12 text-center transition-all ${
              dragActive ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-green-400 hover:bg-gray-50"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleChange}
            />
            
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
              <UploadCloud className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Drag & Drop Image</h3>
            <p className="text-gray-500 mb-6">or click to browse from your device</p>
            
            <div className="flex items-center justify-center gap-4">
              <span className="flex items-center gap-2 text-sm text-gray-600 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm pointer-events-none">
                <ImageIcon className="w-4 h-4" /> JPEG, PNG
              </span>
              <span className="flex items-center gap-2 text-sm text-gray-600 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm pointer-events-none">
                <Camera className="w-4 h-4" /> Camera
              </span>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in duration-300">
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 mb-8 aspect-video md:aspect-[21/9] flex items-center justify-center">
              <img 
                src={previewUrl} 
                alt="Selected grain" 
                className="max-w-full max-h-full object-contain"
              />
              <button 
                onClick={(e) => { e.stopPropagation(); clearSelection(); }}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-800 p-2 rounded-full shadow-sm hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex justify-end gap-4">
              <button 
                onClick={clearSelection}
                className="px-6 py-3 rounded-xl font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleAnalyze}
                className="px-8 py-3 rounded-xl font-medium text-white bg-green-600 hover:bg-green-700 shadow-sm transition-colors flex items-center gap-2"
              >
                Analyze Grain <ScanLine className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scanner;
