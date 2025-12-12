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
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  XCircle,
  Trophy,
  Brain,
  Clock,
  Target,
} from "lucide-react";
import type { Quiz, QuizQuestion } from "@shared/schema";

export default function QuizTake() {
  const [, params] = useRoute("/quizzes/:id");
  const [, setLocation] = useLocation();
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const quizId = params?.id;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const { data: quiz, isLoading: quizLoading } = useQuery<Quiz>({
    queryKey: ["/api/quizzes", quizId],
    enabled: !!quizId,
  });

  const { data: questions = [] } = useQuery<QuizQuestion[]>({
    queryKey: ["/api/quizzes", quizId, "questions"],
    enabled: !!quizId,
  });

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / Math.max(questions.length, 1)) * 100;
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const submitQuizMutation = useMutation({
    mutationFn: async () => {
      let correct = 0;
      questions.forEach((q) => {
        if (answers[q.id] === q.correctAnswer) {
          correct++;
        }
      });
      const scorePercent = Math.round((correct / questions.length) * 100);
      const passed = scorePercent >= (quiz?.passingScore || 70);

      return apiRequest("POST", "/api/quiz-attempts", {
        userId: user?.id,
        quizId,
        score: scorePercent,
        totalPoints: correct * 10,
        passed,
        completedAt: new Date().toISOString(),
        answers,
      });
    },
    onSuccess: (_, __) => {
      let correct = 0;
      questions.forEach((q) => {
        if (answers[q.id] === q.correctAnswer) {
          correct++;
        }
      });
      const scorePercent = Math.round((correct / questions.length) * 100);
      const passed = scorePercent >= (quiz?.passingScore || 70);

      setScore(scorePercent);
      setIsSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/quiz-attempts"] });

      if (passed && user) {
        updateUser({
          quizzesPassed: (user.quizzesPassed || 0) + 1,
          totalPoints: (user.totalPoints || 0) + correct * 10,
        });
      }

      toast({
        title: passed ? "Quiz Passed!" : "Quiz Complete",
        description: passed
          ? `Great job! You scored ${scorePercent}% and earned ${correct * 10} points!`
          : `You scored ${scorePercent}%. Keep practicing to improve!`,
      });
    },
  });

  const handleSelectAnswer = (answer: string) => {
    if (!isSubmitted && currentQuestion) {
      setAnswers({ ...answers, [currentQuestion.id]: answer });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    submitQuizMutation.mutate();
  };

  const getAnswerState = (answer: string) => {
    if (!isSubmitted || !currentQuestion) return "default";
    if (answer === currentQuestion.correctAnswer) return "correct";
    if (answer === selectedAnswer && answer !== currentQuestion.correctAnswer) return "incorrect";
    return "default";
  };

  if (quizLoading) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </Layout>
    );
  }

  if (!quiz) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Brain className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="font-serif text-2xl font-bold mb-2">Quiz Not Found</h1>
          <p className="text-muted-foreground mb-6">This quiz doesn't exist or has been removed.</p>
          <Link href="/quizzes">
            <Button data-testid="button-back-to-quizzes">Back to Quizzes</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (isSubmitted) {
    const passed = score >= (quiz.passingScore || 70);
    return (
      <Layout showFooter={false}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
          <Card className={passed ? "border-chart-2/50" : ""}>
            <CardContent className="py-12 text-center">
              {passed ? (
                <Trophy className="h-20 w-20 mx-auto mb-6 text-chart-3" />
              ) : (
                <Target className="h-20 w-20 mx-auto mb-6 text-chart-5" />
              )}

              <h1 className="font-serif text-3xl font-bold mb-2">
                {passed ? "Congratulations!" : "Keep Practicing!"}
              </h1>
              <p className="text-muted-foreground mb-6">
                {passed
                  ? "You've passed the quiz with flying colors!"
                  : `You need ${quiz.passingScore || 70}% to pass. Don't give up!`}
              </p>

              <div className="mb-8">
                <div
                  className={`text-6xl font-bold ${
                    passed ? "text-chart-2" : "text-chart-5"
                  }`}
                >
                  {score}%
                </div>
                <p className="text-muted-foreground">Your Score</p>
              </div>

              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {Object.values(answers).filter((a, i) => a === questions[i]?.correctAnswer).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Correct</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-bold">{questions.length}</div>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/quizzes">
                  <Button variant="outline" className="gap-2" data-testid="button-back-to-quizzes-result">
                    <ArrowLeft className="h-4 w-4" />
                    All Quizzes
                  </Button>
                </Link>
                <Button
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentQuestionIndex(0);
                    setAnswers({});
                    setScore(0);
                  }}
                  className="gap-2"
                  data-testid="button-retake-quiz"
                >
                  Retake Quiz
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h3 className="font-serif text-lg font-semibold mb-4">Review Your Answers</h3>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const userAnswer = answers[question.id];
                const isCorrect = userAnswer === question.correctAnswer;
                return (
                  <Card key={question.id} className={isCorrect ? "border-chart-2/30" : "border-chart-5/30"}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        {isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-chart-2 mt-0.5" />
                        ) : (
                          <XCircle className="h-5 w-5 text-chart-5 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium mb-2">
                            {index + 1}. {question.questionText}
                          </p>
                          <p className="text-sm">
                            <span className="text-muted-foreground">Your answer: </span>
                            <span className={isCorrect ? "text-chart-2" : "text-chart-5"}>
                              {userAnswer || "Not answered"}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm">
                              <span className="text-muted-foreground">Correct answer: </span>
                              <span className="text-chart-2">{question.correctAnswer}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showFooter={false}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/quizzes">
            <Button variant="ghost" className="gap-2" data-testid="button-exit-quiz">
              <ArrowLeft className="h-4 w-4" />
              Exit Quiz
            </Button>
          </Link>
          <Badge variant="secondary">{quiz.difficulty}</Badge>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="font-serif text-xl">{quiz.title}</CardTitle>
            <CardDescription>{quiz.description}</CardDescription>
          </CardHeader>
        </Card>

        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {questions.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Brain className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-serif text-xl font-semibold mb-2">No Questions Yet</h3>
              <p className="text-muted-foreground">This quiz is being prepared. Check back soon!</p>
            </CardContent>
          </Card>
        ) : currentQuestion ? (
          <Card data-testid="card-current-question">
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-6">{currentQuestion.questionText}</h2>

              <div className="space-y-3 mb-8">
                {(currentQuestion.options as string[] || []).map((option, index) => {
                  const state = getAnswerState(option);
                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(option)}
                      disabled={isSubmitted}
                      className={`w-full p-4 rounded-md text-left transition-colors border ${
                        selectedAnswer === option && !isSubmitted
                          ? "border-primary bg-primary/10"
                          : state === "correct"
                          ? "border-chart-2 bg-chart-2/10"
                          : state === "incorrect"
                          ? "border-chart-5 bg-chart-5/10"
                          : "border-border hover-elevate"
                      }`}
                      data-testid={`option-${index}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {state === "correct" && <CheckCircle className="h-5 w-5 text-chart-2" />}
                        {state === "incorrect" && <XCircle className="h-5 w-5 text-chart-5" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="gap-2"
                  data-testid="button-previous-question"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>

                {currentQuestionIndex === questions.length - 1 ? (
                  <Button
                    onClick={handleSubmit}
                    disabled={submitQuizMutation.isPending || Object.keys(answers).length !== questions.length}
                    className="gap-2"
                    data-testid="button-submit-quiz"
                  >
                    {submitQuizMutation.isPending ? "Submitting..." : "Submit Quiz"}
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    disabled={!selectedAnswer}
                    className="gap-2"
                    data-testid="button-next-question"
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
          <h3 className="font-serif text-lg font-semibold mb-4">Question Navigator</h3>
          <div className="flex flex-wrap gap-2">
            {questions.map((question, index) => {
              const isAnswered = !!answers[question.id];
              return (
                <button
                  key={question.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-10 h-10 rounded-md font-medium transition-colors ${
                    index === currentQuestionIndex
                      ? "bg-primary text-primary-foreground"
                      : isAnswered
                      ? "bg-chart-2/20 text-chart-2"
                      : "bg-muted hover-elevate"
                  }`}
                  data-testid={`question-nav-${index}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
