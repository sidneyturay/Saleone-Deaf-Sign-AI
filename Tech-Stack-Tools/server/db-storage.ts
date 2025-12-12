import { eq } from "drizzle-orm";
import { db } from "./db";
import type { IStorage } from "./storage";
import {
  users,
  categories,
  signs,
  lessons,
  userProgress,
  quizzes,
  quizQuestions,
  quizAttempts,
  practiceSessions,
  forumPosts,
  forumComments,
  achievements,
  userAchievements,
  type User,
  type InsertUser,
  type Category,
  type InsertCategory,
  type Sign,
  type InsertSign,
  type Lesson,
  type InsertLesson,
  type UserProgress,
  type InsertUserProgress,
  type Quiz,
  type InsertQuiz,
  type QuizQuestion,
  type InsertQuizQuestion,
  type QuizAttempt,
  type InsertQuizAttempt,
  type PracticeSession,
  type InsertPracticeSession,
  type ForumPost,
  type InsertForumPost,
  type ForumComment,
  type InsertForumComment,
  type Achievement,
  type InsertAchievement,
  type UserAchievement,
  type InsertUserAchievement,
} from "@shared/schema";

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values({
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
    }).returning();
    return newUser;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [updated] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async getAllCategories(): Promise<Category[]> {
    return db.select().from(categories);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values({
      name: category.name,
      description: category.description || null,
      iconName: category.iconName || null,
      color: category.color || null,
      orderIndex: category.orderIndex || 0,
    }).returning();
    return newCategory;
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category | undefined> {
    const [updated] = await db.update(categories).set(updates).where(eq(categories.id, id)).returning();
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    const result = await db.delete(categories).where(eq(categories.id, id)).returning();
    return result.length > 0;
  }

  async getSign(id: string): Promise<Sign | undefined> {
    const [sign] = await db.select().from(signs).where(eq(signs.id, id));
    return sign;
  }

  async getAllSigns(): Promise<Sign[]> {
    return db.select().from(signs);
  }

  async getSignsByCategory(categoryId: string): Promise<Sign[]> {
    return db.select().from(signs).where(eq(signs.categoryId, categoryId));
  }

  async createSign(sign: InsertSign): Promise<Sign> {
    const [newSign] = await db.insert(signs).values({
      name: sign.name,
      description: sign.description || null,
      categoryId: sign.categoryId,
      difficulty: sign.difficulty || "beginner",
      videoUrl: sign.videoUrl || null,
      thumbnailUrl: sign.thumbnailUrl || null,
      instructions: sign.instructions || null,
      tips: sign.tips || null,
    }).returning();
    return newSign;
  }

  async updateSign(id: string, updates: Partial<Sign>): Promise<Sign | undefined> {
    const [updated] = await db.update(signs).set(updates).where(eq(signs.id, id)).returning();
    return updated;
  }

  async deleteSign(id: string): Promise<boolean> {
    const result = await db.delete(signs).where(eq(signs.id, id)).returning();
    return result.length > 0;
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id));
    return lesson;
  }

  async getAllLessons(): Promise<Lesson[]> {
    return db.select().from(lessons);
  }

  async getLessonsByCategory(categoryId: string): Promise<Lesson[]> {
    return db.select().from(lessons).where(eq(lessons.categoryId, categoryId));
  }

  async createLesson(lesson: InsertLesson): Promise<Lesson> {
    const [newLesson] = await db.insert(lessons).values({
      title: lesson.title,
      description: lesson.description || null,
      categoryId: lesson.categoryId,
      difficulty: lesson.difficulty || "beginner",
      orderIndex: lesson.orderIndex || 0,
      estimatedMinutes: lesson.estimatedMinutes || 10,
      videoUrl: lesson.videoUrl || null,
      thumbnailUrl: lesson.thumbnailUrl || null,
    }).returning();
    return newLesson;
  }

  async updateLesson(id: string, updates: Partial<Lesson>): Promise<Lesson | undefined> {
    const [updated] = await db.update(lessons).set(updates).where(eq(lessons.id, id)).returning();
    return updated;
  }

  async deleteLesson(id: string): Promise<boolean> {
    const result = await db.delete(lessons).where(eq(lessons.id, id)).returning();
    return result.length > 0;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return db.select().from(userProgress).where(eq(userProgress.userId, userId));
  }

  async createUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const [newProgress] = await db.insert(userProgress).values({
      userId: progress.userId,
      lessonId: progress.lessonId,
      completed: progress.completed || false,
      completedAt: progress.completedAt || null,
      score: progress.score || 0,
      timeSpentMinutes: progress.timeSpentMinutes || 0,
    }).returning();
    return newProgress;
  }

  async updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const [updated] = await db.update(userProgress).set(updates).where(eq(userProgress.id, id)).returning();
    return updated;
  }

  async getQuiz(id: string): Promise<Quiz | undefined> {
    const [quiz] = await db.select().from(quizzes).where(eq(quizzes.id, id));
    return quiz;
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    return db.select().from(quizzes);
  }

  async createQuiz(quiz: InsertQuiz): Promise<Quiz> {
    const [newQuiz] = await db.insert(quizzes).values({
      title: quiz.title,
      description: quiz.description || null,
      lessonId: quiz.lessonId || null,
      categoryId: quiz.categoryId || null,
      difficulty: quiz.difficulty || "beginner",
      passingScore: quiz.passingScore || 70,
    }).returning();
    return newQuiz;
  }

  async updateQuiz(id: string, updates: Partial<Quiz>): Promise<Quiz | undefined> {
    const [updated] = await db.update(quizzes).set(updates).where(eq(quizzes.id, id)).returning();
    return updated;
  }

  async deleteQuiz(id: string): Promise<boolean> {
    const result = await db.delete(quizzes).where(eq(quizzes.id, id)).returning();
    return result.length > 0;
  }

  async getQuizQuestions(quizId: string): Promise<QuizQuestion[]> {
    return db.select().from(quizQuestions).where(eq(quizQuestions.quizId, quizId));
  }

  async createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion> {
    const [newQuestion] = await db.insert(quizQuestions).values({
      quizId: question.quizId,
      questionType: question.questionType || "multiple_choice",
      questionText: question.questionText,
      signId: question.signId || null,
      videoUrl: question.videoUrl || null,
      options: question.options as string[] | null,
      correctAnswer: question.correctAnswer,
      points: question.points || 10,
      orderIndex: question.orderIndex || 0,
    }).returning();
    return newQuestion;
  }

  async updateQuizQuestion(id: string, updates: Partial<QuizQuestion>): Promise<QuizQuestion | undefined> {
    const [updated] = await db.update(quizQuestions).set(updates).where(eq(quizQuestions.id, id)).returning();
    return updated;
  }

  async deleteQuizQuestion(id: string): Promise<boolean> {
    const result = await db.delete(quizQuestions).where(eq(quizQuestions.id, id)).returning();
    return result.length > 0;
  }

  async getQuizAttempts(userId: string): Promise<QuizAttempt[]> {
    return db.select().from(quizAttempts).where(eq(quizAttempts.userId, userId));
  }

  async createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const [newAttempt] = await db.insert(quizAttempts).values({
      userId: attempt.userId,
      quizId: attempt.quizId,
      score: attempt.score || 0,
      totalPoints: attempt.totalPoints || 0,
      passed: attempt.passed || false,
      completedAt: attempt.completedAt || new Date().toISOString(),
      answers: attempt.answers,
    }).returning();
    return newAttempt;
  }

  async getPracticeSessions(userId: string): Promise<PracticeSession[]> {
    return db.select().from(practiceSessions).where(eq(practiceSessions.userId, userId));
  }

  async createPracticeSession(session: InsertPracticeSession): Promise<PracticeSession> {
    const [newSession] = await db.insert(practiceSessions).values({
      userId: session.userId,
      signId: session.signId,
      videoUrl: session.videoUrl || null,
      accuracyScore: session.accuracyScore || null,
      feedback: session.feedback || null,
      completedAt: session.completedAt || new Date().toISOString(),
    }).returning();
    return newSession;
  }

  async getForumPost(id: string): Promise<ForumPost | undefined> {
    const [post] = await db.select().from(forumPosts).where(eq(forumPosts.id, id));
    return post;
  }

  async getAllForumPosts(): Promise<ForumPost[]> {
    return db.select().from(forumPosts);
  }

  async createForumPost(post: InsertForumPost): Promise<ForumPost> {
    const [newPost] = await db.insert(forumPosts).values({
      userId: post.userId,
      title: post.title,
      content: post.content,
      category: post.category || "general",
      likes: 0,
      createdAt: new Date().toISOString(),
    }).returning();
    return newPost;
  }

  async updateForumPost(id: string, updates: Partial<ForumPost>): Promise<ForumPost | undefined> {
    const [updated] = await db.update(forumPosts).set(updates).where(eq(forumPosts.id, id)).returning();
    return updated;
  }

  async deleteForumPost(id: string): Promise<boolean> {
    const result = await db.delete(forumPosts).where(eq(forumPosts.id, id)).returning();
    return result.length > 0;
  }

  async getForumComments(postId: string): Promise<ForumComment[]> {
    return db.select().from(forumComments).where(eq(forumComments.postId, postId));
  }

  async createForumComment(comment: InsertForumComment): Promise<ForumComment> {
    const [newComment] = await db.insert(forumComments).values({
      postId: comment.postId,
      userId: comment.userId,
      content: comment.content,
      likes: 0,
      createdAt: new Date().toISOString(),
    }).returning();
    return newComment;
  }

  async deleteForumComment(id: string): Promise<boolean> {
    const result = await db.delete(forumComments).where(eq(forumComments.id, id)).returning();
    return result.length > 0;
  }

  async getAchievement(id: string): Promise<Achievement | undefined> {
    const [achievement] = await db.select().from(achievements).where(eq(achievements.id, id));
    return achievement;
  }

  async getAllAchievements(): Promise<Achievement[]> {
    return db.select().from(achievements);
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const [newAchievement] = await db.insert(achievements).values({
      name: achievement.name,
      description: achievement.description || null,
      iconName: achievement.iconName || null,
      requirement: achievement.requirement || null,
      points: achievement.points || 100,
    }).returning();
    return newAchievement;
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return db.select().from(userAchievements).where(eq(userAchievements.userId, userId));
  }

  async createUserAchievement(ua: InsertUserAchievement): Promise<UserAchievement> {
    const [newUa] = await db.insert(userAchievements).values({
      userId: ua.userId,
      achievementId: ua.achievementId,
      earnedAt: ua.earnedAt || new Date().toISOString(),
    }).returning();
    return newUa;
  }
}
