import { useState } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Play,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Hand,
  Trophy,
  BookOpen,
  Target,
} from "lucide-react";
import type { Lesson, Sign, Category, UserProgress } from "@shared/schema";

export default function LessonDetail() {
  const [, params] = useRoute("/learn/:id");
  const [, setLocation] = useLocation();
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [currentSignIndex, setCurrentSignIndex] = useState(0);
  const lessonId = params?.id;

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: ["/api/lessons", lessonId],
    enabled: !!lessonId,
  });

  const { data: signs = [] } = useQuery<Sign[]>({
    queryKey: ["/api/signs"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress", user?.id],
    enabled: !!user?.id,
  });

  const lessonSigns = signs.filter((s) => 
    lesson?.signIds?.includes(s.id) || s.categoryId === lesson?.categoryId
  ).slice(0, 10);

  const currentSign = lessonSigns[currentSignIndex];
  const progress = ((currentSignIndex + 1) / Math.max(lessonSigns.length, 1)) * 100;

  const isCompleted = userProgress.some(
    (p) => p.lessonId === lessonId && p.completed
  );

  const completeLessonMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/progress", {
        userId: user?.id,
        lessonId,
        completed: true,
        completedAt: new Date().toISOString(),
        score: 100,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      if (user) {
        updateUser({
          lessonsCompleted: (user.lessonsCompleted || 0) + 1,
          totalPoints: (user.totalPoints || 0) + 50,
          signsLearned: (user.signsLearned || 0) + lessonSigns.length,
        });
      }
      toast({
        title: "Lesson Complete!",
        description: "You earned 50 points and learned new signs!",
      });
    },
  });

  const handleNext = () => {
    if (currentSignIndex < lessonSigns.length - 1) {
      setCurrentSignIndex(currentSignIndex + 1);
    } else if (!isCompleted && user) {
      completeLessonMutation.mutate();
    }
  };

  const handlePrevious = () => {
    if (currentSignIndex > 0) {
      setCurrentSignIndex(currentSignIndex - 1);
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || "General";
  };

  if (lessonLoading) {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </Layout>
    );
  }

  if (!lesson) {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="font-serif text-2xl font-bold mb-2">Lesson Not Found</h1>
          <p className="text-muted-foreground mb-6">
            This lesson doesn't exist or has been removed.
          </p>
          <Link href="/learn">
            <Button data-testid="button-back-to-lessons">Back to Lessons</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showFooter={false}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/learn">
            <Button variant="ghost" className="gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Lessons
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{getCategoryName(lesson.categoryId)}</Badge>
            <Badge variant="secondary">{lesson.difficulty}</Badge>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle className="font-serif text-2xl">{lesson.title}</CardTitle>
                <CardDescription className="mt-2">{lesson.description}</CardDescription>
              </div>
              {isCompleted && (
                <div className="flex items-center gap-2 text-chart-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">Completed</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {lesson.estimatedMinutes || 10} min
              </span>
              <span className="flex items-center gap-1">
                <Hand className="h-4 w-4" />
                {lessonSigns.length} signs
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium">
              Sign {currentSignIndex + 1} of {lessonSigns.length}
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {lessonSigns.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Hand className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-serif text-xl font-semibold mb-2">No Signs in This Lesson</h3>
              <p className="text-muted-foreground">
                This lesson is being prepared. Check back soon!
              </p>
            </CardContent>
          </Card>
        ) : currentSign ? (
          <Card data-testid="card-current-sign">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-4">{currentSign.name}</h3>
                  <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-4">
                    {currentSign.videoUrl ? (
                      <video
                        src={currentSign.videoUrl}
                        controls
                        className="w-full h-full rounded-md"
                        autoPlay
                        loop
                      />
                    ) : (
                      <div className="text-center">
                        <Hand className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Video demonstration</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-muted-foreground">
                      {currentSign.description || "Practice this sign by following the video demonstration."}
                    </p>
                  </div>

                  {currentSign.instructions && (
                    <div>
                      <h4 className="font-semibold mb-2">How to Sign</h4>
                      <p className="text-muted-foreground">{currentSign.instructions}</p>
                    </div>
                  )}

                  {currentSign.tips && (
                    <div className="p-4 bg-chart-2/10 rounded-md">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4 text-chart-2" />
                        Tips
                      </h4>
                      <p className="text-sm">{currentSign.tips}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-4">
                    <Badge variant="outline">{currentSign.difficulty}</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentSignIndex === 0}
                  className="gap-2"
                  data-testid="button-previous-sign"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>

                {currentSignIndex === lessonSigns.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    disabled={completeLessonMutation.isPending || isCompleted}
                    className="gap-2"
                    data-testid="button-complete-lesson"
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        Completed
                      </>
                    ) : completeLessonMutation.isPending ? (
                      "Completing..."
                    ) : (
                      <>
                        Complete Lesson
                        <Trophy className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    className="gap-2"
                    data-testid="button-next-sign"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : null}

        <div className="mt-8">
          <h3 className="font-serif text-lg font-semibold mb-4">Signs in This Lesson</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {lessonSigns.map((sign, index) => (
              <button
                key={sign.id}
                onClick={() => setCurrentSignIndex(index)}
                className={`p-3 rounded-md text-center transition-colors ${
                  index === currentSignIndex
                    ? "bg-primary text-primary-foreground"
                    : index < currentSignIndex
                    ? "bg-chart-2/10 text-chart-2"
                    : "bg-muted hover-elevate"
                }`}
                data-testid={`sign-nav-${sign.id}`}
              >
                <div className="text-sm font-medium truncate">{sign.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
