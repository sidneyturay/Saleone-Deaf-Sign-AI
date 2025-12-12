import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, Play, Square, RotateCcw, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";

export default function AIRecognition() {
  const [mode, setMode] = useState<"webcam" | "upload">("webcam");
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    sign: string;
    accuracy: number;
    feedback: string[];
  } | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  const handleStartRecording = async () => {
    await startCamera();
    setIsRecording(true);
    setResult(null);
  };

  const handleStopRecording = () => {
    stopCamera();
    setIsRecording(false);
    setHasRecording(true);
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/analyze-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoData: "recorded_video",
          expectedSign: "Hello",
        }),
      });

      const data = await response.json();
      setResult({
        sign: data.sign,
        accuracy: data.accuracy,
        feedback: data.feedback,
      });
    } catch (error) {
      console.error("Analysis error:", error);
      setResult({
        sign: "Error",
        accuracy: 0,
        feedback: ["Failed to analyze sign. Please try again."],
      });
    }
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setHasRecording(false);
    setResult(null);
    setUploadedFile(null);
    stopCamera();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setResult(null);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            AI-Powered Recognition
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">AI Sign Recognition</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Use your webcam or upload a video to get instant AI feedback on your sign language accuracy.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Record or Upload</CardTitle>
                <CardDescription>
                  Choose how you want to submit your sign for analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={mode} onValueChange={(v) => setMode(v as "webcam" | "upload")}>
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="webcam" className="gap-2">
                      <Camera className="h-4 w-4" />
                      Webcam
                    </TabsTrigger>
                    <TabsTrigger value="upload" className="gap-2">
                      <Upload className="h-4 w-4" />
                      Upload
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="webcam">
                    <div className="space-y-4">
                      <div className="aspect-video bg-muted rounded-lg overflow-hidden relative">
                        {isRecording ? (
                          <>
                            <video
                              ref={videoRef}
                              autoPlay
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge variant="destructive" className="gap-1 animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-white" />
                                Recording
                              </Badge>
                            </div>
                          </>
                        ) : hasRecording ? (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-center">
                              <CheckCircle className="h-12 w-12 text-chart-2 mx-auto mb-2" />
                              <p className="font-medium">Recording Complete</p>
                              <p className="text-sm text-muted-foreground">Ready for analysis</p>
                            </div>
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-center">
                              <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                              <p className="text-muted-foreground">Camera preview will appear here</p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {!isRecording && !hasRecording && (
                          <Button onClick={handleStartRecording} className="flex-1 gap-2">
                            <Play className="h-4 w-4" />
                            Start Recording
                          </Button>
                        )}
                        {isRecording && (
                          <Button onClick={handleStopRecording} variant="destructive" className="flex-1 gap-2">
                            <Square className="h-4 w-4" />
                            Stop Recording
                          </Button>
                        )}
                        {hasRecording && !isAnalyzing && (
                          <>
                            <Button onClick={handleAnalyze} className="flex-1 gap-2">
                              <Sparkles className="h-4 w-4" />
                              Analyze Sign
                            </Button>
                            <Button onClick={handleReset} variant="outline" className="gap-2">
                              <RotateCcw className="h-4 w-4" />
                              Reset
                            </Button>
                          </>
                        )}
                        {isAnalyzing && (
                          <Button disabled className="flex-1 gap-2">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            Analyzing...
                          </Button>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="upload">
                    <div className="space-y-4">
                      <div
                        className="aspect-video bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {uploadedFile ? (
                          <div className="text-center">
                            <CheckCircle className="h-12 w-12 text-chart-2 mx-auto mb-2" />
                            <p className="font-medium">{uploadedFile.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                            <p className="font-medium">Click to upload video</p>
                            <p className="text-sm text-muted-foreground">MP4, WebM, or MOV up to 50MB</p>
                          </div>
                        )}
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />

                      {uploadedFile && !isAnalyzing && (
                        <div className="flex gap-2">
                          <Button onClick={handleAnalyze} className="flex-1 gap-2">
                            <Sparkles className="h-4 w-4" />
                            Analyze Sign
                          </Button>
                          <Button onClick={handleReset} variant="outline" className="gap-2">
                            <RotateCcw className="h-4 w-4" />
                            Reset
                          </Button>
                        </div>
                      )}
                      {isAnalyzing && (
                        <Button disabled className="w-full gap-2">
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Analyzing...
                        </Button>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-serif">Analysis Results</CardTitle>
                <CardDescription>
                  AI feedback on your sign language performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                {result ? (
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Detected Sign</p>
                      <p className="font-serif text-4xl font-bold text-primary">{result.sign}</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Accuracy Score</span>
                        <span className="text-sm font-bold">{result.accuracy}%</span>
                      </div>
                      <Progress value={result.accuracy} className="h-3" />
                      <p className="text-xs text-muted-foreground mt-1">
                        {result.accuracy >= 80 ? "Great job!" : result.accuracy >= 60 ? "Good progress!" : "Keep practicing!"}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Feedback</h4>
                      <ul className="space-y-2">
                        {result.feedback.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            {index < 2 ? (
                              <CheckCircle className="h-4 w-4 text-chart-2 mt-0.5 shrink-0" />
                            ) : (
                              <AlertCircle className="h-4 w-4 text-chart-3 mt-0.5 shrink-0" />
                            )}
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full" onClick={handleReset}>
                      Try Another Sign
                    </Button>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-center">
                    <div>
                      <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Record or upload a video to see your analysis results here
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Tips for Better Recognition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Good Lighting", desc: "Ensure your face and hands are well-lit" },
                  { title: "Plain Background", desc: "Use a simple, uncluttered background" },
                  { title: "Camera Position", desc: "Position camera at chest height" },
                  { title: "Clear Movements", desc: "Make deliberate, clear hand movements" },
                ].map((tip, index) => (
                  <div key={index} className="text-center p-4 bg-muted rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                      {index + 1}
                    </div>
                    <h4 className="font-medium mb-1">{tip.title}</h4>
                    <p className="text-xs text-muted-foreground">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
