import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import {
  Play,
  Clock,
  BookOpen,
  CheckCircle,
  Lock,
  Trophy,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import type { Lesson, Category, UserProgress } from "@shared/schema";

export default function Learn() {
  const { user } = useAuth();
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const { data: lessons = [], isLoading: lessonsLoading } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress", user?.id],
    enabled: !!user?.id,
  });

  const filteredLessons = lessons.filter((lesson) =>
    selectedDifficulty === "all" ? true : lesson.difficulty === selectedDifficulty
  );

  const groupedLessons = categories.map((category) => ({
    ...category,
    lessons: filteredLessons.filter((l) => l.categoryId === category.id),
  })).filter((group) => group.lessons.length > 0);

  const isLessonCompleted = (lessonId: string) =>
    userProgress.some((p) => p.lessonId === lessonId && p.completed);

  const getLessonProgress = (lessonId: string) =>
    userProgress.find((p) => p.lessonId === lessonId);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-chart-2/10 text-chart-2 border-chart-2/30";
      case "intermediate":
        return "bg-chart-3/10 text-chart-3 border-chart-3/30";
      case "advanced":
        return "bg-chart-5/10 text-chart-5 border-chart-5/30";
      default:
        return "";
    }
  };

  const totalCompleted = userProgress.filter((p) => p.completed).length;
  const overallProgress = lessons.length > 0 ? (totalCompleted / lessons.length) * 100 : 0;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">Learning Center</h1>
          <p className="text-muted-foreground">
            Master sign language through structured lessons and video tutorials
          </p>
        </div>

        <Card className="mb-8" data-testid="card-learning-progress">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-primary/10">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">Your Progress</h2>
                  <p className="text-muted-foreground">
                    {totalCompleted} of {lessons.length} lessons completed
                  </p>
                </div>
              </div>
              <div className="flex-1 max-w-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
                </div>
                <Progress value={overallProgress} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all" className="mb-8">
          <TabsList>
            <TabsTrigger value="all" onClick={() => setSelectedDifficulty("all")}>
              All Levels
            </TabsTrigger>
            <TabsTrigger value="beginner" onClick={() => setSelectedDifficulty("beginner")}>
              Beginner
            </TabsTrigger>
            <TabsTrigger value="intermediate" onClick={() => setSelectedDifficulty("intermediate")}>
              Intermediate
            </TabsTrigger>
            <TabsTrigger value="advanced" onClick={() => setSelectedDifficulty("advanced")}>
              Advanced
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {lessonsLoading ? (
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <Skeleton className="h-8 w-48 mb-4" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...Array(3)].map((_, j) => (
                    <Card key={j}>
                      <CardContent className="pt-6">
                        <Skeleton className="h-32 w-full mb-4" />
                        <Skeleton className="h-5 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-1/2" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : groupedLessons.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold text-lg mb-2">No lessons found</h3>
              <p className="text-muted-foreground">
                Check back soon for new lessons!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-12">
            {groupedLessons.map((group) => (
              <section key={group.id}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">{group.name}</h2>
                    <p className="text-muted-foreground">{group.description}</p>
                  </div>
                  <Badge variant="outline">{group.lessons.length} lessons</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.lessons.map((lesson, index) => {
                    const completed = isLessonCompleted(lesson.id);
                    const progress = getLessonProgress(lesson.id);

                    return (
                      <Link key={lesson.id} href={`/learn/${lesson.id}`}>
                        <Card
                          className={`h-full hover-elevate cursor-pointer ${
                            completed ? "border-chart-2/30" : ""
                          }`}
                          data-testid={`lesson-card-${lesson.id}`}
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                                    completed
                                      ? "bg-chart-2 text-white"
                                      : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  {completed ? (
                                    <CheckCircle className="h-5 w-5" />
                                  ) : (
                                    index + 1
                                  )}
                                </div>
                                <Badge className={getDifficultyColor(lesson.difficulty || "beginner")} size="sm">
                                  {lesson.difficulty}
                                </Badge>
                              </div>
                              {completed && (
                                <Trophy className="h-5 w-5 text-chart-3" />
                              )}
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardTitle className="text-lg mb-2">{lesson.title}</CardTitle>
                            <CardDescription className="line-clamp-2 mb-4">
                              {lesson.description}
                            </CardDescription>

                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  {lesson.estimatedMinutes || 10} min
                                </span>
                              </div>
                              {progress && progress.score && progress.score > 0 && (
                                <span className="text-chart-2 font-medium">
                                  {progress.score}%
                                </span>
                              )}
                            </div>

                            <Button
                              className="w-full mt-4 gap-2"
                              variant={completed ? "outline" : "default"}
                            >
                              {completed ? (
                                <>Review Lesson</>
                              ) : (
                                <>
                                  <Play className="h-4 w-4" />
                                  Start Lesson
                                </>
                              )}
                            </Button>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
