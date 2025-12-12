import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Heart,
  Target,
  Users,
  Globe,
  Award,
  HandMetal,
  Lightbulb,
  ArrowRight,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function About() {
  const teamMembers = [
    {
      name: "Salone Deaf Sign AI Team",
      role: "Core Development",
      description: "Dedicated to making sign language education accessible to all Sierra Leoneans.",
    },
    {
      name: "Deaf Community Partners",
      role: "Content Advisors",
      description: "Native signers who ensure accuracy and cultural relevance of all signs.",
    },
    {
      name: "Volunteer Educators",
      role: "Curriculum Design",
      description: "Experienced teachers developing structured learning paths.",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Inclusivity",
      description: "Everyone deserves access to communication. We're committed to breaking down barriers for the Deaf community.",
    },
    {
      icon: Target,
      title: "Accuracy",
      description: "Our content is developed with native signers to ensure authentic Sierra Leone Sign Language representation.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We leverage AI technology to provide personalized, interactive learning experiences.",
    },
    {
      icon: Globe,
      title: "Community",
      description: "Building bridges between the Deaf and hearing communities across Sierra Leone.",
    },
  ];

  const stats = [
    { value: "86,500+", label: "Deaf Sierra Leoneans", description: "Potential learners we aim to serve" },
    { value: "4", label: "Professional Interpreters", description: "Currently in Sierra Leone - we aim to train more" },
    { value: "6", label: "Categories", description: "From alphabet to daily communication" },
    { value: "Free", label: "Core Access", description: "Basic learning always accessible" },
  ];

  return (
    <Layout>
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <HandMetal className="h-4 w-4" />
              About Our Mission
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Empowering Sierra Leone's{" "}
              <span className="text-primary">Deaf Community</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Salone Deaf Sign AI is Sierra Leone's first AI-powered sign language 
              learning platform, designed to bridge the communication gap and create 
              opportunities for the Deaf community.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl font-semibold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Sierra Leone is home to approximately 86,500 deaf individuals who use 
                  Sierra Leone Sign Language. Yet, the country has only 4 professional 
                  sign language interpreters—a critical gap that limits access to education, 
                  healthcare, legal services, and daily opportunities.
                </p>
                <p>
                  Salone Deaf Sign AI was born from the vision to change this reality. 
                  By combining cutting-edge AI technology with culturally authentic content 
                  developed by native signers, we're creating a platform that makes sign 
                  language education accessible to everyone—anytime, anywhere.
                </p>
                <p>
                  Our platform serves not just the Deaf community, but also family members, 
                  healthcare workers, teachers, and anyone who wants to learn to communicate 
                  in Sierra Leone Sign Language.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-6">
                  <div className="font-serif text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="font-semibold text-sm mb-2">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do at Salone Deaf Sign AI.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-serif text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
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
            <h2 className="font-serif text-3xl font-semibold mb-4">Our Team & Partners</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collaborative effort bringing together technologists, educators, and the Deaf community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="font-serif text-lg text-center">{member.name}</CardTitle>
                    <p className="text-sm text-primary text-center">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground text-center">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Community Impact</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Working alongside established organizations to maximize our reach and impact.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Deaf Welfare Organisation (DWO)",
              "Sierra Leone Association of the Deaf (SLAD)",
              "Sierra Leone Deaf Youth Development",
              "National School for the Deaf",
            ].map((org, index) => (
              <motion.div
                key={org}
                className="bg-background rounded-lg p-4 text-center border"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">{org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-3xl font-semibold mb-4">
              Join Our Mission
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Whether you want to learn, teach, or support—there's a place for you 
              in the Salone Deaf Sign AI community.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="gap-2">
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
