import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Award, Download, Share2, Lock, CheckCircle, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { Link } from "wouter";

const certificates = [
  {
    id: 1,
    title: "Sign Language Fundamentals",
    description: "Completed the beginner course covering alphabet, numbers, and basic greetings",
    level: "Beginner",
    earnedDate: "November 15, 2024",
    earned: true,
    progress: 100,
  },
  {
    id: 2,
    title: "Everyday Communication",
    description: "Mastered common phrases for daily interactions and conversations",
    level: "Intermediate",
    earnedDate: null,
    earned: false,
    progress: 65,
  },
  {
    id: 3,
    title: "Professional Signing",
    description: "Proficient in workplace and professional sign language communication",
    level: "Advanced",
    earnedDate: null,
    earned: false,
    progress: 20,
  },
  {
    id: 4,
    title: "Emergency Signs Master",
    description: "Certified in critical emergency and safety sign language",
    level: "Specialized",
    earnedDate: null,
    earned: false,
    progress: 0,
  },
];

const achievements = [
  { id: 1, title: "First Steps", description: "Completed your first lesson", icon: "🎯", earned: true },
  { id: 2, title: "Week Warrior", description: "Practiced for 7 consecutive days", icon: "🔥", earned: true },
  { id: 3, title: "Quiz Champion", description: "Scored 100% on any quiz", icon: "🏆", earned: true },
  { id: 4, title: "Sign Master", description: "Learned 100 signs", icon: "✋", earned: false },
  { id: 5, title: "Community Star", description: "Made 10 forum posts", icon: "⭐", earned: false },
  { id: 6, title: "Perfect Month", description: "30 day practice streak", icon: "📅", earned: false },
];

export default function Certificates() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Layout>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold mb-4">Track Your Achievements</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Sign in to view your certificates and achievements, and track your progress toward earning new ones.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button variant="outline">Log In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const earnedCertificates = certificates.filter((c) => c.earned);
  const inProgressCertificates = certificates.filter((c) => !c.earned && c.progress > 0);
  const lockedCertificates = certificates.filter((c) => !c.earned && c.progress === 0);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Certificates & Achievements</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your learning progress and earn certificates as you master sign language skills.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Award className="h-10 w-10 text-chart-3 mx-auto mb-2" />
              <div className="font-serif text-3xl font-bold">{earnedCertificates.length}</div>
              <div className="text-sm text-muted-foreground">Certificates Earned</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Trophy className="h-10 w-10 text-chart-2 mx-auto mb-2" />
              <div className="font-serif text-3xl font-bold">{achievements.filter((a) => a.earned).length}</div>
              <div className="text-sm text-muted-foreground">Achievements Unlocked</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <CheckCircle className="h-10 w-10 text-primary mx-auto mb-2" />
              <div className="font-serif text-3xl font-bold">{inProgressCertificates.length}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
        </div>

        {earnedCertificates.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-semibold mb-6">Earned Certificates</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {earnedCertificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="relative overflow-hidden border-chart-3">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-chart-3/10 rounded-bl-full" />
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="secondary" className="mb-2">{cert.level}</Badge>
                          <CardTitle className="font-serif text-xl">{cert.title}</CardTitle>
                        </div>
                        <Award className="h-8 w-8 text-chart-3" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">{cert.description}</CardDescription>
                      <p className="text-sm text-muted-foreground mb-4">Earned on {cert.earnedDate}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="gap-2">
                          <Download className="h-4 w-4" />
                          Download PDF
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2">
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {inProgressCertificates.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-semibold mb-6">In Progress</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {inProgressCertificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2">{cert.level}</Badge>
                          <CardTitle className="font-serif text-xl">{cert.title}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">{cert.description}</CardDescription>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">{cert.progress}%</span>
                        </div>
                        <Progress value={cert.progress} />
                      </div>
                      <Link href="/learn">
                        <Button className="w-full mt-4">Continue Learning</Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {lockedCertificates.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-semibold mb-6">Locked Certificates</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {lockedCertificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="opacity-60">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2">{cert.level}</Badge>
                          <CardTitle className="font-serif text-xl">{cert.title}</CardTitle>
                        </div>
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{cert.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-serif text-2xl font-semibold mb-6">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`text-center ${!achievement.earned ? "opacity-50" : ""}`}>
                  <CardContent className="pt-6 pb-4">
                    <div className="text-4xl mb-2">{achievement.icon}</div>
                    <h4 className="font-medium text-sm mb-1">{achievement.title}</h4>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    {achievement.earned && (
                      <CheckCircle className="h-4 w-4 text-chart-2 mx-auto mt-2" />
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
