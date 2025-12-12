import type {
  User, InsertUser,
  Category, InsertCategory,
  Sign, InsertSign,
  Lesson, InsertLesson,
  UserProgress, InsertUserProgress,
  Quiz, InsertQuiz,
  QuizQuestion, InsertQuizQuestion,
  QuizAttempt, InsertQuizAttempt,
  PracticeSession, InsertPracticeSession,
  ForumPost, InsertForumPost,
  ForumComment, InsertForumComment,
  Achievement, InsertAchievement,
  UserAchievement, InsertUserAchievement,
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Categories
  getCategory(id: string): Promise<Category | undefined>;
  getAllCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, updates: Partial<Category>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Signs
  getSign(id: string): Promise<Sign | undefined>;
  getAllSigns(): Promise<Sign[]>;
  getSignsByCategory(categoryId: string): Promise<Sign[]>;
  createSign(sign: InsertSign): Promise<Sign>;
  updateSign(id: string, updates: Partial<Sign>): Promise<Sign | undefined>;
  deleteSign(id: string): Promise<boolean>;

  // Lessons
  getLesson(id: string): Promise<Lesson | undefined>;
  getAllLessons(): Promise<Lesson[]>;
  getLessonsByCategory(categoryId: string): Promise<Lesson[]>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  updateLesson(id: string, updates: Partial<Lesson>): Promise<Lesson | undefined>;
  deleteLesson(id: string): Promise<boolean>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;

  // Quizzes
  getQuiz(id: string): Promise<Quiz | undefined>;
  getAllQuizzes(): Promise<Quiz[]>;
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
  updateQuiz(id: string, updates: Partial<Quiz>): Promise<Quiz | undefined>;
  deleteQuiz(id: string): Promise<boolean>;

  // Quiz Questions
  getQuizQuestions(quizId: string): Promise<QuizQuestion[]>;
  createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion>;
  updateQuizQuestion(id: string, updates: Partial<QuizQuestion>): Promise<QuizQuestion | undefined>;
  deleteQuizQuestion(id: string): Promise<boolean>;

  // Quiz Attempts
  getQuizAttempts(userId: string): Promise<QuizAttempt[]>;
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;

  // Practice Sessions
  getPracticeSessions(userId: string): Promise<PracticeSession[]>;
  createPracticeSession(session: InsertPracticeSession): Promise<PracticeSession>;

  // Forum Posts
  getForumPost(id: string): Promise<ForumPost | undefined>;
  getAllForumPosts(): Promise<ForumPost[]>;
  createForumPost(post: InsertForumPost): Promise<ForumPost>;
  updateForumPost(id: string, updates: Partial<ForumPost>): Promise<ForumPost | undefined>;
  deleteForumPost(id: string): Promise<boolean>;

  // Forum Comments
  getForumComments(postId: string): Promise<ForumComment[]>;
  createForumComment(comment: InsertForumComment): Promise<ForumComment>;
  deleteForumComment(id: string): Promise<boolean>;

  // Achievements
  getAchievement(id: string): Promise<Achievement | undefined>;
  getAllAchievements(): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;

  // User Achievements
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  createUserAchievement(userAchievement: InsertUserAchievement): Promise<UserAchievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private categories: Map<string, Category> = new Map();
  private signs: Map<string, Sign> = new Map();
  private lessons: Map<string, Lesson> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private quizzes: Map<string, Quiz> = new Map();
  private quizQuestions: Map<string, QuizQuestion> = new Map();
  private quizAttempts: Map<string, QuizAttempt> = new Map();
  private practiceSessions: Map<string, PracticeSession> = new Map();
  private forumPosts: Map<string, ForumPost> = new Map();
  private forumComments: Map<string, ForumComment> = new Map();
  private achievements: Map<string, Achievement> = new Map();
  private userAchievements: Map<string, UserAchievement> = new Map();

  constructor() {
    this.seedData();
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  private seedData() {
    // Create default admin user
    const adminId = this.generateId();
    this.users.set(adminId, {
      id: adminId,
      username: "admin",
      email: "admin@salonedeafsign.com",
      password: "admin123",
      displayName: "Admin",
      role: "admin",
      level: "advanced",
      totalPoints: 1000,
      currentStreak: 30,
      longestStreak: 45,
      lessonsCompleted: 25,
      signsLearned: 150,
      quizzesPassed: 10,
      avatarUrl: null,
      lastActiveDate: new Date().toISOString(),
    });

    // Create categories
    const categories = [
      { name: "Alphabet", description: "Learn the Sierra Leone sign language alphabet", iconName: "type", color: "#3B82F6" },
      { name: "Numbers", description: "Learn to sign numbers 0-100", iconName: "hash", color: "#10B981" },
      { name: "Greetings", description: "Common greetings and polite expressions", iconName: "hand", color: "#F59E0B" },
      { name: "Family", description: "Signs for family members and relationships", iconName: "users", color: "#8B5CF6" },
      { name: "Food & Drink", description: "Signs for food, drinks, and dining", iconName: "utensils", color: "#EF4444" },
      { name: "Daily Life", description: "Everyday activities and common phrases", iconName: "home", color: "#06B6D4" },
    ];

    const categoryIds: string[] = [];
    categories.forEach((cat, index) => {
      const id = this.generateId();
      categoryIds.push(id);
      this.categories.set(id, {
        id,
        name: cat.name,
        description: cat.description,
        iconName: cat.iconName,
        color: cat.color,
        orderIndex: index,
      });
    });

    // Create signs
    const signsData = [
      { name: "Hello", description: "A friendly greeting", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Wave your open hand from side to side at face level." },
      { name: "Thank You", description: "Express gratitude", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Touch your chin with your fingertips, then move your hand forward and down." },
      { name: "Please", description: "Polite request", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Rub your open palm in a circle on your chest." },
      { name: "Sorry", description: "Apologize or express regret", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Make a fist and rub it in a circle over your heart." },
      { name: "Yes", description: "Affirmative response", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Make a fist and nod it up and down like a head nodding yes." },
      { name: "No", description: "Negative response", categoryId: categoryIds[2], difficulty: "beginner", instructions: "Extend your index and middle fingers together and snap them together with your thumb." },
      { name: "A", description: "Letter A in sign alphabet", categoryId: categoryIds[0], difficulty: "beginner", instructions: "Make a fist with your thumb alongside the fingers." },
      { name: "B", description: "Letter B in sign alphabet", categoryId: categoryIds[0], difficulty: "beginner", instructions: "Hold your fingers straight up with thumb tucked across palm." },
      { name: "C", description: "Letter C in sign alphabet", categoryId: categoryIds[0], difficulty: "beginner", instructions: "Curve your hand to form a C shape." },
      { name: "Mother", description: "Sign for mother", categoryId: categoryIds[3], difficulty: "beginner", instructions: "Open hand with thumb on chin, fingers spread." },
      { name: "Father", description: "Sign for father", categoryId: categoryIds[3], difficulty: "beginner", instructions: "Open hand with thumb on forehead, fingers spread." },
      { name: "One", description: "Number 1", categoryId: categoryIds[1], difficulty: "beginner", instructions: "Hold up your index finger." },
      { name: "Two", description: "Number 2", categoryId: categoryIds[1], difficulty: "beginner", instructions: "Hold up your index and middle fingers." },
      { name: "Three", description: "Number 3", categoryId: categoryIds[1], difficulty: "beginner", instructions: "Hold up your thumb, index, and middle fingers." },
      { name: "Water", description: "Sign for water", categoryId: categoryIds[4], difficulty: "beginner", instructions: "Make a W with three fingers and tap your chin twice." },
      { name: "Food", description: "Sign for food or eat", categoryId: categoryIds[4], difficulty: "beginner", instructions: "Bring flattened O hand to mouth repeatedly." },
    ];

    signsData.forEach((sign) => {
      const id = this.generateId();
      this.signs.set(id, {
        id,
        name: sign.name,
        description: sign.description,
        categoryId: sign.categoryId,
        difficulty: sign.difficulty,
        instructions: sign.instructions,
        videoUrl: null,
        thumbnailUrl: null,
        tips: null,
        relatedSigns: null,
      });
    });

    // Create lessons
    const lessonsData = [
      { title: "Getting Started with Sign Language", description: "Learn the basics of sign language and why it matters.", categoryId: categoryIds[2], difficulty: "beginner", estimatedMinutes: 10 },
      { title: "The Alphabet A-I", description: "Master the first nine letters of the sign alphabet.", categoryId: categoryIds[0], difficulty: "beginner", estimatedMinutes: 15 },
      { title: "Basic Greetings", description: "Learn to say hello, goodbye, and other common greetings.", categoryId: categoryIds[2], difficulty: "beginner", estimatedMinutes: 12 },
      { title: "Numbers 1-10", description: "Count from 1 to 10 in sign language.", categoryId: categoryIds[1], difficulty: "beginner", estimatedMinutes: 10 },
      { title: "Family Members", description: "Learn signs for mother, father, and other family members.", categoryId: categoryIds[3], difficulty: "beginner", estimatedMinutes: 15 },
      { title: "Common Phrases", description: "Essential everyday phrases to get by.", categoryId: categoryIds[5], difficulty: "intermediate", estimatedMinutes: 20 },
    ];

    lessonsData.forEach((lesson, index) => {
      const id = this.generateId();
      this.lessons.set(id, {
        id,
        title: lesson.title,
        description: lesson.description,
        categoryId: lesson.categoryId,
        difficulty: lesson.difficulty,
        estimatedMinutes: lesson.estimatedMinutes,
        orderIndex: index,
        signIds: null,
        videoUrl: null,
        thumbnailUrl: null,
      });
    });

    // Create quizzes
    const quizzesData = [
      { title: "Alphabet Basics Quiz", description: "Test your knowledge of the sign alphabet.", categoryId: categoryIds[0], difficulty: "beginner", passingScore: 70 },
      { title: "Greetings Quiz", description: "How well do you know greeting signs?", categoryId: categoryIds[2], difficulty: "beginner", passingScore: 70 },
      { title: "Numbers Quiz", description: "Test your number signing skills.", categoryId: categoryIds[1], difficulty: "beginner", passingScore: 70 },
    ];

    const quizIds: string[] = [];
    quizzesData.forEach((quiz) => {
      const id = this.generateId();
      quizIds.push(id);
      this.quizzes.set(id, {
        id,
        title: quiz.title,
        description: quiz.description,
        categoryId: quiz.categoryId,
        lessonId: null,
        difficulty: quiz.difficulty,
        passingScore: quiz.passingScore,
      });
    });

    // Create quiz questions
    const questionsData = [
      { quizId: quizIds[0], questionText: "Which hand shape represents the letter 'A'?", options: ["Fist with thumb alongside", "Open palm", "Closed fist", "Peace sign"], correctAnswer: "Fist with thumb alongside", points: 10 },
      { quizId: quizIds[0], questionText: "How do you sign the letter 'C'?", options: ["Curved hand forming C", "Closed fist", "Finger pointing up", "Flat hand"], correctAnswer: "Curved hand forming C", points: 10 },
      { quizId: quizIds[1], questionText: "How do you sign 'Hello'?", options: ["Wave your hand", "Thumbs up", "Point forward", "Close your eyes"], correctAnswer: "Wave your hand", points: 10 },
      { quizId: quizIds[1], questionText: "What motion is used for 'Thank You'?", options: ["Touch chin then move forward", "Wave goodbye", "Clap hands", "Point to chest"], correctAnswer: "Touch chin then move forward", points: 10 },
      { quizId: quizIds[2], questionText: "How do you sign the number 2?", options: ["Index and middle fingers up", "Two fists", "Open palm", "Thumbs up twice"], correctAnswer: "Index and middle fingers up", points: 10 },
    ];

    questionsData.forEach((q, index) => {
      const id = this.generateId();
      this.quizQuestions.set(id, {
        id,
        quizId: q.quizId,
        questionType: "multiple_choice",
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        points: q.points,
        orderIndex: index,
        signId: null,
        videoUrl: null,
      });
    });

    // Create some forum posts
    const forumPostsData = [
      { title: "Tips for beginners learning sign language", content: "I've been learning for 3 months and wanted to share some tips that helped me...", category: "tips", userId: adminId },
      { title: "Question about regional sign variations", content: "Do signs differ between Freetown and other regions?", category: "questions", userId: adminId },
      { title: "Just passed my first quiz!", content: "So excited to share that I scored 90% on the greetings quiz!", category: "showcase", userId: adminId },
    ];

    forumPostsData.forEach((post) => {
      const id = this.generateId();
      this.forumPosts.set(id, {
        id,
        userId: post.userId,
        title: post.title,
        content: post.content,
        category: post.category,
        likes: Math.floor(Math.random() * 20),
        createdAt: new Date().toISOString(),
        updatedAt: null,
      });
    });

    // Create achievements
    const achievementsData = [
      { name: "First Sign", description: "Learn your first sign", iconName: "hand", points: 50 },
      { name: "Week Warrior", description: "Maintain a 7-day streak", iconName: "flame", points: 100 },
      { name: "Lesson Master", description: "Complete 10 lessons", iconName: "book-open", points: 200 },
      { name: "Quiz Champion", description: "Pass 5 quizzes", iconName: "trophy", points: 150 },
      { name: "Community Member", description: "Create your first forum post", iconName: "message-square", points: 75 },
    ];

    achievementsData.forEach((achievement) => {
      const id = this.generateId();
      this.achievements.set(id, {
        id,
        name: achievement.name,
        description: achievement.description,
        iconName: achievement.iconName,
        points: achievement.points,
        requirement: null,
      });
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((u) => u.email === email);
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = this.generateId();
    const newUser: User = {
      id,
      username: user.username,
      email: user.email,
      password: user.password,
      displayName: user.displayName || null,
      avatarUrl: user.avatarUrl || null,
      role: user.role || "user",
      level: "beginner",
      totalPoints: 0,
      currentStreak: 0,
      longestStreak: 0,
      lessonsCompleted: 0,
      signsLearned: 0,
      quizzesPassed: 0,
      lastActiveDate: new Date().toISOString(),
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Categories
  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values()).sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = this.generateId();
    const newCategory: Category = {
      id,
      name: category.name,
      description: category.description || null,
      iconName: category.iconName || null,
      color: category.color || null,
      orderIndex: category.orderIndex || 0,
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;
    const updated = { ...category, ...updates };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Signs
  async getSign(id: string): Promise<Sign | undefined> {
    return this.signs.get(id);
  }

  async getAllSigns(): Promise<Sign[]> {
    return Array.from(this.signs.values());
  }

  async getSignsByCategory(categoryId: string): Promise<Sign[]> {
    return Array.from(this.signs.values()).filter((s) => s.categoryId === categoryId);
  }

  async createSign(sign: InsertSign): Promise<Sign> {
    const id = this.generateId();
    const newSign: Sign = {
      id,
      name: sign.name,
      description: sign.description || null,
      categoryId: sign.categoryId,
      difficulty: sign.difficulty || "beginner",
      videoUrl: sign.videoUrl || null,
      thumbnailUrl: sign.thumbnailUrl || null,
      instructions: sign.instructions || null,
      tips: sign.tips || null,
      relatedSigns: null,
    };
    this.signs.set(id, newSign);
    return newSign;
  }

  async updateSign(id: string, updates: Partial<Sign>): Promise<Sign | undefined> {
    const sign = this.signs.get(id);
    if (!sign) return undefined;
    const updated = { ...sign, ...updates };
    this.signs.set(id, updated);
    return updated;
  }

  async deleteSign(id: string): Promise<boolean> {
    return this.signs.delete(id);
  }

  // Lessons
  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async getAllLessons(): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
  }

  async getLessonsByCategory(categoryId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).filter((l) => l.categoryId === categoryId);
  }

  async createLesson(lesson: InsertLesson): Promise<Lesson> {
    const id = this.generateId();
    const newLesson: Lesson = {
      id,
      title: lesson.title,
      description: lesson.description || null,
      categoryId: lesson.categoryId,
      difficulty: lesson.difficulty || "beginner",
      orderIndex: lesson.orderIndex || 0,
      estimatedMinutes: lesson.estimatedMinutes || 10,
      signIds: null,
      videoUrl: lesson.videoUrl || null,
      thumbnailUrl: lesson.thumbnailUrl || null,
    };
    this.lessons.set(id, newLesson);
    return newLesson;
  }

  async updateLesson(id: string, updates: Partial<Lesson>): Promise<Lesson | undefined> {
    const lesson = this.lessons.get(id);
    if (!lesson) return undefined;
    const updated = { ...lesson, ...updates };
    this.lessons.set(id, updated);
    return updated;
  }

  async deleteLesson(id: string): Promise<boolean> {
    return this.lessons.delete(id);
  }

  // User Progress
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter((p) => p.userId === userId);
  }

  async createUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const id = this.generateId();
    const newProgress: UserProgress = {
      id,
      userId: progress.userId,
      lessonId: progress.lessonId,
      completed: progress.completed || false,
      completedAt: progress.completedAt || null,
      score: progress.score || 0,
      timeSpentMinutes: progress.timeSpentMinutes || 0,
    };
    this.userProgress.set(id, newProgress);
    return newProgress;
  }

  async updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const progress = this.userProgress.get(id);
    if (!progress) return undefined;
    const updated = { ...progress, ...updates };
    this.userProgress.set(id, updated);
    return updated;
  }

  // Quizzes
  async getQuiz(id: string): Promise<Quiz | undefined> {
    return this.quizzes.get(id);
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    return Array.from(this.quizzes.values());
  }

  async createQuiz(quiz: InsertQuiz): Promise<Quiz> {
    const id = this.generateId();
    const newQuiz: Quiz = {
      id,
      title: quiz.title,
      description: quiz.description || null,
      lessonId: quiz.lessonId || null,
      categoryId: quiz.categoryId || null,
      difficulty: quiz.difficulty || "beginner",
      passingScore: quiz.passingScore || 70,
    };
    this.quizzes.set(id, newQuiz);
    return newQuiz;
  }

  async updateQuiz(id: string, updates: Partial<Quiz>): Promise<Quiz | undefined> {
    const quiz = this.quizzes.get(id);
    if (!quiz) return undefined;
    const updated = { ...quiz, ...updates };
    this.quizzes.set(id, updated);
    return updated;
  }

  async deleteQuiz(id: string): Promise<boolean> {
    return this.quizzes.delete(id);
  }

  // Quiz Questions
  async getQuizQuestions(quizId: string): Promise<QuizQuestion[]> {
    return Array.from(this.quizQuestions.values())
      .filter((q) => q.quizId === quizId)
      .sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
  }

  async createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion> {
    const id = this.generateId();
    const newQuestion: QuizQuestion = {
      id,
      quizId: question.quizId,
      questionType: question.questionType || "multiple_choice",
      questionText: question.questionText,
      signId: question.signId || null,
      videoUrl: question.videoUrl || null,
      options: question.options || null,
      correctAnswer: question.correctAnswer,
      points: question.points || 10,
      orderIndex: question.orderIndex || 0,
    };
    this.quizQuestions.set(id, newQuestion);
    return newQuestion;
  }

  async updateQuizQuestion(id: string, updates: Partial<QuizQuestion>): Promise<QuizQuestion | undefined> {
    const question = this.quizQuestions.get(id);
    if (!question) return undefined;
    const updated = { ...question, ...updates };
    this.quizQuestions.set(id, updated);
    return updated;
  }

  async deleteQuizQuestion(id: string): Promise<boolean> {
    return this.quizQuestions.delete(id);
  }

  // Quiz Attempts
  async getQuizAttempts(userId: string): Promise<QuizAttempt[]> {
    return Array.from(this.quizAttempts.values()).filter((a) => a.userId === userId);
  }

  async createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const id = this.generateId();
    const newAttempt: QuizAttempt = {
      id,
      userId: attempt.userId,
      quizId: attempt.quizId,
      score: attempt.score || 0,
      totalPoints: attempt.totalPoints || 0,
      passed: attempt.passed || false,
      completedAt: attempt.completedAt || new Date().toISOString(),
      answers: attempt.answers || null,
    };
    this.quizAttempts.set(id, newAttempt);
    return newAttempt;
  }

  // Practice Sessions
  async getPracticeSessions(userId: string): Promise<PracticeSession[]> {
    return Array.from(this.practiceSessions.values()).filter((s) => s.userId === userId);
  }

  async createPracticeSession(session: InsertPracticeSession): Promise<PracticeSession> {
    const id = this.generateId();
    const newSession: PracticeSession = {
      id,
      userId: session.userId,
      signId: session.signId,
      videoUrl: session.videoUrl || null,
      accuracyScore: session.accuracyScore || null,
      feedback: session.feedback || null,
      completedAt: session.completedAt || new Date().toISOString(),
    };
    this.practiceSessions.set(id, newSession);
    return newSession;
  }

  // Forum Posts
  async getForumPost(id: string): Promise<ForumPost | undefined> {
    return this.forumPosts.get(id);
  }

  async getAllForumPosts(): Promise<ForumPost[]> {
    return Array.from(this.forumPosts.values()).sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async createForumPost(post: InsertForumPost): Promise<ForumPost> {
    const id = this.generateId();
    const newPost: ForumPost = {
      id,
      userId: post.userId,
      title: post.title,
      content: post.content,
      category: post.category || "general",
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    this.forumPosts.set(id, newPost);
    return newPost;
  }

  async updateForumPost(id: string, updates: Partial<ForumPost>): Promise<ForumPost | undefined> {
    const post = this.forumPosts.get(id);
    if (!post) return undefined;
    const updated = { ...post, ...updates, updatedAt: new Date().toISOString() };
    this.forumPosts.set(id, updated);
    return updated;
  }

  async deleteForumPost(id: string): Promise<boolean> {
    return this.forumPosts.delete(id);
  }

  // Forum Comments
  async getForumComments(postId: string): Promise<ForumComment[]> {
    return Array.from(this.forumComments.values())
      .filter((c) => c.postId === postId)
      .sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
  }

  async createForumComment(comment: InsertForumComment): Promise<ForumComment> {
    const id = this.generateId();
    const newComment: ForumComment = {
      id,
      postId: comment.postId,
      userId: comment.userId,
      content: comment.content,
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    this.forumComments.set(id, newComment);
    return newComment;
  }

  async deleteForumComment(id: string): Promise<boolean> {
    return this.forumComments.delete(id);
  }

  // Achievements
  async getAchievement(id: string): Promise<Achievement | undefined> {
    return this.achievements.get(id);
  }

  async getAllAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const id = this.generateId();
    const newAchievement: Achievement = {
      id,
      name: achievement.name,
      description: achievement.description || null,
      iconName: achievement.iconName || null,
      requirement: achievement.requirement || null,
      points: achievement.points || 100,
    };
    this.achievements.set(id, newAchievement);
    return newAchievement;
  }

  // User Achievements
  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return Array.from(this.userAchievements.values()).filter((a) => a.userId === userId);
  }

  async createUserAchievement(userAchievement: InsertUserAchievement): Promise<UserAchievement> {
    const id = this.generateId();
    const newUserAchievement: UserAchievement = {
      id,
      userId: userAchievement.userId,
      achievementId: userAchievement.achievementId,
      earnedAt: userAchievement.earnedAt || new Date().toISOString(),
    };
    this.userAchievements.set(id, newUserAchievement);
    return newUserAchievement;
  }
}

import { DatabaseStorage } from "./db-storage";

const USE_DATABASE = process.env.DATABASE_URL ? true : false;

export const storage: IStorage = USE_DATABASE ? new DatabaseStorage() : new MemStorage();
