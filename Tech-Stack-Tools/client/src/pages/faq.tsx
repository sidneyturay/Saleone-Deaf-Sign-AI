import { Layout } from "@/components/layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, HelpCircle, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";

const faqCategories = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I create an account?",
        a: "Click the 'Get Started' button on our homepage and fill in your details. You can sign up using your email address. Once registered, you'll have immediate access to our learning platform.",
      },
      {
        q: "Is the platform free to use?",
        a: "Yes! Our basic learning features are completely free. This includes access to lessons, the sign dictionary, practice mode, and community forums. We believe everyone should have access to sign language education.",
      },
      {
        q: "What devices can I use to access the platform?",
        a: "Our platform works on any device with a modern web browser, including computers, tablets, and smartphones. For the best experience with AI sign recognition, we recommend using a device with a webcam.",
      },
      {
        q: "Do I need any special equipment?",
        a: "No special equipment is required to start learning. However, to use our AI sign recognition feature, you'll need a device with a webcam. Good lighting helps improve recognition accuracy.",
      },
    ],
  },
  {
    category: "Learning & Courses",
    questions: [
      {
        q: "How are the lessons structured?",
        a: "Our lessons are organized by difficulty level (beginner, intermediate, advanced) and by category (alphabet, numbers, greetings, etc.). Each lesson includes video demonstrations, step-by-step instructions, and practice exercises.",
      },
      {
        q: "Can I learn at my own pace?",
        a: "Absolutely! All our content is available on-demand, so you can learn whenever and wherever suits you best. Your progress is saved automatically, so you can pick up right where you left off.",
      },
      {
        q: "How long does it take to complete a course?",
        a: "Course completion time varies based on your schedule and learning pace. Most learners complete the beginner course in 2-4 weeks when practicing 15-30 minutes daily.",
      },
      {
        q: "Are the signs specific to Sierra Leone?",
        a: "Yes! Our platform focuses on signs used in Sierra Leone, making it relevant and practical for local communication. We also include international signs that are commonly understood.",
      },
    ],
  },
  {
    category: "AI Features",
    questions: [
      {
        q: "How does the AI sign recognition work?",
        a: "Our AI uses advanced hand tracking technology (MediaPipe) to analyze your hand movements in real-time. It compares your signs against our database and provides feedback on accuracy and suggestions for improvement.",
      },
      {
        q: "Is my video data stored or shared?",
        a: "No, your privacy is important to us. Video analysis happens in your browser, and we do not store or share your video recordings. Only practice session metadata (scores, dates) is saved to track your progress.",
      },
      {
        q: "Why isn't the AI recognizing my signs correctly?",
        a: "Accuracy depends on several factors: good lighting, a clear background, proper camera positioning, and the clarity of your hand movements. Check our tips page for guidance on optimizing recognition.",
      },
      {
        q: "What signs can the AI recognize?",
        a: "Currently, our AI can recognize all signs in our dictionary, including the alphabet, numbers, common phrases, and everyday vocabulary. We're continuously adding more signs.",
      },
    ],
  },
  {
    category: "Certificates & Progress",
    questions: [
      {
        q: "How do I earn certificates?",
        a: "Certificates are awarded when you complete all lessons and pass the final assessment for a course. You need to achieve a minimum score of 70% on the assessment to earn your certificate.",
      },
      {
        q: "Can I share my certificates?",
        a: "Yes! Once earned, you can download your certificates as PDF files or share them directly to social media. Each certificate includes a unique verification code.",
      },
      {
        q: "How is my progress tracked?",
        a: "We track completed lessons, quiz scores, practice sessions, and daily streaks. You can view all your progress in your dashboard, including detailed statistics and achievement badges.",
      },
      {
        q: "What happens if I fail a quiz?",
        a: "Don't worry! You can retake quizzes as many times as needed. We encourage learning from mistakes, and you'll receive feedback on incorrect answers to help you improve.",
      },
    ],
  },
  {
    category: "Community & Support",
    questions: [
      {
        q: "How can I connect with other learners?",
        a: "Join our community forum where you can ask questions, share tips, participate in challenges, and connect with fellow learners and members of the Deaf community.",
      },
      {
        q: "Can I contribute to the platform?",
        a: "Yes! We welcome contributions. You can submit new sign suggestions, report errors, help translate content, or volunteer as a community moderator. Contact us to learn more.",
      },
      {
        q: "How do I report a problem or bug?",
        a: "Please use our Contact page to report any issues. Include as much detail as possible, such as what device and browser you're using, and steps to reproduce the problem.",
      },
      {
        q: "Is support available in Krio?",
        a: "We're working on adding Krio language support. Currently, our platform is in English, but many of our video lessons include Krio translations.",
      },
    ],
  },
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = faqCategories.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our platform and sign language learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          {filteredCategories.map((category, categoryIndex) => (
            <div key={category.category}>
              <h2 className="font-serif text-xl font-semibold mb-4">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`${categoryIndex}-${index}`}
                    className="bg-card border rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No questions found matching your search.</p>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="font-serif">Still have questions?</CardTitle>
              <CardDescription>
                Can't find what you're looking for? Our support team is here to help.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center gap-4">
              <Link href="/contact">
                <Button className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Contact Support
                </Button>
              </Link>
              <Link href="/community">
                <Button variant="outline">Ask the Community</Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
