import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Plus,
  Pencil,
  Trash2,
  Users,
  BookOpen,
  Hand,
  Brain,
  BarChart3,
  Settings,
  Search,
} from "lucide-react";
import type { Sign, Lesson, Quiz, Category, User } from "@shared/schema";
import { Link, Redirect } from "wouter";

export default function Admin() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddSignOpen, setIsAddSignOpen] = useState(false);
  const [isAddLessonOpen, setIsAddLessonOpen] = useState(false);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);

  const [newSign, setNewSign] = useState({
    name: "",
    description: "",
    categoryId: "",
    difficulty: "beginner",
    instructions: "",
  });

  const [newLesson, setNewLesson] = useState({
    title: "",
    description: "",
    categoryId: "",
    difficulty: "beginner",
    estimatedMinutes: 10,
  });

  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
    iconName: "hand",
  });

  const { data: signs = [], isLoading: signsLoading } = useQuery<Sign[]>({
    queryKey: ["/api/signs"],
  });

  const { data: lessons = [], isLoading: lessonsLoading } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: quizzes = [] } = useQuery<Quiz[]>({
    queryKey: ["/api/quizzes"],
  });

  const { data: users = [] } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    enabled: user?.role === "admin",
  });

  const createSignMutation = useMutation({
    mutationFn: async (signData: typeof newSign) => {
      return apiRequest("POST", "/api/signs", signData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/signs"] });
      setIsAddSignOpen(false);
      setNewSign({
        name: "",
        description: "",
        categoryId: "",
        difficulty: "beginner",
        instructions: "",
      });
      toast({ title: "Sign created successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to create sign", variant: "destructive" });
    },
  });

  const createLessonMutation = useMutation({
    mutationFn: async (lessonData: typeof newLesson) => {
      return apiRequest("POST", "/api/lessons", lessonData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lessons"] });
      setIsAddLessonOpen(false);
      setNewLesson({
        title: "",
        description: "",
        categoryId: "",
        difficulty: "beginner",
        estimatedMinutes: 10,
      });
      toast({ title: "Lesson created successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to create lesson", variant: "destructive" });
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (categoryData: typeof newCategory) => {
      return apiRequest("POST", "/api/categories", categoryData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setIsAddCategoryOpen(false);
      setNewCategory({ name: "", description: "", iconName: "hand" });
      toast({ title: "Category created successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to create category", variant: "destructive" });
    },
  });

  if (user && user.role !== "admin") {
    return <Redirect to="/dashboard" />;
  }

  const stats = [
    { label: "Total Users", value: users.length, icon: Users, color: "text-chart-1" },
    { label: "Signs", value: signs.length, icon: Hand, color: "text-chart-2" },
    { label: "Lessons", value: lessons.length, icon: BookOpen, color: "text-chart-3" },
    { label: "Quizzes", value: quizzes.length, icon: Brain, color: "text-chart-4" },
  ];

  return (
    <Layout showFooter={false}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage content, users, and platform settings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-md bg-muted ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="signs">Signs</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest platform activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center py-8">
                      Activity feed coming soon...
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    onClick={() => {
                      setActiveTab("signs");
                      setIsAddSignOpen(true);
                    }}
                    data-testid="button-quick-add-sign"
                  >
                    <Hand className="h-4 w-4" />
                    Add New Sign
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    onClick={() => {
                      setActiveTab("lessons");
                      setIsAddLessonOpen(true);
                    }}
                    data-testid="button-quick-add-lesson"
                  >
                    <BookOpen className="h-4 w-4" />
                    Add New Lesson
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    onClick={() => {
                      setActiveTab("categories");
                      setIsAddCategoryOpen(true);
                    }}
                    data-testid="button-quick-add-category"
                  >
                    <Plus className="h-4 w-4" />
                    Add New Category
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="signs">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Manage Signs</CardTitle>
                  <CardDescription>Add, edit, or remove signs from the dictionary</CardDescription>
                </div>
                <Dialog open={isAddSignOpen} onOpenChange={setIsAddSignOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2" data-testid="button-add-sign">
                      <Plus className="h-4 w-4" />
                      Add Sign
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Sign</DialogTitle>
                      <DialogDescription>Create a new sign entry for the dictionary</DialogDescription>
                    </DialogHeader>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        createSignMutation.mutate(newSign);
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="signName">Name</Label>
                        <Input
                          id="signName"
                          value={newSign.name}
                          onChange={(e) => setNewSign({ ...newSign, name: e.target.value })}
                          required
                          data-testid="input-sign-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signDescription">Description</Label>
                        <Textarea
                          id="signDescription"
                          value={newSign.description}
                          onChange={(e) => setNewSign({ ...newSign, description: e.target.value })}
                          data-testid="input-sign-description"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signCategory">Category</Label>
                        <select
                          id="signCategory"
                          value={newSign.categoryId}
                          onChange={(e) => setNewSign({ ...newSign, categoryId: e.target.value })}
                          className="w-full rounded-md border bg-background px-3 py-2"
                          required
                          data-testid="select-sign-category"
                        >
                          <option value="">Select category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signDifficulty">Difficulty</Label>
                        <select
                          id="signDifficulty"
                          value={newSign.difficulty}
                          onChange={(e) => setNewSign({ ...newSign, difficulty: e.target.value })}
                          className="w-full rounded-md border bg-background px-3 py-2"
                          data-testid="select-sign-difficulty"
                        >
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signInstructions">Instructions</Label>
                        <Textarea
                          id="signInstructions"
                          value={newSign.instructions}
                          onChange={(e) => setNewSign({ ...newSign, instructions: e.target.value })}
                          data-testid="input-sign-instructions"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddSignOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createSignMutation.isPending} data-testid="button-submit-sign">
                          {createSignMutation.isPending ? "Creating..." : "Create Sign"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {signsLoading ? (
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : signs.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No signs yet. Add your first sign!
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Difficulty</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {signs.map((sign) => (
                        <TableRow key={sign.id}>
                          <TableCell className="font-medium">{sign.name}</TableCell>
                          <TableCell>
                            {categories.find((c) => c.id === sign.categoryId)?.name || "-"}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" size="sm">
                              {sign.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" data-testid={`button-edit-sign-${sign.id}`}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" data-testid={`button-delete-sign-${sign.id}`}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lessons">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Manage Lessons</CardTitle>
                  <CardDescription>Create and organize learning content</CardDescription>
                </div>
                <Dialog open={isAddLessonOpen} onOpenChange={setIsAddLessonOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2" data-testid="button-add-lesson">
                      <Plus className="h-4 w-4" />
                      Add Lesson
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Lesson</DialogTitle>
                      <DialogDescription>Create a new lesson module</DialogDescription>
                    </DialogHeader>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        createLessonMutation.mutate(newLesson);
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="lessonTitle">Title</Label>
                        <Input
                          id="lessonTitle"
                          value={newLesson.title}
                          onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                          required
                          data-testid="input-lesson-title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lessonDescription">Description</Label>
                        <Textarea
                          id="lessonDescription"
                          value={newLesson.description}
                          onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                          data-testid="input-lesson-description"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lessonCategory">Category</Label>
                        <select
                          id="lessonCategory"
                          value={newLesson.categoryId}
                          onChange={(e) => setNewLesson({ ...newLesson, categoryId: e.target.value })}
                          className="w-full rounded-md border bg-background px-3 py-2"
                          required
                          data-testid="select-lesson-category"
                        >
                          <option value="">Select category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="lessonDifficulty">Difficulty</Label>
                          <select
                            id="lessonDifficulty"
                            value={newLesson.difficulty}
                            onChange={(e) => setNewLesson({ ...newLesson, difficulty: e.target.value })}
                            className="w-full rounded-md border bg-background px-3 py-2"
                            data-testid="select-lesson-difficulty"
                          >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lessonDuration">Duration (min)</Label>
                          <Input
                            id="lessonDuration"
                            type="number"
                            value={newLesson.estimatedMinutes}
                            onChange={(e) =>
                              setNewLesson({ ...newLesson, estimatedMinutes: parseInt(e.target.value) || 10 })
                            }
                            data-testid="input-lesson-duration"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddLessonOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createLessonMutation.isPending} data-testid="button-submit-lesson">
                          {createLessonMutation.isPending ? "Creating..." : "Create Lesson"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {lessonsLoading ? (
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : lessons.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No lessons yet. Create your first lesson!
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Difficulty</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lessons.map((lesson) => (
                        <TableRow key={lesson.id}>
                          <TableCell className="font-medium">{lesson.title}</TableCell>
                          <TableCell>
                            {categories.find((c) => c.id === lesson.categoryId)?.name || "-"}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" size="sm">
                              {lesson.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell>{lesson.estimatedMinutes} min</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Manage Categories</CardTitle>
                  <CardDescription>Organize content into categories</CardDescription>
                </div>
                <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2" data-testid="button-add-category">
                      <Plus className="h-4 w-4" />
                      Add Category
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Category</DialogTitle>
                      <DialogDescription>Create a new content category</DialogDescription>
                    </DialogHeader>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        createCategoryMutation.mutate(newCategory);
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="categoryName">Name</Label>
                        <Input
                          id="categoryName"
                          value={newCategory.name}
                          onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                          required
                          data-testid="input-category-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="categoryDescription">Description</Label>
                        <Textarea
                          id="categoryDescription"
                          value={newCategory.description}
                          onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                          data-testid="input-category-description"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createCategoryMutation.isPending} data-testid="button-submit-category">
                          {createCategoryMutation.isPending ? "Creating..." : "Create Category"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {categoriesLoading ? (
                  <div className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : categories.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No categories yet. Create your first category!
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => (
                        <TableRow key={category.id}>
                          <TableCell className="font-medium">{category.name}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {category.description || "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage registered users</CardDescription>
              </CardHeader>
              <CardContent>
                {users.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No users registered yet.</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Username</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((u) => (
                        <TableRow key={u.id}>
                          <TableCell className="font-medium">{u.displayName || u.username}</TableCell>
                          <TableCell>{u.email}</TableCell>
                          <TableCell>
                            <Badge variant={u.role === "admin" ? "default" : "outline"} size="sm">
                              {u.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{u.level}</TableCell>
                          <TableCell>{u.totalPoints || 0}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
