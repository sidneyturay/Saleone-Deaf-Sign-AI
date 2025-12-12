import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  UserPlus,
  BookOpen,
  Video,
  Brain,
  Trophy,
  Users,
  Camera,
  CheckCircle,
  ArrowRight,
  Play,
  Target,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      icon: UserPlus,
      title: "Create Your Account",
      description: "Sign up for free in seconds. No credit card required. Just enter your email and create a password to get started.",
      details: [
        "Quick registration process",
        "Track your progress across devices",
        "Personalized learning recommendations",
      ],
    },
    {
      step: 2,
      icon: BookOpen,
      title: "Choose Your Learning Path",
      description: "Start with beginner lessons or jump to your skill level. Our curriculum covers everything from the alphabet to complex conversations.",
      details: [
        "Structured curriculum from basics to advanced",
        "Categories: Alphabet, Numbers, Greetings, Family, Daily Life",
        "Self-paced learning on your schedule",
      ],
    },
    {
      step: 3,
      icon: Video,
      title: "Watch & Learn",
      description: "Study clear video demonstrations from skilled signers. Each sign includes step-by-step instructions and helpful tips.",
      details: [
        "High-quality video demonstrations",
        "Detailed written instructions",
        "Common mistakes and tips",
      ],
    },
    {
      step: 4,
      icon: Camera,
      title: "Practice with Webcam",
      description: "Use your camera to practice signs. Our AI provides real-time feedback on your technique and accuracy.",
      details: [
        "Real-time hand tracking with AI",
        "Accuracy scoring (0-100%)",
        "Personalized improvement suggestions",
      ],
    },
    {
      step: 5,
      icon: Target,
      title: "Test Your Knowledge",
      description: "Take quizzes to reinforce what you've learned. Earn points and achievements as you progress through the curriculum.",
      details: [
        "Multiple choice and video-based quizzes",
        "Instant feedback on answers",
        "Track your quiz history and improvement",
      ],
    },
    {
      step: 6,
      icon: Users,
      title: "Join the Community",
      description: "Connect with fellow learners, ask questions, and share your progress in our supportive community forum.",
      details: [
        "Discussion forums by topic",
        "Share tips and achievements",
        "Learn from native signers",
      ],
    },
  ];

  const audiences = [
    {
      icon: Users,
      title: "For Learners",
      description: "Whether you're a family member of someone who is Deaf, a student, or simply curious—start your journey to sign language fluency.",
      features: [
        "Free access to core lessons",
        "Interactive practice mode",
        "Progress tracking and achievements",
      ],
    },
    {
      icon: BookOpen,
      title: "For Educators",
      description: "Teachers and schools can use our platform to supplement their curriculum and track student progress.",
      features: [
        "Classroom-ready lesson plans",
        "Student progress monitoring",
        "Assignment and quiz tools",
      ],
    },
    {
      icon: MessageSquare,
      title: "For Organizations",
      description: "Healthcare providers, government offices, and NGOs can train staff to better serve the Deaf community.",
      features: [
        "Workplace-relevant sign categories",
        "Group training capabilities",
        "Usage analytics and reporting",
      ],
    },
  ];

  const aiFeatures = [
    {
      icon: Camera,
      title: "Hand Tracking",
      description: "Our AI uses MediaPipe technology to track 21 points on each hand, analyzing your sign movements in real-time.",
    },
    {
      icon: Brain,
      title: "Movement Analysis",
      description: "Compare your signing technique against reference demonstrations to identify areas for improvement.",
    },
    {
      icon: Sparkles,
      title: "Personalized Feedback",
      description: "Receive specific suggestions on speed, hand position, and movement path to perfect your signs.",
    },
    {
      icon: Trophy,
      title: "Accuracy Scoring",
      description: "Get a percentage score for each practice session to track your improvement over time.",
    },
  ];

  return (
    <Layout>
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Play className="h-4 w-4" />
              Getting Started
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              How <span className="text-primary">Salone Deaf Sign AI</span> Works
            </h1>
            <p className="text-lg text-muted-foreground">
              Our platform combines structured lessons, AI-powered practice, and community 
              support to help you master Sierra Leone Sign Language.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Your Learning Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Follow these six steps to go from beginner to confident signer.
            </p>
          </div>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className="md:w-1/3 bg-primary/5 p-8 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4">
                          <step.icon className="h-10 w-10" />
                        </div>
                        <div className="text-sm text-muted-foreground">Step {step.step}</div>
                        <div className="font-serif text-xl font-semibold">{step.title}</div>
                      </div>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <p className="text-muted-foreground mb-4">{step.description}</p>
                      <ul className="space-y-2">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-chart-2 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">AI-Powered Sign Recognition</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our cutting-edge AI technology helps you perfect your signing technique.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-serif text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Who Is This For?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform serves diverse audiences, each with unique learning needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((audience, index) => (
              <motion.div
                key={audience.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <audience.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-serif text-xl">{audience.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{audience.description}</p>
                    <ul className="space-y-2">
                      {audience.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-chart-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-3xl font-semibold mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Join thousands of learners on their journey to sign language fluency. 
              It's free to get started!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="gap-2">
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dictionary">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Explore Dictionary
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
