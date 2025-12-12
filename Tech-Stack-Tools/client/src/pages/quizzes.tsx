import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import {
  Trophy,
  Target,
  Clock,
  Play,
  CheckCircle,
  Star,
  ArrowRight,
  Brain,
  Sparkles,
} from "lucide-react";
import type { Quiz, QuizAttempt, Category } from "@shared/schema";

export default function Quizzes() {
  const { user } = useAuth();

  const { data: quizzes = [], isLoading: quizzesLoading } = useQuery<Quiz[]>({
    queryKey: ["/api/quizzes"],
  });

  const { data: attempts = [] } = useQuery<QuizAttempt[]>({
    queryKey: ["/api/quiz-attempts", user?.id],
    enabled: !!user?.id,
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const getQuizAttempts = (quizId: string) =>
    attempts.filter((a) => a.quizId === quizId);

  const getBestScore = (quizId: string) => {
    const quizAttempts = getQuizAttempts(quizId);
    if (quizAttempts.length === 0) return null;
    return Math.max(...quizAttempts.map((a) => a.score || 0));
  };

  const hasPassed = (quizId: string) => {
    return attempts.some((a) => a.quizId === quizId && a.passed);
  };

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return "General";
    return categories.find((c) => c.id === categoryId)?.name || "General";
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-chart-2/10 text-chart-2";
      case "intermediate":
        return "bg-chart-3/10 text-chart-3";
      case "advanced":
        return "bg-chart-5/10 text-chart-5";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const totalQuizzes = quizzes.length;
  const passedQuizzes = quizzes.filter((q) => hasPassed(q.id)).length;
  const completionRate = totalQuizzes > 0 ? (passedQuizzes / totalQuizzes) * 100 : 0;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">Quizzes & Challenges</h1>
          <p className="text-muted-foreground">
            Test your knowledge and earn achievements through interactive quizzes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card data-testid="card-total-quizzes">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-1/10">
                  <Brain className="h-6 w-6 text-chart-1" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{totalQuizzes}</p>
                  <p className="text-sm text-muted-foreground">Available Quizzes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-passed-quizzes">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-2/10">
                  <Trophy className="h-6 w-6 text-chart-2" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{passedQuizzes}</p>
                  <p className="text-sm text-muted-foreground">Quizzes Passed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-completion-rate">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-chart-3/10">
                  <Target className="h-6 w-6 text-chart-3" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{Math.round(completionRate)}%</p>
                  <p className="text-sm text-muted-foreground">Completion Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {quizzesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3 mb-4" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : quizzes.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Brain className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-serif text-2xl font-semibold mb-2">No Quizzes Available</h3>
              <p className="text-muted-foreground mb-6">
                Check back soon for new quizzes and challenges!
              </p>
              <Link href="/learn">
                <Button className="gap-2" data-testid="button-go-to-lessons">
                  <Sparkles className="h-4 w-4" />
                  Explore Lessons
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => {
              const passed = hasPassed(quiz.id);
              const bestScore = getBestScore(quiz.id);
              const attemptCount = getQuizAttempts(quiz.id).length;

              return (
                <Card
                  key={quiz.id}
                  className={`hover-elevate ${passed ? "border-chart-2/30" : ""}`}
                  data-testid={`quiz-card-${quiz.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(quiz.difficulty || "beginner")} size="sm">
                          {quiz.difficulty}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          {getCategoryName(quiz.categoryId)}
                        </Badge>
                      </div>
                      {passed && <Trophy className="h-5 w-5 text-chart-3" />}
                    </div>
                    <CardTitle className="font-serif text-lg mt-2">{quiz.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {quiz.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Passing Score</span>
                        <span className="font-medium">{quiz.passingScore || 70}%</span>
                      </div>

                      {bestScore !== null && (
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Your Best</span>
                            <span className={`font-medium ${passed ? "text-chart-2" : ""}`}>
                              {bestScore}%
                            </span>
                          </div>
                          <Progress value={bestScore} className="h-2" />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        {attemptCount > 0 ? (
                          <span>{attemptCount} attempt{attemptCount !== 1 ? "s" : ""}</span>
                        ) : (
                          <span>Not attempted yet</span>
                        )}
                        {passed && (
                          <span className="flex items-center gap-1 text-chart-2">
                            <CheckCircle className="h-4 w-4" />
                            Passed
                          </span>
                        )}
                      </div>

                      <Link href={`/quizzes/${quiz.id}`}>
                        <Button
                          className="w-full gap-2"
                          variant={passed ? "outline" : "default"}
                          data-testid={`button-start-quiz-${quiz.id}`}
                        >
                          {passed ? (
                            <>Retake Quiz</>
                          ) : bestScore !== null ? (
                            <>Try Again</>
                          ) : (
                            <>
                              <Play className="h-4 w-4" />
                              Start Quiz
                            </>
                          )}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
