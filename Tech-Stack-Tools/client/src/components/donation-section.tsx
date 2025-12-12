import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Shield, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const donationTiers = [
  {
    amount: 10,
    title: "Supporter",
    description: "Maintain the platform",
    emoji: "💵",
    popular: false,
  },
  {
    amount: 25,
    title: "Advocate",
    description: "Create new lessons",
    emoji: "⭐",
    popular: true,
  },
  {
    amount: 50,
    title: "Champion",
    description: "Improve AI & access",
    emoji: "🌟",
    popular: false,
  },
  {
    amount: 100,
    title: "Leader",
    description: "Transform lives",
    emoji: "🏆",
    popular: false,
  },
];

const benefits = [
  "Keep learning free",
  "Build new lessons",
  "Improve AI accuracy",
  "Support Deaf education & outreach",
];

export default function DonationSection() {
  const [customAmount, setCustomAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const handleDonate = (amount: number) => {
    setSelectedAmount(amount);
    // In production, this would connect to Stripe/Flutterwave
    alert(`Donation flow for $${amount} would start here`);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-6">
            <Heart className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
            Support Our Mission
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your donation helps provide free sign language education for the Deaf community in Sierra Leone
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Donation Tiers */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="font-serif text-xl font-semibold mb-6">Choose Your Impact</h3>
            {donationTiers.map((tier) => (
              <motion.button
                key={tier.amount}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleDonate(tier.amount)}
                className={`w-full text-left transition-all ${
                  selectedAmount === tier.amount
                    ? "ring-2 ring-primary"
                    : ""
                } ${
                  tier.popular
                    ? "bg-primary/10 border-2 border-primary"
                    : "border border-border hover:border-primary/50"
                } p-4 rounded-lg`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{tier.emoji}</span>
                      <div>
                        <div className="font-semibold">${tier.amount} – {tier.title}</div>
                        <div className="text-sm text-muted-foreground">{tier.description}</div>
                      </div>
                    </div>
                  </div>
                  {tier.popular && (
                    <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-1 rounded">
                      POPULAR
                    </span>
                  )}
                </div>
              </motion.button>
            ))}

            {/* Custom Amount */}
            <div className="mt-6">
              <label className="text-sm font-medium mb-2 block">Custom Amount</label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button
                  onClick={() => customAmount && handleDonate(parseFloat(customAmount))}
                  disabled={!customAmount || parseFloat(customAmount) <= 0}
                >
                  Donate
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Impact & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-serif text-lg font-semibold mb-4">Why Your Support Matters</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-primary text-xl flex-shrink-0">🎓</span>
                    <span className="text-sm">Many Deaf learners in Sierra Leone lack access to sign language education</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary text-xl flex-shrink-0">📚</span>
                    <span className="text-sm">Few trained Deaf teachers and limited learning materials</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary text-xl flex-shrink-0">🌐</span>
                    <span className="text-sm">Technology helps reach rural and underserved communities</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-serif text-lg font-semibold mb-4">Your Impact</h3>
                <ul className="space-y-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="text-sm">
                    <div className="font-semibold mb-1">Secure & Transparent</div>
                    <p className="text-muted-foreground">
                      All donations are secured and you'll receive a confirmation email
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="text-center">
            <div className="font-serif text-3xl font-bold text-primary mb-2">1,200+</div>
            <div className="text-sm text-muted-foreground">Deaf Learners Reached</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Sign Lessons</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl font-bold text-primary mb-2">6</div>
            <div className="text-sm text-muted-foreground">Partner Schools</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl font-bold text-primary mb-2">85%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
