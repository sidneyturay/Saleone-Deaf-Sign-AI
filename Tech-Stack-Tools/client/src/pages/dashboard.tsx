import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import { useQuery } from "@tanstack/react-query";
import {
  Trophy,
  Flame,
  BookOpen,
  Hand,
  Target,
  Clock,
  ArrowRight,
  Play,
  CheckCircle,
  Star,
  Award,
  TrendingUp,
} from "lucide-react";
import type { Lesson, Category, UserProgress } from "@shared/schema";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: lessons = [] } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress", user?.id],
    enabled: !!user?.id,
  });

  const completedLessons = userProgress.filter((p) => p.completed).length;
  const progressPercentage = lessons.length > 0 ? (completedLessons / lessons.length) * 100 : 0;

  const recentLessons = lessons.slice(0, 3);
  const nextLesson = lessons.find(
    (lesson) => !userProgress.some((p) => p.lessonId === lesson.id && p.completed)
  );

  const achievements = [
    { name: "First Sign", icon: Hand, earned: true },
    { name: "Week Streak", icon: Flame, earned: user?.currentStreak && user.currentStreak >= 7 },
    { name: "10 Lessons", icon: BookOpen, earned: completedLessons >= 10 },
    { name: "Quiz Master", icon: Star, earned: false },
  ];

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">
            Welcome back, {user?.displayName || user?.username || "Learner"}!
          </h1>
          <p className="text-muted-foreground">
            Continue your sign language journey. You're making great progress!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card data-testid="card-streak">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-5/10">
                  <Flame className="h-6 w-6 text-chart-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user?.currentStreak || 0}</p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-points">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-3/10">
                  <Trophy className="h-6 w-6 text-chart-3" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user?.totalPoints || 0}</p>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-lessons">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-2/10">
                  <BookOpen className="h-6 w-6 text-chart-2" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user?.lessonsCompleted || 0}</p>
                  <p className="text-sm text-muted-foreground">Lessons Done</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-signs">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-1/10">
                  <Hand className="h-6 w-6 text-chart-1" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user?.signsLearned || 0}</p>
                  <p className="text-sm text-muted-foreground">Signs Learned</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {nextLesson && (
              <Card className="border-primary/50 bg-primary/5" data-testid="card-continue-learning">
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <CardTitle className="font-serif text-xl">Continue Learning</CardTitle>
                      <CardDescription>Pick up where you left off</CardDescription>
                    </div>
                    <Badge variant="secondary">
                      {nextLesson.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{nextLesson.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{nextLesson.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {nextLesson.estimatedMinutes || 10} min
                        </span>
                      </div>
                    </div>
                    <Link href={`/learn/${nextLesson.id}`}>
                      <Button className="gap-2" data-testid="button-continue-lesson">
                        <Play className="h-4 w-4" />
                        Continue
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card data-testid="card-overall-progress">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Overall Progress</CardTitle>
                <CardDescription>Your learning journey at a glance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Course Completion</span>
                      <span className="text-sm text-muted-foreground">
                        {completedLessons} / {lessons.length} lessons
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-md bg-muted/50">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Target className="h-4 w-4" />
                        <span className="text-sm">Accuracy</span>
                      </div>
                      <p className="text-2xl font-bold">85%</p>
                    </div>
                    <div className="p-4 rounded-md bg-muted/50">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-sm">This Week</span>
                      </div>
                      <p className="text-2xl font-bold">+12 signs</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-lessons-list">
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle className="font-serif text-xl">Available Lessons</CardTitle>
                  <CardDescription>Continue building your skills</CardDescription>
                </div>
                <Link href="/learn">
                  <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-all-lessons">
                    View all
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentLessons.map((lesson) => {
                    const isCompleted = userProgress.some(
                      (p) => p.lessonId === lesson.id && p.completed
                    );
                    return (
                      <Link key={lesson.id} href={`/learn/${lesson.id}`}>
                        <div
                          className="flex items-center gap-4 p-3 rounded-md hover-elevate cursor-pointer"
                          data-testid={`lesson-item-${lesson.id}`}
                        >
                          <div className={`p-2 rounded-md ${isCompleted ? "bg-chart-2/10" : "bg-muted"}`}>
                            {isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-chart-2" />
                            ) : (
                              <Play className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{lesson.title}</p>
                            <p className="text-sm text-muted-foreground truncate">
                              {lesson.description}
                            </p>
                          </div>
                          <Badge variant="outline" size="sm">
                            {lesson.difficulty}
                          </Badge>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card data-testid="card-quick-actions">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/practice">
                  <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-quick-practice">
                    <Hand className="h-4 w-4" />
                    Practice Signs
                  </Button>
                </Link>
                <Link href="/dictionary">
                  <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-quick-dictionary">
                    <BookOpen className="h-4 w-4" />
                    Sign Dictionary
                  </Button>
                </Link>
                <Link href="/quizzes">
                  <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-quick-quizzes">
                    <Target className="h-4 w-4" />
                    Take a Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card data-testid="card-achievements">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Achievements</CardTitle>
                <CardDescription>Your earned badges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`flex flex-col items-center p-3 rounded-md text-center ${
                        achievement.earned ? "bg-chart-3/10" : "bg-muted/50 opacity-50"
                      }`}
                    >
                      <achievement.icon
                        className={`h-6 w-6 mb-2 ${
                          achievement.earned ? "text-chart-3" : "text-muted-foreground"
                        }`}
                      />
                      <span className="text-xs font-medium">{achievement.name}</span>
                    </div>
                  ))}
                </div>
                <Link href="/achievements">
                  <Button variant="ghost" size="sm" className="w-full mt-4 gap-1" data-testid="button-view-achievements">
                    View all achievements
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card data-testid="card-categories">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Categories</CardTitle>
                <CardDescription>Explore by topic</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.slice(0, 5).map((category) => (
                    <Link key={category.id} href={`/dictionary?category=${category.id}`}>
                      <div className="flex items-center justify-between p-2 rounded-md hover-elevate cursor-pointer">
                        <span className="font-medium">{category.name}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
