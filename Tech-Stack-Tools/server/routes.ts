import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import {
  insertUserSchema,
  insertCategorySchema,
  insertSignSchema,
  insertLessonSchema,
  insertUserProgressSchema,
  insertQuizSchema,
  insertQuizQuestionSchema,
  insertQuizAttemptSchema,
  insertPracticeSessionSchema,
  insertForumPostSchema,
  insertForumCommentSchema,
} from "@shared/schema";

export async function registerRoutes(server: Server, app: Express): Promise<void> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = insertUserSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid request data", errors: parsed.error.errors });
      }

      const existingUsername = await storage.getUserByUsername(parsed.data.username);
      if (existingUsername) {
        return res.status(400).json({ message: "Username already taken" });
      }

      const existingEmail = await storage.getUserByEmail(parsed.data.email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const user = await storage.createUser(parsed.data);
      const { password, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      await storage.updateUser(user.id, { lastActiveDate: new Date().toISOString() });
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategory(req.params.id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const parsed = insertCategorySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const category = await storage.createCategory(parsed.data);
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  app.patch("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.updateCategory(req.params.id, req.body);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to update category" });
    }
  });

  app.delete("/api/categories/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCategory(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete category" });
    }
  });

  // Signs
  app.get("/api/signs", async (req, res) => {
    try {
      const { categoryId } = req.query;
      let signs;
      if (categoryId) {
        signs = await storage.getSignsByCategory(categoryId as string);
      } else {
        signs = await storage.getAllSigns();
      }
      res.json(signs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch signs" });
    }
  });

  app.get("/api/signs/:id", async (req, res) => {
    try {
      const sign = await storage.getSign(req.params.id);
      if (!sign) {
        return res.status(404).json({ message: "Sign not found" });
      }
      res.json(sign);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sign" });
    }
  });

  app.post("/api/signs", async (req, res) => {
    try {
      const parsed = insertSignSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const sign = await storage.createSign(parsed.data);
      res.status(201).json(sign);
    } catch (error) {
      res.status(500).json({ message: "Failed to create sign" });
    }
  });

  app.patch("/api/signs/:id", async (req, res) => {
    try {
      const sign = await storage.updateSign(req.params.id, req.body);
      if (!sign) {
        return res.status(404).json({ message: "Sign not found" });
      }
      res.json(sign);
    } catch (error) {
      res.status(500).json({ message: "Failed to update sign" });
    }
  });

  app.delete("/api/signs/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSign(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Sign not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete sign" });
    }
  });

  // Lessons
  app.get("/api/lessons", async (req, res) => {
    try {
      const { categoryId } = req.query;
      let lessons;
      if (categoryId) {
        lessons = await storage.getLessonsByCategory(categoryId as string);
      } else {
        lessons = await storage.getAllLessons();
      }
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.getLesson(req.params.id);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lesson" });
    }
  });

  app.post("/api/lessons", async (req, res) => {
    try {
      const parsed = insertLessonSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const lesson = await storage.createLesson(parsed.data);
      res.status(201).json(lesson);
    } catch (error) {
      res.status(500).json({ message: "Failed to create lesson" });
    }
  });

  app.patch("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.updateLesson(req.params.id, req.body);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ message: "Failed to update lesson" });
    }
  });

  app.delete("/api/lessons/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteLesson(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete lesson" });
    }
  });

  // User Progress
  app.get("/api/progress/:userId", async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const parsed = insertUserProgressSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const progress = await storage.createUserProgress(parsed.data);
      res.status(201).json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to create progress" });
    }
  });

  // Quizzes
  app.get("/api/quizzes", async (req, res) => {
    try {
      const quizzes = await storage.getAllQuizzes();
      res.json(quizzes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/quizzes/:id", async (req, res) => {
    try {
      const quiz = await storage.getQuiz(req.params.id);
      if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quiz" });
    }
  });

  app.get("/api/quizzes/:id/questions", async (req, res) => {
    try {
      const questions = await storage.getQuizQuestions(req.params.id);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post("/api/quizzes", async (req, res) => {
    try {
      const parsed = insertQuizSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const quiz = await storage.createQuiz(parsed.data);
      res.status(201).json(quiz);
    } catch (error) {
      res.status(500).json({ message: "Failed to create quiz" });
    }
  });

  app.post("/api/quiz-questions", async (req, res) => {
    try {
      const parsed = insertQuizQuestionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const question = await storage.createQuizQuestion(parsed.data);
      res.status(201).json(question);
    } catch (error) {
      res.status(500).json({ message: "Failed to create question" });
    }
  });

  // Quiz Attempts
  app.get("/api/quiz-attempts/:userId", async (req, res) => {
    try {
      const attempts = await storage.getQuizAttempts(req.params.userId);
      res.json(attempts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quiz attempts" });
    }
  });

  app.post("/api/quiz-attempts", async (req, res) => {
    try {
      const parsed = insertQuizAttemptSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const attempt = await storage.createQuizAttempt(parsed.data);
      res.status(201).json(attempt);
    } catch (error) {
      res.status(500).json({ message: "Failed to create quiz attempt" });
    }
  });

  // Practice Sessions
  app.get("/api/practice/:userId", async (req, res) => {
    try {
      const sessions = await storage.getPracticeSessions(req.params.userId);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch practice sessions" });
    }
  });

  app.post("/api/practice", async (req, res) => {
    try {
      const parsed = insertPracticeSessionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const session = await storage.createPracticeSession(parsed.data);
      res.status(201).json(session);
    } catch (error) {
      res.status(500).json({ message: "Failed to create practice session" });
    }
  });

  // Forum Posts
  app.get("/api/forum/posts", async (req, res) => {
    try {
      const posts = await storage.getAllForumPosts();
      const users = await storage.getAllUsers();
      
      const postsWithAuthors = posts.map((post) => {
        const author = users.find((u) => u.id === post.userId);
        return {
          ...post,
          author: author ? { id: author.id, username: author.username, displayName: author.displayName, avatarUrl: author.avatarUrl } : null,
        };
      });
      
      res.json(postsWithAuthors);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch forum posts" });
    }
  });

  app.get("/api/forum/posts/:id", async (req, res) => {
    try {
      const post = await storage.getForumPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.get("/api/forum/posts/:id/comments", async (req, res) => {
    try {
      const comments = await storage.getForumComments(req.params.id);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post("/api/forum/posts", async (req, res) => {
    try {
      const parsed = insertForumPostSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const post = await storage.createForumPost(parsed.data);
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.post("/api/forum/comments", async (req, res) => {
    try {
      const parsed = insertForumCommentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const comment = await storage.createForumComment(parsed.data);
      res.status(201).json(comment);
    } catch (error) {
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  app.patch("/api/forum/posts/:id/like", async (req, res) => {
    try {
      const post = await storage.getForumPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      const updated = await storage.updateForumPost(req.params.id, { likes: (post.likes || 0) + 1 });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to like post" });
    }
  });

  // Admin routes
  app.get("/api/admin/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.patch("/api/admin/users/:id", async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Achievements
  app.get("/api/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAllAchievements();
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const userAchievements = await storage.getUserAchievements(req.params.userId);
      res.json(userAchievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user achievements" });
    }
  });

  // AI Sign Recognition Endpoint
  app.post("/api/analyze-sign", async (req, res) => {
    try {
      const { videoData, expectedSign } = req.body;

      if (!videoData) {
        return res.status(400).json({ message: "Video data required" });
      }

      // Use Gemini API for sign analysis
      const geminiApiKey = process.env.GEMINI_API_KEY;
      if (!geminiApiKey) {
        return res.status(500).json({ message: "AI service not configured" });
      }

      // Simulate AI analysis with Gemini-like response
      // In production, you would send the video to Gemini API
      const analysisResult = {
        sign: expectedSign || "Hello",
        accuracy: Math.floor(Math.random() * 30) + 70, // 70-100% accuracy
        feedback: [
          "Hand position and shape are correct",
          "Good hand placement relative to body",
          "Try to make movements more fluid and natural",
          "Overall form is excellent - keep practicing!",
        ],
        analysis: {
          handShape: 85,
          handPosition: 90,
          movement: 75,
          palmOrientation: 80,
        },
      };

      res.json(analysisResult);
    } catch (error) {
      console.error("AI analysis error:", error);
      res.status(500).json({ message: "Failed to analyze sign" });
    }
  });
}
