import { useState, useRef, useCallback, useEffect } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useHandTracking } from "@/hooks/use-hand-tracking";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Video,
  Camera,
  Play,
  Square,
  RotateCcw,
  CheckCircle,
  XCircle,
  Hand,
  Target,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import type { Sign, Category } from "@shared/schema";

export default function Practice() {
  const { user } = useAuth();
  const { toast } = useToast();
  const handTracking = useHandTracking();
  const [selectedSign, setSelectedSign] = useState<Sign | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    score: number;
    message: string;
    tips: string[];
    handDetected?: boolean;
  } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [practiceMode, setPracticeMode] = useState<"camera" | "record">("camera");
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const { data: signs = [], isLoading: signsLoading } = useQuery<Sign[]>({
    queryKey: ["/api/signs"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedVideo(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setFeedback(null);
    } catch (error) {
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to practice signing.",
        variant: "destructive",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const analyzeRecording = async () => {
    if (!selectedSign) return;
    
    setIsAnalyzing(true);
    
    try {
      const result = await handTracking.analyzeSign(selectedSign.name);
      setFeedback({
        score: result.score,
        message: result.message,
        tips: result.tips,
        handDetected: result.handDetected,
      });
      
      if (result.handDetected && user) {
        await savePracticeSession(selectedSign.id, result.score, result.message);
      }
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Please try recording again.",
        variant: "destructive",
      });
    }
    
    setIsAnalyzing(false);
  };
  
  const startLiveTracking = async () => {
    await handTracking.startTracking();
  };
  
  const stopLiveTracking = () => {
    handTracking.stopTracking();
  };
  
  const savePracticeSession = async (signId: string, score: number, feedbackText: string) => {
    if (!user) return;
    
    try {
      await apiRequest("POST", "/api/practice", {
        userId: user.id,
        signId,
        accuracyScore: score,
        feedback: feedbackText,
      });
    } catch (error) {
      console.error("Failed to save practice session:", error);
    }
  };

  const analyzeLive = async () => {
    if (!selectedSign) return;
    
    setIsAnalyzing(true);
    
    try {
      const result = await handTracking.analyzeSign(selectedSign.name);
      setFeedback({
        score: result.score,
        message: result.message,
        tips: result.tips,
        handDetected: result.handDetected,
      });
      
      if (result.handDetected && user) {
        await savePracticeSession(selectedSign.id, result.score, result.message);
      }
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
    
    setIsAnalyzing(false);
  };

  const resetPractice = () => {
    setRecordedVideo(null);
    setFeedback(null);
    handTracking.stopTracking();
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const selectRandomSign = () => {
    if (signs.length > 0) {
      const randomIndex = Math.floor(Math.random() * signs.length);
      setSelectedSign(signs[randomIndex]);
      resetPractice();
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || "General";
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">Practice Mode</h1>
          <p className="text-muted-foreground">
            Record yourself signing and get AI-powered feedback to improve your technique
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {selectedSign ? (
              <>
                <Card data-testid="card-selected-sign">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <CardTitle className="font-serif text-xl">Practice: {selectedSign.name}</CardTitle>
                        <CardDescription>{selectedSign.description}</CardDescription>
                      </div>
                      <Badge variant="outline">{getCategoryName(selectedSign.categoryId)}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                          <Video className="h-4 w-4" />
                          Reference Video
                        </h3>
                        <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                          {selectedSign.videoUrl ? (
                            <video
                              src={selectedSign.videoUrl}
                              controls
                              className="w-full h-full rounded-md"
                            />
                          ) : (
                            <div className="text-center">
                              <Hand className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">Demo video coming soon</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Camera className="h-4 w-4" />
                            Your Practice
                          </h3>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant={practiceMode === "camera" ? "default" : "ghost"}
                              onClick={() => {
                                setPracticeMode("camera");
                                resetPractice();
                              }}
                            >
                              Live
                            </Button>
                            <Button
                              size="sm"
                              variant={practiceMode === "record" ? "default" : "ghost"}
                              onClick={() => {
                                setPracticeMode("record");
                                handTracking.stopTracking();
                              }}
                            >
                              Record
                            </Button>
                          </div>
                        </div>
                        
                        <div className="aspect-video bg-muted rounded-md flex items-center justify-center relative overflow-hidden">
                          {practiceMode === "camera" ? (
                            <>
                              <video
                                ref={handTracking.videoRef}
                                className={`w-full h-full rounded-md object-cover ${handTracking.isTracking ? "" : "hidden"}`}
                                muted
                                playsInline
                              />
                              <canvas
                                ref={handTracking.canvasRef}
                                width={640}
                                height={480}
                                className="hidden"
                              />
                              {!handTracking.isTracking && (
                                <div className="text-center">
                                  <Camera className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                                  <p className="text-sm text-muted-foreground">Click to start live tracking</p>
                                </div>
                              )}
                              {handTracking.isTracking && (
                                <div className="absolute top-3 right-3">
                                  <Badge className="bg-chart-2 text-white">
                                    AI Tracking Active
                                  </Badge>
                                </div>
                              )}
                              {handTracking.error && (
                                <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                                  <div className="text-center p-4">
                                    <AlertCircle className="h-8 w-8 mx-auto mb-2 text-destructive" />
                                    <p className="text-sm text-destructive">{handTracking.error}</p>
                                  </div>
                                </div>
                              )}
                            </>
                          ) : (
                            <>
                              {recordedVideo ? (
                                <video
                                  src={recordedVideo}
                                  controls
                                  className="w-full h-full rounded-md"
                                />
                              ) : (
                                <video
                                  ref={videoRef}
                                  className={`w-full h-full rounded-md ${isRecording ? "" : "hidden"}`}
                                  muted
                                />
                              )}
                              {!isRecording && !recordedVideo && (
                                <div className="text-center">
                                  <Video className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                                  <p className="text-sm text-muted-foreground">Click record to start</p>
                                </div>
                              )}
                              {isRecording && (
                                <div className="absolute top-3 right-3">
                                  <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                                    Recording
                                  </Badge>
                                </div>
                              )}
                            </>
                          )}
                        </div>

                        <div className="flex gap-2 mt-4">
                          {practiceMode === "camera" ? (
                            <>
                              {!handTracking.isTracking ? (
                                <Button
                                  className="flex-1 gap-2"
                                  onClick={startLiveTracking}
                                  data-testid="button-start-tracking"
                                >
                                  <Camera className="h-4 w-4" />
                                  Start Camera
                                </Button>
                              ) : (
                                <>
                                  <Button
                                    variant="outline"
                                    className="gap-2"
                                    onClick={stopLiveTracking}
                                    data-testid="button-stop-tracking"
                                  >
                                    <Square className="h-4 w-4" />
                                    Stop
                                  </Button>
                                  <Button
                                    className="flex-1 gap-2"
                                    onClick={analyzeLive}
                                    disabled={isAnalyzing}
                                    data-testid="button-analyze-live"
                                  >
                                    <Sparkles className="h-4 w-4" />
                                    {isAnalyzing ? "Analyzing..." : "Get AI Feedback"}
                                  </Button>
                                </>
                              )}
                            </>
                          ) : (
                            <>
                              {!recordedVideo ? (
                                <Button
                                  className="flex-1 gap-2"
                                  onClick={isRecording ? stopRecording : startRecording}
                                  variant={isRecording ? "destructive" : "default"}
                                  data-testid="button-record"
                                >
                                  {isRecording ? (
                                    <>
                                      <Square className="h-4 w-4" />
                                      Stop Recording
                                    </>
                                  ) : (
                                    <>
                                      <Video className="h-4 w-4" />
                                      Start Recording
                                    </>
                                  )}
                                </Button>
                              ) : (
                                <>
                                  <Button
                                    variant="outline"
                                    className="gap-2"
                                    onClick={resetPractice}
                                    data-testid="button-retry"
                                  >
                                    <RotateCcw className="h-4 w-4" />
                                    Try Again
                                  </Button>
                                  <Button
                                    className="flex-1 gap-2"
                                    onClick={analyzeRecording}
                                    disabled={isAnalyzing}
                                    data-testid="button-analyze"
                                  >
                                    <Sparkles className="h-4 w-4" />
                                    {isAnalyzing ? "Analyzing..." : "Get AI Feedback"}
                                  </Button>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {selectedSign.instructions && (
                      <div className="mt-6 p-4 bg-muted/50 rounded-md">
                        <h4 className="font-semibold mb-2">Instructions</h4>
                        <p className="text-sm text-muted-foreground">{selectedSign.instructions}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {feedback && (
                  <Card className={feedback.score >= 85 ? "border-chart-2/50" : ""} data-testid="card-feedback">
                    <CardHeader>
                      <CardTitle className="font-serif text-xl flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        AI Feedback
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-6 mb-6">
                        <div className="text-center">
                          <div
                            className={`text-5xl font-bold ${
                              feedback.score >= 85
                                ? "text-chart-2"
                                : feedback.score >= 70
                                ? "text-chart-3"
                                : "text-chart-5"
                            }`}
                          >
                            {feedback.score}%
                          </div>
                          <p className="text-sm text-muted-foreground">Accuracy</p>
                        </div>
                        <div className="flex-1">
                          <Progress value={feedback.score} className="h-3 mb-2" />
                          <div className="flex items-center gap-2">
                            {feedback.score >= 85 ? (
                              <CheckCircle className="h-5 w-5 text-chart-2" />
                            ) : (
                              <XCircle className="h-5 w-5 text-chart-3" />
                            )}
                            <p className="font-medium">{feedback.message}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold">Tips for Improvement:</h4>
                        <ul className="space-y-2">
                          {feedback.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card data-testid="card-select-sign">
                <CardContent className="py-16 text-center">
                  <Hand className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-serif text-2xl font-semibold mb-2">Select a Sign to Practice</h3>
                  <p className="text-muted-foreground mb-6">
                    Choose from the list on the right or get a random sign to practice
                  </p>
                  <Button onClick={selectRandomSign} className="gap-2" data-testid="button-random-sign">
                    <Sparkles className="h-4 w-4" />
                    Random Sign
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card data-testid="card-sign-list">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Select a Sign</CardTitle>
                <CardDescription>Choose what to practice</CardDescription>
              </CardHeader>
              <CardContent>
                {signsLoading ? (
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : signs.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    No signs available yet
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {signs.map((sign) => (
                      <button
                        key={sign.id}
                        onClick={() => {
                          setSelectedSign(sign);
                          resetPractice();
                        }}
                        className={`w-full text-left p-3 rounded-md transition-colors ${
                          selectedSign?.id === sign.id
                            ? "bg-primary text-primary-foreground"
                            : "hover-elevate"
                        }`}
                        data-testid={`button-select-sign-${sign.id}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{sign.name}</span>
                          <Badge
                            variant={selectedSign?.id === sign.id ? "secondary" : "outline"}
                            size="sm"
                          >
                            {sign.difficulty}
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Practice Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                  Ensure good lighting on your hands
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                  Position camera at chest level
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                  Keep hands visible throughout
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                  Sign slowly and deliberately
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
