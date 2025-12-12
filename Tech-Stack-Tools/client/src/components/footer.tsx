import { Link } from "wouter";
import { Hand, Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Hand className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-serif text-xl font-bold">Salone Deaf Sign</span>
                  <span className="ml-1 rounded-sm bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                    AI
                  </span>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                Empowering the Deaf community in Sierra Leone through accessible, AI-powered sign language education.
              </p>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" aria-label="Facebook" data-testid="link-facebook">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Twitter" data-testid="link-twitter">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Instagram" data-testid="link-instagram">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="YouTube" data-testid="link-youtube">
                  <Youtube className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">Learn</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/learn" className="text-muted-foreground hover:text-foreground transition-colors">
                    All Lessons
                  </Link>
                </li>
                <li>
                  <Link href="/dictionary" className="text-muted-foreground hover:text-foreground transition-colors">
                    Sign Dictionary
                  </Link>
                </li>
                <li>
                  <Link href="/practice" className="text-muted-foreground hover:text-foreground transition-colors">
                    Practice Mode
                  </Link>
                </li>
                <li>
                  <Link href="/ai-recognition" className="text-muted-foreground hover:text-foreground transition-colors">
                    AI Recognition
                  </Link>
                </li>
                <li>
                  <Link href="/quizzes" className="text-muted-foreground hover:text-foreground transition-colors">
                    Quizzes
                  </Link>
                </li>
                <li>
                  <Link href="/certificates" className="text-muted-foreground hover:text-foreground transition-colors">
                    Certificates
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/community" className="text-muted-foreground hover:text-foreground transition-colors">
                    Forum
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                    Blog & News
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/partner" className="text-muted-foreground hover:text-foreground transition-colors">
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link href="/donate" className="text-muted-foreground hover:text-foreground transition-colors">
                    Donate / Support
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get updates on new lessons, community events, and learning tips.
              </p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" size="icon" data-testid="button-newsletter-submit" aria-label="Subscribe">
                  <Mail className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Salone Deaf Sign AI. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/accessibility" className="hover:text-foreground transition-colors">
                Accessibility
              </Link>
              <Link href="/faq" className="hover:text-foreground transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
