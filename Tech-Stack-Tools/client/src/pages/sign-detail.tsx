import { useRoute, Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Hand,
  Play,
  BookOpen,
  Target,
  Share2,
  Heart,
  CheckCircle,
} from "lucide-react";
import type { Sign, Category } from "@shared/schema";

export default function SignDetail() {
  const [, params] = useRoute("/dictionary/:id");
  const signId = params?.id;

  const { data: sign, isLoading: signLoading } = useQuery<Sign>({
    queryKey: ["/api/signs", signId],
    enabled: !!signId,
  });

  const { data: signs = [] } = useQuery<Sign[]>({
    queryKey: ["/api/signs"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const getCategoryName = (categoryId: string) => {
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

  const relatedSigns = signs
    .filter((s) => s.categoryId === sign?.categoryId && s.id !== sign?.id)
    .slice(0, 6);

  if (signLoading) {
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

  if (!sign) {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Hand className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="font-serif text-2xl font-bold mb-2">Sign Not Found</h1>
          <p className="text-muted-foreground mb-6">
            This sign doesn't exist or has been removed.
          </p>
          <Link href="/dictionary">
            <Button data-testid="button-back-to-dictionary">Back to Dictionary</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/dictionary">
            <Button variant="ghost" className="gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Dictionary
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-favorite">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-share">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="aspect-video bg-muted rounded-md flex items-center justify-center relative overflow-hidden">
                  {sign.videoUrl ? (
                    <video
                      src={sign.videoUrl}
                      controls
                      className="w-full h-full rounded-md"
                      poster={sign.thumbnailUrl || undefined}
                    />
                  ) : (
                    <div className="text-center">
                      <Hand className="h-16 w-16 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">Video coming soon</p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Link href={`/practice?sign=${sign.id}`} className="flex-1">
                    <Button className="w-full gap-2" data-testid="button-practice-sign">
                      <Play className="h-4 w-4" />
                      Practice This Sign
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="font-serif text-3xl font-bold mb-2">{sign.name}</h1>
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="outline">{getCategoryName(sign.categoryId)}</Badge>
                    <Badge className={getDifficultyColor(sign.difficulty || "beginner")}>
                      {sign.difficulty}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{sign.description}</p>
                </div>

                {sign.instructions && (
                  <div>
                    <h2 className="font-semibold mb-2 flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      How to Sign
                    </h2>
                    <p className="text-muted-foreground">{sign.instructions}</p>
                  </div>
                )}

                {sign.tips && (
                  <div className="p-4 bg-chart-2/10 rounded-md">
                    <h2 className="font-semibold mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4 text-chart-2" />
                      Tips
                    </h2>
                    <p className="text-sm">{sign.tips}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="font-semibold">Key Points</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                      Keep your hands visible at all times
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                      Practice in front of a mirror for better feedback
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-chart-2 flex-shrink-0" />
                      Start slowly and increase speed with practice
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {relatedSigns.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-semibold mb-4">Related Signs</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {relatedSigns.map((relatedSign) => (
                <Link key={relatedSign.id} href={`/dictionary/${relatedSign.id}`}>
                  <Card className="hover-elevate cursor-pointer" data-testid={`related-sign-${relatedSign.id}`}>
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center mx-auto mb-2">
                        <Hand className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="text-sm font-medium truncate">{relatedSign.name}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
