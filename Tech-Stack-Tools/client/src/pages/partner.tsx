import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Handshake, Building2, GraduationCap, Briefcase, Globe, Users, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const partnerTypes = [
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    description: "Schools, universities, and training centers looking to integrate sign language education.",
    benefits: ["Free platform access for students", "Custom curriculum integration", "Progress tracking tools", "Teacher training"],
  },
  {
    icon: Building2,
    title: "Non-Profit Organizations",
    description: "NGOs and community organizations serving the Deaf community.",
    benefits: ["Co-branded content", "Community outreach support", "Shared resources", "Impact reporting"],
  },
  {
    icon: Briefcase,
    title: "Corporate Partners",
    description: "Businesses committed to inclusion and accessibility in the workplace.",
    benefits: ["Employee training programs", "CSR partnership opportunities", "Brand visibility", "Tax benefits"],
  },
  {
    icon: Globe,
    title: "Government Agencies",
    description: "Public sector organizations promoting Deaf education and accessibility.",
    benefits: ["Policy alignment support", "Data and insights", "Public awareness campaigns", "Scalable solutions"],
  },
];

const currentPartners = [
  { name: "Sierra Leone School for the Deaf", type: "Education" },
  { name: "Ministry of Education", type: "Government" },
  { name: "Deaf Action Sierra Leone", type: "Non-Profit" },
  { name: "Freetown Community Center", type: "Community" },
];

export default function Partner() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Partnership Request Submitted",
      description: "Thank you for your interest! Our team will contact you within 2-3 business days.",
    });
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Handshake className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Partner With Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making sign language education accessible to everyone in Sierra Leone and beyond.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="font-serif text-2xl font-semibold text-center mb-8">Partnership Opportunities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {partnerTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <type.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="font-serif text-lg">{type.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">{type.description}</CardDescription>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Benefits:</p>
                      <ul className="space-y-1">
                        {type.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-chart-2" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Become a Partner</CardTitle>
                <CardDescription>
                  Fill out the form below and our team will reach out to discuss partnership opportunities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Contact Name</Label>
                      <Input id="name" placeholder="Your name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="you@organization.org" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization Name</Label>
                    <Input id="organization" placeholder="Your organization" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type">Organization Type</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="education">Educational Institution</SelectItem>
                        <SelectItem value="nonprofit">Non-Profit Organization</SelectItem>
                        <SelectItem value="corporate">Corporate / Business</SelectItem>
                        <SelectItem value="government">Government Agency</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about your partnership goals</Label>
                    <Textarea
                      id="message"
                      placeholder="How would you like to partner with us? What are your goals?"
                      rows={4}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Partnership Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-xl font-semibold mb-4">Current Partners</h3>
              <div className="space-y-3">
                {currentPartners.map((partner, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-card border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="font-medium">{partner.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {partner.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Card>
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-4">Why Partner With Us?</h4>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-chart-1/20 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-chart-1">1</span>
                    </div>
                    <div>
                      <p className="font-medium">Social Impact</p>
                      <p className="text-sm text-muted-foreground">
                        Directly contribute to Deaf education and inclusion
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-chart-2/20 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-chart-2">2</span>
                    </div>
                    <div>
                      <p className="font-medium">Innovative Technology</p>
                      <p className="text-sm text-muted-foreground">
                        Access cutting-edge AI-powered learning tools
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-chart-3/20 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-chart-3">3</span>
                    </div>
                    <div>
                      <p className="font-medium">Community Connection</p>
                      <p className="text-sm text-muted-foreground">
                        Join a growing network of changemakers
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
