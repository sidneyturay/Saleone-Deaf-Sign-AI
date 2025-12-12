import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-context";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Dashboard from "@/pages/dashboard";
import Dictionary from "@/pages/dictionary";
import SignDetail from "@/pages/sign-detail";
import Learn from "@/pages/learn";
import LessonDetail from "@/pages/lesson-detail";
import Practice from "@/pages/practice";
import Quizzes from "@/pages/quizzes";
import QuizTake from "@/pages/quiz-take";
import Community from "@/pages/community";
import Admin from "@/pages/admin";
import About from "@/pages/about";
import HowItWorks from "@/pages/how-it-works";
import Contact from "@/pages/contact";
import Profile from "@/pages/profile";
import Blog from "@/pages/blog";
import AIRecognition from "@/pages/ai-recognition";
import Certificates from "@/pages/certificates";
import FAQ from "@/pages/faq";
import PrivacyPolicy from "@/pages/privacy-policy";
import Terms from "@/pages/terms";
import AccessibilityStatement from "@/pages/accessibility";
import Donate from "@/pages/donate";
import Partner from "@/pages/partner";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dictionary" component={Dictionary} />
      <Route path="/dictionary/:id" component={SignDetail} />
      <Route path="/learn" component={Learn} />
      <Route path="/learn/:id" component={LessonDetail} />
      <Route path="/practice" component={Practice} />
      <Route path="/quizzes" component={Quizzes} />
      <Route path="/quizzes/:id" component={QuizTake} />
      <Route path="/community" component={Community} />
      <Route path="/admin" component={Admin} />
      <Route path="/about" component={About} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/contact" component={Contact} />
      <Route path="/profile" component={Profile} />
      <Route path="/blog" component={Blog} />
      <Route path="/ai-recognition" component={AIRecognition} />
      <Route path="/certificates" component={Certificates} />
      <Route path="/faq" component={FAQ} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={Terms} />
      <Route path="/accessibility" component={AccessibilityStatement} />
      <Route path="/donate" component={Donate} />
      <Route path="/partner" component={Partner} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
