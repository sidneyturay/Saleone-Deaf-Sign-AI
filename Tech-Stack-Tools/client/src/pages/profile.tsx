import { useState } from "react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import { Link, useLocation } from "wouter";
import {
  User,
  Settings,
  Bell,
  Shield,
  Trophy,
  Target,
  Flame,
  BookOpen,
  Hand,
  Award,
  Calendar,
  Save,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    practiceReminders: true,
    communityUpdates: false,
    weeklyDigest: true,
    darkModeDefault: false,
    accessibilityMode: false,
  });

  if (!user) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <h1 className="font-serif text-3xl font-semibold mb-4">Please Log In</h1>
          <p className="text-muted-foreground mb-6">
            You need to be logged in to view your profile.
          </p>
          <Link href="/login">
            <Button>Log In</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast({
      title: "Settings saved",
      description: "Your profile has been updated successfully.",
    });
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };

  const achievements = [
    { name: "First Sign", icon: Hand, earned: true, description: "Learn your first sign" },
    { name: "Week Warrior", icon: Flame, earned: false, description: "7-day streak" },
    { name: "Lesson Master", icon: BookOpen, earned: false, description: "Complete 10 lessons" },
    { name: "Quiz Champion", icon: Trophy, earned: false, description: "Pass 5 quizzes" },
  ];

  const stats = [
    { label: "Total Points", value: user.totalPoints || 0, icon: Target },
    { label: "Current Streak", value: `${user.currentStreak || 0} days`, icon: Flame },
    { label: "Lessons Completed", value: user.lessonsCompleted || 0, icon: BookOpen },
    { label: "Signs Learned", value: user.signsLearned || 0, icon: Hand },
  ];

  return (
    <Layout>
      <section className="py-8 md:py-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center text-white text-3xl font-bold">
              {user.displayName?.charAt(0) || user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="font-serif text-3xl font-bold">
                {user.displayName || user.username}
              </h1>
              <p className="text-muted-foreground">@{user.username}</p>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="secondary" className="capitalize">
                  {user.level || "Beginner"}
                </Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Member since {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" />
              Log Out
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
              <TabsTrigger value="profile" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="gap-2">
                <Trophy className="h-4 w-4" />
                <span className="hidden sm:inline">Achievements</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input 
                        id="displayName" 
                        defaultValue={user.displayName || ""} 
                        placeholder="Enter your display name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input id="username" value={user.username} disabled />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={user.email} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Learning Level</Label>
                    <div className="flex gap-2">
                      {["Beginner", "Intermediate", "Advanced"].map((level) => (
                        <Badge 
                          key={level}
                          variant={user.level === level.toLowerCase() ? "default" : "outline"}
                          className="cursor-pointer"
                        >
                          {level}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                    <Save className="h-4 w-4" />
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements">
              <Card>
                <CardHeader>
                  <CardTitle>Your Achievements</CardTitle>
                  <CardDescription>Badges and milestones you've earned.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {achievements.map((achievement) => (
                      <div 
                        key={achievement.name}
                        className={`p-4 rounded-lg border text-center ${
                          achievement.earned 
                            ? "bg-primary/5 border-primary/20" 
                            : "bg-muted/50 border-border opacity-60"
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                          achievement.earned ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}>
                          <achievement.icon className="h-6 w-6" />
                        </div>
                        <div className="font-semibold text-sm">{achievement.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {achievement.description}
                        </div>
                        {achievement.earned && (
                          <Badge variant="secondary" className="mt-2 text-xs">
                            Earned
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Achievement Progress</span>
                      <span className="text-sm text-muted-foreground">1 of 4</span>
                    </div>
                    <Progress value={25} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Email Notifications</div>
                      <div className="text-sm text-muted-foreground">
                        Receive updates about your account via email
                      </div>
                    </div>
                    <Switch 
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, emailNotifications: checked})
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Practice Reminders</div>
                      <div className="text-sm text-muted-foreground">
                        Daily reminders to keep your streak going
                      </div>
                    </div>
                    <Switch 
                      checked={settings.practiceReminders}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, practiceReminders: checked})
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Community Updates</div>
                      <div className="text-sm text-muted-foreground">
                        Notifications about forum activity and new posts
                      </div>
                    </div>
                    <Switch 
                      checked={settings.communityUpdates}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, communityUpdates: checked})
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Weekly Digest</div>
                      <div className="text-sm text-muted-foreground">
                        Summary of your progress and new lessons
                      </div>
                    </div>
                    <Switch 
                      checked={settings.weeklyDigest}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, weeklyDigest: checked})
                      }
                    />
                  </div>
                  <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                    <Save className="h-4 w-4" />
                    {isSaving ? "Saving..." : "Save Preferences"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Dark Mode Default</div>
                      <div className="text-sm text-muted-foreground">
                        Start the app in dark mode
                      </div>
                    </div>
                    <Switch 
                      checked={settings.darkModeDefault}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, darkModeDefault: checked})
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Accessibility Mode</div>
                      <div className="text-sm text-muted-foreground">
                        Enhanced contrast and larger text
                      </div>
                    </div>
                    <Switch 
                      checked={settings.accessibilityMode}
                      onCheckedChange={(checked) => 
                        setSettings({...settings, accessibilityMode: checked})
                      }
                    />
                  </div>
                  <div className="border-t pt-6">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Security
                    </h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        Change Password
                      </Button>
                      <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
