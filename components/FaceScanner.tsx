import React, { useState, useRef, useEffect, useCallback } from 'react';

interface FaceScannerProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const FaceScanner: React.FC<FaceScannerProps> = ({ onSuccess, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [livenessStep, setLivenessStep] = useState<'prompt' | 'detecting' | 'success'>('prompt');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Camera error:", err);
      let message = "An unknown camera error occurred.";
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          message = "Camera access denied. Please enable camera permissions in your browser settings.";
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          message = "No camera found. Please ensure a camera is connected and enabled.";
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
          message = "Your camera might be in use by another application.";
      }
      setError(message);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);
  
  useEffect(() => {
    startCamera();
    
    // Liveness simulation
    const detectionTimer = setTimeout(() => {
        setLivenessStep('detecting');
    }, 1500);

    const successTimer = setTimeout(() => {
        setLivenessStep('success');
    }, 3500);

    return () => {
        clearTimeout(detectionTimer);
        clearTimeout(successTimer);
        stopCamera();
    };
  }, [startCamera, stopCamera]);


  const handleCapture = () => {
    if (livenessStep !== 'success' || !videoRef.current || !canvasRef.current) return;

    setIsLoading(true);
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (context) {
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageDataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageDataUrl);
    }
    
    stopCamera();

    // Simulate API call for face verification
    setTimeout(() => {
      onSuccess();
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-2">Scan Your Face</h2>
      <p className="text-dark-text-secondary mb-1 text-center">Position your face within the oval.</p>
      <div className="h-6 mb-5 text-center transition-opacity duration-300">
          {livenessStep === 'prompt' && <p className="text-brand-blue-light animate-pulse">Blink to verify liveness</p>}
          {livenessStep === 'detecting' && <p className="text-dark-text-secondary">Detecting...</p>}
          {livenessStep === 'success' && !isLoading && <p className="text-brand-green font-semibold">Liveness check complete!</p>}
      </div>

      {error ? (
        <div className="w-full aspect-square bg-gray-900 rounded-2xl flex items-center justify-center p-4">
            <p className="text-brand-red text-center">{error}</p>
        </div>
      ) : (
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 border-4 border-gray-700">
            {capturedImage ? (
              <img src={capturedImage} alt="Captured face" className="w-full h-full object-cover" />
            ) : (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]"></video>
            )}
            <canvas ref={canvasRef} className="hidden"></canvas>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-3/4 h-5/6 border-4 rounded-[50%] transition-colors duration-500 ${livenessStep === 'success' ? 'border-brand-green' : 'border-brand-blue animate-pulse'}`}></div>
            </div>
            {isLoading && (
              <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-white">
                <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
                <p className="mt-4 font-semibold">Verifying...</p>
              </div>
            )}
        </div>
      )}
      
      <div className="w-full space-y-3">
        <button
          onClick={handleCapture}
          disabled={isLoading || !!error || livenessStep !== 'success'}
          className="w-full px-6 py-3 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Capture & Verify'}
        </button>
        <button
          onClick={onCancel}
          disabled={isLoading}
          className="w-full px-6 py-3 bg-gray-600 text-white font-bold rounded-xl hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 transition-all duration-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default FaceScanner;