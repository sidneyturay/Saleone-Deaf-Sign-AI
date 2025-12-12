import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  Play,
  BookOpen,
  Filter,
  Grid3X3,
  List,
  Hand,
  ChevronRight,
} from "lucide-react";
import type { Sign, Category } from "@shared/schema";
import { Link } from "wouter";

export default function Dictionary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: signs = [], isLoading: signsLoading } = useQuery<Sign[]>({
    queryKey: ["/api/signs"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || "General";
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-chart-2/10 text-chart-2";
      case "intermediate":
        return "bg-chart-3/10 text-chart-3";
      case "advanced":
        return "bg-chart-5/10 text-chart-5";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const filteredSigns = useMemo(() => {
    return signs.filter((sign) => {
      if (!searchQuery) return true;
      
      // Split search query into individual words for broader matching
      const searchWords = searchQuery.toLowerCase().trim().split(/\s+/);
      const categoryName = getCategoryName(sign.categoryId).toLowerCase();
      
      // Check if any search word matches any sign attribute
      const matchesSearch = searchWords.some(word => {
        if (!word) return false;
        
        return (
          sign.name.toLowerCase().includes(word) ||
          sign.description?.toLowerCase().includes(word) ||
          categoryName.includes(word) ||
          sign.tips?.toLowerCase().includes(word) ||
          sign.instructions?.toLowerCase().includes(word) ||
          sign.relatedSigns?.some(related => related?.toLowerCase().includes(word))
        );
      });
      
      const matchesCategory =
        selectedCategory === "all" || sign.categoryId === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "all" || sign.difficulty === selectedDifficulty;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [signs, searchQuery, selectedCategory, selectedDifficulty, categories]);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold mb-2">Sign Dictionary</h1>
          <p className="text-muted-foreground">
            Browse and search our comprehensive collection of Sierra Leone signs
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                      data-testid="select-category"
                    >
                      <option value="all">All Categories</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Difficulty</label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                      data-testid="select-difficulty"
                    >
                      <option value="all">All Levels</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hidden lg:block">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Quick Jump</h3>
                <div className="grid grid-cols-6 gap-1">
                  {alphabet.map((letter) => (
                    <Button
                      key={letter}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => setSearchQuery(letter)}
                      data-testid={`letter-${letter}`}
                    >
                      {letter}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search signs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-signs"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  data-testid="button-view-grid"
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  data-testid="button-view-list"
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Showing {filteredSigns.length} of {signs.length} signs
              </p>
            </div>

            {signsLoading ? (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}>
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <Skeleton className="h-40 w-full mb-4" />
                      <Skeleton className="h-5 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredSigns.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Hand className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-semibold text-lg mb-2">No signs found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search or filters
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedDifficulty("all");
                    }}
                    data-testid="button-clear-filters"
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSigns.map((sign) => (
                  <Link key={sign.id} href={`/dictionary/${sign.id}`}>
                    <Card className="h-full hover-elevate cursor-pointer group" data-testid={`sign-card-${sign.id}`}>
                      <CardContent className="pt-6">
                        <div className="aspect-video bg-muted rounded-md mb-4 flex items-center justify-center relative overflow-hidden">
                          {sign.thumbnailUrl ? (
                            <img
                              src={sign.thumbnailUrl}
                              alt={sign.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Hand className="h-12 w-12 text-muted-foreground" />
                          )}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Play className="h-12 w-12 text-white" />
                          </div>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold mb-1">{sign.name}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {sign.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <Badge variant="outline">
                            {getCategoryName(sign.categoryId)}
                          </Badge>
                          <Badge className={getDifficultyColor(sign.difficulty || "beginner")}>
                            {sign.difficulty}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredSigns.map((sign) => (
                  <Link key={sign.id} href={`/dictionary/${sign.id}`}>
                    <Card className="hover-elevate cursor-pointer" data-testid={`sign-list-${sign.id}`}>
                      <CardContent className="py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                            {sign.thumbnailUrl ? (
                              <img
                                src={sign.thumbnailUrl}
                                alt={sign.name}
                                className="w-full h-full object-cover rounded-md"
                              />
                            ) : (
                              <Hand className="h-6 w-6 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold">{sign.name}</h3>
                            <p className="text-sm text-muted-foreground truncate">
                              {sign.description}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline">
                                {getCategoryName(sign.categoryId)}
                              </Badge>
                              <Badge className={getDifficultyColor(sign.difficulty || "beginner")}>
                                {sign.difficulty}
                              </Badge>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
