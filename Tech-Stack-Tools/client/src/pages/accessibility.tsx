import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accessibility, Eye, Ear, Hand, Monitor, Keyboard, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function AccessibilityStatement() {
  const features = [
    {
      icon: Eye,
      title: "Visual Accessibility",
      items: [
        "High contrast color schemes",
        "Dark mode support",
        "Scalable text and UI elements",
        "Clear visual hierarchy",
        "Alt text for all images",
      ],
    },
    {
      icon: Keyboard,
      title: "Keyboard Navigation",
      items: [
        "Full keyboard accessibility",
        "Logical tab order",
        "Skip navigation links",
        "Focus indicators",
        "Keyboard shortcuts",
      ],
    },
    {
      icon: Monitor,
      title: "Screen Reader Support",
      items: [
        "ARIA labels and landmarks",
        "Semantic HTML structure",
        "Descriptive link text",
        "Form field labels",
        "Error announcements",
      ],
    },
    {
      icon: Hand,
      title: "Motor Accessibility",
      items: [
        "Large clickable areas",
        "Generous touch targets",
        "No time-limited interactions",
        "Alternative input methods",
        "Adjustable video playback",
      ],
    },
  ];

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Accessibility className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Accessibility Statement</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are committed to making Salone Deaf Sign AI accessible to everyone, including people with disabilities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="prose prose-gray dark:prose-invert max-w-none mb-12"
        >
          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">Our Commitment</h2>
            <p className="text-muted-foreground">
              As a platform designed to serve the Deaf community, accessibility is at the core of everything we do. We believe that everyone should have equal access to sign language education, regardless of their abilities or the assistive technologies they use.
            </p>
            <p className="text-muted-foreground">
              We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. We continuously work to improve the accessibility of our platform and welcome feedback from our users.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">Accessibility Features</h2>
            <div className="grid md:grid-cols-2 gap-6 not-prose">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <feature.icon className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">{feature.title}</h3>
                      </div>
                      <ul className="space-y-2">
                        {feature.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">Video Content</h2>
            <p className="text-muted-foreground">
              All our sign language instruction videos feature:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Clear, high-quality video with good lighting</li>
              <li>Adjustable playback speed</li>
              <li>Pause and replay functionality</li>
              <li>Written instructions accompanying videos</li>
              <li>Descriptions of hand movements and positions</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">AI Recognition Accessibility</h2>
            <p className="text-muted-foreground">
              Our AI sign recognition feature is designed to be accessible:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Visual and text feedback on sign accuracy</li>
              <li>No time pressure during recognition</li>
              <li>Alternative upload option for pre-recorded videos</li>
              <li>Clear instructions for camera positioning</li>
              <li>Works with various lighting conditions</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">Known Limitations</h2>
            <p className="text-muted-foreground">
              We are aware of and working to address the following accessibility limitations:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Some older video content may not have complete text descriptions</li>
              <li>PDF certificates may have limited screen reader compatibility</li>
              <li>Real-time camera features require visual interaction</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              We are actively working to improve these areas and appreciate your patience.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold mb-4">Assistive Technology Compatibility</h2>
            <p className="text-muted-foreground">
              Our platform has been tested with the following assistive technologies:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>NVDA screen reader</li>
              <li>JAWS screen reader</li>
              <li>VoiceOver (macOS and iOS)</li>
              <li>TalkBack (Android)</li>
              <li>Various screen magnification tools</li>
            </ul>
          </section>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="py-8 text-center">
              <MessageCircle className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Feedback Welcome</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                We welcome your feedback on the accessibility of our platform. If you encounter any barriers or have suggestions for improvement, please let us know.
              </p>
              <Link href="/contact">
                <Button className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
