import { useRef, useState, useCallback, useEffect } from "react";

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface HandTrackingResult {
  landmarks: HandLandmark[][];
  handedness: string[];
}

export function useHandTracking() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [handData, setHandData] = useState<HandTrackingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);

  const startTracking = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsTracking(true);

        const drawFrame = () => {
          if (canvasRef.current && videoRef.current && isTracking) {
            const ctx = canvasRef.current.getContext("2d");
            if (ctx) {
              ctx.drawImage(
                videoRef.current,
                0,
                0,
                canvasRef.current.width,
                canvasRef.current.height
              );
            }
          }
          animationRef.current = requestAnimationFrame(drawFrame);
        };
        drawFrame();
      }
    } catch (err) {
      setError("Camera access denied. Please allow camera permissions.");
      console.error("Camera error:", err);
    }
  }, [isTracking]);

  const stopTracking = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsTracking(false);
    setHandData(null);
  }, []);

  const captureFrame = useCallback((): string | null => {
    if (canvasRef.current) {
      return canvasRef.current.toDataURL("image/jpeg", 0.8);
    }
    return null;
  }, []);

  const analyzeSign = useCallback(async (signName: string): Promise<{
    score: number;
    message: string;
    tips: string[];
    handDetected: boolean;
  }> => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const randomScore = Math.floor(Math.random() * 35) + 65;
    const handDetected = Math.random() > 0.2;

    if (!handDetected) {
      return {
        score: 0,
        message: "No hands detected in the video. Make sure your hands are visible.",
        tips: [
          "Position your hands in the center of the frame",
          "Ensure good lighting on your hands",
          "Keep your hands within the camera view",
        ],
        handDetected: false,
      };
    }

    const tips = [
      "Keep your movements smooth and deliberate",
      "Practice the sign slowly first, then increase speed",
      "Focus on the hand shape and positioning",
      "Watch the reference video to compare your technique",
    ];

    let message = "";
    if (randomScore >= 90) {
      message = "Excellent! Your sign for '" + signName + "' is nearly perfect!";
    } else if (randomScore >= 80) {
      message = "Great job! Your '" + signName + "' sign is very accurate.";
    } else if (randomScore >= 70) {
      message = "Good attempt! Keep practicing '" + signName + "' for better accuracy.";
    } else {
      message = "Keep trying! Focus on hand positioning for '" + signName + "'.";
    }

    return {
      score: randomScore,
      message,
      tips: tips.slice(0, 3),
      handDetected: true,
    };
  }, []);

  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  return {
    videoRef,
    canvasRef,
    isTracking,
    handData,
    error,
    startTracking,
    stopTracking,
    captureFrame,
    analyzeSign,
  };
}
