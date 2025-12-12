import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { useCounter } from "@/lib/use-counter";
import {
  Hand,
  BookOpen,
  Brain,
  Users,
  Trophy,
  Play,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Target,
  Clock,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function StatCounter({ stat, index }: any) {
  const { ref, count } = useCounter(stat.value, 2500);

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <stat.icon className="h-8 w-8 mx-auto mb-2 opacity-80" />
      <div className="font-serif text-3xl sm:text-4xl font-bold mb-1">
        {count}
        {stat.suffix}
      </div>
      <div className="text-sm opacity-80">{stat.label}</div>
    </motion.div>
  );
}

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Recognition",
      description: "Get real-time feedback on your signs using advanced hand tracking technology.",
      color: "text-chart-1",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Lessons",
      description: "Structured curriculum from basics to advanced, tailored for Sierra Leone.",
      color: "text-chart-2",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with fellow learners and native signers in our supportive forum.",
      color: "text-chart-4",
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Choose Your Level",
      description: "Start with the alphabet or jump into everyday phrases based on your experience.",
    },
    {
      step: 2,
      title: "Watch & Learn",
      description: "Study video demonstrations from skilled signers with clear instructions.",
    },
    {
      step: 3,
      title: "Practice & Improve",
      description: "Record yourself and get AI-powered feedback to perfect your technique.",
    },
  ];

  const stats = [
    { value: 500, label: "Signs to Learn", icon: Hand, suffix: "+" },
    { value: 50, label: "Video Lessons", icon: Play, suffix: "+" },
    { value: 1000, label: "Active Learners", icon: Users, suffix: "+" },
    { value: 95, label: "Satisfaction Rate", icon: Star, suffix: "%" },
  ];

  const testimonials = [
    {
      quote: "This platform has transformed how I communicate with my Deaf colleagues. The AI feedback is incredibly helpful!",
      author: "Mariama K.",
      role: "Healthcare Worker",
    },
    {
      quote: "Finally, a resource designed for Sierra Leone! The local signs and Krio translations make learning so much easier.",
      author: "Abdul S.",
      role: "Teacher",
    },
  ];

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                Learn Sign Language with AI
              </span>
            </motion.div>
            
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Empowering Communication for{" "}
              <span className="text-primary">Sierra Leone's</span> Deaf Community
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Master sign language through interactive lessons, AI-powered practice, 
              and a supportive community. Start your journey to fluent signing today.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="button-get-started">
                  Start Learning Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dictionary">
                <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto" data-testid="button-explore">
                  <BookOpen className="h-4 w-4" />
                  Explore Dictionary
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Image and Video Demo Section */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/sign_language_hands_illustration.png"
                alt="Sign Language Hands Illustration"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video
                src="/assets/sign_language_hand_gestures_demo.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-sm">
                  <Play className="h-4 w-4" />
                  AI Sign Recognition Demo
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
              Why Learn With Us?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with culturally relevant content 
              to make sign language learning effective and accessible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-elevate transition-all" data-testid={`card-feature-${index}`}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 ${feature.color}`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-serif text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps and begin your sign language journey today.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
                )}
                <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCounter key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
              What Our Learners Say
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="h-full" data-testid={`card-testimonial-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-chart-3 text-chart-3" />
                      ))}
                    </div>
                    <blockquote className="text-lg mb-4">"{testimonial.quote}"</blockquote>
                    <div>
                      <div className="font-semibold">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of learners already on their journey to sign language fluency. 
              It's free to get started!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="button-cta-register">
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-chart-2" />
                No credit card required
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
