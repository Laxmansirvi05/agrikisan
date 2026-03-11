import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { diagnoseCrop } from '../services/gemini';
import { db, auth } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';

export const CropScanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOpen(true);
      }
    } catch (err) {
      setError("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      setIsCameraOpen(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDiagnose = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const diagnosis = await diagnoseCrop(image);
      setResult(diagnosis);
      
      if (auth.currentUser) {
        await addDoc(collection(db, 'diagnoses'), {
          userId: auth.currentUser.uid,
          imageUrl: image, // In a real app, upload to storage first
          diagnosis,
          timestamp: new Date().toISOString()
        });
      }
    } catch (err) {
      setError("Failed to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-emerald-800">Crop Health Scanner</h2>
        <p className="text-emerald-600">Scan your crop to identify pests and diseases instantly.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
        {!image && !isCameraOpen && (
          <div className="p-12 flex flex-col items-center space-y-4">
            <div className="flex space-x-4">
              <button
                onClick={startCamera}
                className="flex items-center space-x-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors"
              >
                <Camera size={20} />
                <span>Use Camera</span>
              </button>
              <label className="flex items-center space-x-2 bg-white text-emerald-600 border-2 border-emerald-600 px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors cursor-pointer">
                <Upload size={20} />
                <span>Upload Image</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>
        )}

        {isCameraOpen && (
          <div className="relative">
            <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4">
              <button
                onClick={captureImage}
                className="bg-white text-emerald-600 p-4 rounded-full shadow-lg hover:bg-emerald-50"
              >
                <Camera size={32} />
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-500 text-white px-6 py-2 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {image && !loading && !result && (
          <div className="p-4 space-y-4">
            <img src={image} alt="Selected crop" className="w-full rounded-xl" />
            <div className="flex space-x-4">
              <button
                onClick={handleDiagnose}
                className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700"
              >
                Analyze Crop
              </button>
              <button
                onClick={() => setImage(null)}
                className="px-6 py-3 border-2 border-emerald-100 text-emerald-600 rounded-xl hover:bg-emerald-50"
              >
                Retake
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="p-12 flex flex-col items-center space-y-4">
            <Loader2 className="animate-spin text-emerald-600" size={48} />
            <p className="text-emerald-800 font-medium">Analyzing crop health...</p>
          </div>
        )}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-emerald-50 space-y-4"
            >
              <div className="flex items-center space-x-2 text-emerald-800 font-bold">
                <CheckCircle2 className="text-emerald-600" />
                <h3>Diagnosis Result</h3>
              </div>
              <div className="prose prose-emerald max-w-none">
                <div className="whitespace-pre-wrap text-emerald-900">{result}</div>
              </div>
              <button
                onClick={() => {
                  setResult(null);
                  setImage(null);
                }}
                className="w-full bg-emerald-600 text-white py-2 rounded-lg mt-4"
              >
                Scan Another
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="p-4 bg-red-50 border-t border-red-100 flex items-center space-x-2 text-red-600">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
