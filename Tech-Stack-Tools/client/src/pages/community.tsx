import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Label } from "@/components/ui/label";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  MessageSquare,
  Heart,
  MessageCircle,
  Plus,
  Search,
  TrendingUp,
  Clock,
  Users,
  Lightbulb,
  HelpCircle,
  Share2,
} from "lucide-react";
import type { ForumPost, User } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

type PostWithAuthor = ForumPost & { author?: User };

export default function Community() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "general",
  });

  const { data: posts = [], isLoading: postsLoading } = useQuery<PostWithAuthor[]>({
    queryKey: ["/api/forum/posts"],
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: typeof newPost) => {
      return apiRequest("POST", "/api/forum/posts", {
        ...postData,
        userId: user?.id,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/posts"] });
      setIsNewPostOpen(false);
      setNewPost({ title: "", content: "", category: "general" });
      toast({
        title: "Post created!",
        description: "Your post has been published to the community.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: "all", label: "All Posts", icon: MessageSquare },
    { id: "general", label: "General", icon: MessageCircle },
    { id: "questions", label: "Questions", icon: HelpCircle },
    { id: "tips", label: "Tips & Tricks", icon: Lightbulb },
    { id: "showcase", label: "Showcase", icon: Share2 },
  ];

  const getCategoryIcon = (category: string) => {
    const cat = categories.find((c) => c.id === category);
    return cat?.icon || MessageCircle;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "questions":
        return "bg-chart-1/10 text-chart-1";
      case "tips":
        return "bg-chart-2/10 text-chart-2";
      case "showcase":
        return "bg-chart-4/10 text-chart-4";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to create a post.",
        variant: "destructive",
      });
      return;
    }
    createPostMutation.mutate(newPost);
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold mb-2">Community Forum</h1>
            <p className="text-muted-foreground">
              Connect with fellow learners, ask questions, and share your progress
            </p>
          </div>

          <Dialog open={isNewPostOpen} onOpenChange={setIsNewPostOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2" data-testid="button-new-post">
                <Plus className="h-4 w-4" />
                New Post
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="font-serif">Create a Post</DialogTitle>
                <DialogDescription>
                  Share with the community. Be respectful and helpful.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmitPost} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="What's your post about?"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    required
                    data-testid="input-post-title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    data-testid="select-post-category"
                  >
                    <option value="general">General</option>
                    <option value="questions">Questions</option>
                    <option value="tips">Tips & Tricks</option>
                    <option value="showcase">Showcase</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    placeholder="Share your thoughts..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows={5}
                    required
                    data-testid="input-post-content"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsNewPostOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createPostMutation.isPending}
                    data-testid="button-submit-post"
                  >
                    {createPostMutation.isPending ? "Posting..." : "Post"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "hover-elevate"
                      }`}
                      data-testid={`category-${category.id}`}
                    >
                      <category.icon className="h-4 w-4" />
                      {category.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Posts</span>
                  <span className="font-semibold">{posts.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Members</span>
                  <span className="font-semibold">1,234</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Online Now</span>
                  <span className="font-semibold text-chart-2">42</span>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-posts"
                />
              </div>
            </div>

            {postsLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="flex-1">
                          <Skeleton className="h-5 w-3/4 mb-2" />
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-1/2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <MessageSquare className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-serif text-2xl font-semibold mb-2">No Posts Found</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery
                      ? "No posts match your search. Try different keywords."
                      : "Be the first to start a conversation!"}
                  </p>
                  <Button
                    onClick={() => setIsNewPostOpen(true)}
                    className="gap-2"
                    data-testid="button-create-first-post"
                  >
                    <Plus className="h-4 w-4" />
                    Create a Post
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredPosts.map((post) => {
                  const CategoryIcon = getCategoryIcon(post.category || "general");
                  return (
                    <Card key={post.id} className="hover-elevate cursor-pointer" data-testid={`post-${post.id}`}>
                      <CardContent className="pt-6">
                        <div className="flex gap-4">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={post.author?.avatarUrl || undefined} />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {(post.author?.displayName || post.author?.username || "U")
                                .slice(0, 2)
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                                {post.title}
                              </h3>
                              <Badge className={getCategoryColor(post.category || "general")} size="sm">
                                <CategoryIcon className="h-3 w-3 mr-1" />
                                {post.category}
                              </Badge>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                              <span className="font-medium text-foreground">
                                {post.author?.displayName || post.author?.username || "Anonymous"}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {post.createdAt
                                  ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })
                                  : "Recently"}
                              </span>
                            </div>

                            <p className="text-muted-foreground line-clamp-2 mb-3">
                              {post.content}
                            </p>

                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <button className="flex items-center gap-1 hover:text-chart-5 transition-colors">
                                <Heart className="h-4 w-4" />
                                {post.likes || 0}
                              </button>
                              <button className="flex items-center gap-1 hover:text-primary transition-colors">
                                <MessageCircle className="h-4 w-4" />
                                Reply
                              </button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
