import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Users, BookOpen, Sparkles, CheckCircle, Gift, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const donationTiers = [
  {
    amount: 10,
    title: "Supporter",
    description: "Help us maintain the platform",
    impact: "Provides learning access for 1 student for a month",
  },
  {
    amount: 25,
    title: "Advocate",
    description: "Support our mission",
    impact: "Funds development of 1 new lesson",
    popular: true,
  },
  {
    amount: 50,
    title: "Champion",
    description: "Make a significant impact",
    impact: "Sponsors a community workshop",
  },
  {
    amount: 100,
    title: "Leader",
    description: "Transform lives",
    impact: "Supports AI model improvements",
  },
];

const impactStats = [
  { value: "1,200+", label: "Learners Reached", icon: Users },
  { value: "50+", label: "Lessons Created", icon: BookOpen },
  { value: "6", label: "Partner Schools", icon: Globe },
  { value: "85%", label: "Learning Success Rate", icon: Sparkles },
];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25);
  const [customAmount, setCustomAmount] = useState("");

  const handleSelectAmount = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const finalAmount = selectedAmount || parseInt(customAmount) || 0;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Heart className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Support Our Mission</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your donation helps us provide free sign language education to the Deaf community in Sierra Leone.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Choose Your Donation</CardTitle>
                <CardDescription>
                  Select an amount or enter a custom donation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {donationTiers.map((tier) => (
                    <button
                      key={tier.amount}
                      onClick={() => handleSelectAmount(tier.amount)}
                      className={`relative p-4 rounded-lg border-2 text-left transition-all ${
                        selectedAmount === tier.amount
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      {tier.popular && (
                        <Badge className="absolute -top-2 -right-2 text-xs">Popular</Badge>
                      )}
                      <div className="font-serif text-2xl font-bold">${tier.amount}</div>
                      <div className="text-sm font-medium">{tier.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">{tier.description}</div>
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="custom-amount">Or enter a custom amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => handleCustomAmount(e.target.value)}
                      className="pl-8"
                      min="1"
                    />
                  </div>
                </div>

                {finalAmount > 0 && (
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <span className="font-medium">Your Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {finalAmount >= 100
                        ? "Your generous donation will support AI model improvements and platform development."
                        : finalAmount >= 50
                        ? "Your donation will help sponsor community workshops and training sessions."
                        : finalAmount >= 25
                        ? "Your donation will fund the development of new sign language lessons."
                        : "Your donation will provide learning access for students in need."}
                    </p>
                  </div>
                )}

                <Button size="lg" className="w-full gap-2" disabled={finalAmount < 1}>
                  <Heart className="h-4 w-4" />
                  Donate ${finalAmount || 0}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Donations are processed securely. You will receive a confirmation email.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-serif">Why Donate?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "Keep the platform free for all learners",
                  "Develop new lessons and features",
                  "Improve AI recognition accuracy",
                  "Support community outreach programs",
                  "Train teachers in Deaf education",
                  "Provide devices to students in need",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-chart-2 shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="font-serif text-2xl font-semibold text-center mb-8">Our Impact So Far</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="font-serif text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="py-8">
              <div className="max-w-2xl mx-auto text-center">
                <h3 className="font-serif text-xl font-semibold mb-4">Other Ways to Support</h3>
                <p className="text-muted-foreground mb-6">
                  Can't donate right now? There are other ways you can help our mission:
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl mb-2">📣</div>
                    <h4 className="font-medium mb-1">Spread the Word</h4>
                    <p className="text-xs text-muted-foreground">Share our platform with others</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl mb-2">🤝</div>
                    <h4 className="font-medium mb-1">Volunteer</h4>
                    <p className="text-xs text-muted-foreground">Help create content or translate</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl mb-2">💼</div>
                    <h4 className="font-medium mb-1">Partner</h4>
                    <p className="text-xs text-muted-foreground">Organization partnerships</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
