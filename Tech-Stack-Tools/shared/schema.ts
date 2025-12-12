import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table with learning progress
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  role: text("role").default("user"), // user, admin, instructor
  level: text("level").default("beginner"), // beginner, intermediate, advanced
  totalPoints: integer("total_points").default(0),
  currentStreak: integer("current_streak").default(0),
  longestStreak: integer("longest_streak").default(0),
  lessonsCompleted: integer("lessons_completed").default(0),
  signsLearned: integer("signs_learned").default(0),
  quizzesPassed: integer("quizzes_passed").default(0),
  lastActiveDate: text("last_active_date"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
  displayName: true,
  avatarUrl: true,
  role: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Sign categories
export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  iconName: text("icon_name"),
  color: text("color"),
  orderIndex: integer("order_index").default(0),
});

export const insertCategorySchema = createInsertSchema(categories).pick({
  name: true,
  description: true,
  iconName: true,
  color: true,
  orderIndex: true,
});

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

// Signs dictionary
export const signs = pgTable("signs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  categoryId: varchar("category_id").notNull(),
  difficulty: text("difficulty").default("beginner"), // beginner, intermediate, advanced
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
  instructions: text("instructions"),
  tips: text("tips"),
  relatedSigns: text("related_signs").array(),
});

export const insertSignSchema = createInsertSchema(signs).pick({
  name: true,
  description: true,
  categoryId: true,
  difficulty: true,
  videoUrl: true,
  thumbnailUrl: true,
  instructions: true,
  tips: true,
});

export type InsertSign = z.infer<typeof insertSignSchema>;
export type Sign = typeof signs.$inferSelect;

// Lessons
export const lessons = pgTable("lessons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  categoryId: varchar("category_id").notNull(),
  difficulty: text("difficulty").default("beginner"),
  orderIndex: integer("order_index").default(0),
  estimatedMinutes: integer("estimated_minutes").default(10),
  signIds: text("sign_ids").array(),
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
});

export const insertLessonSchema = createInsertSchema(lessons).pick({
  title: true,
  description: true,
  categoryId: true,
  difficulty: true,
  orderIndex: true,
  estimatedMinutes: true,
  videoUrl: true,
  thumbnailUrl: true,
});

export type InsertLesson = z.infer<typeof insertLessonSchema>;
export type Lesson = typeof lessons.$inferSelect;

// User lesson progress
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  lessonId: varchar("lesson_id").notNull(),
  completed: boolean("completed").default(false),
  completedAt: text("completed_at"),
  score: integer("score").default(0),
  timeSpentMinutes: integer("time_spent_minutes").default(0),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).pick({
  userId: true,
  lessonId: true,
  completed: true,
  completedAt: true,
  score: true,
  timeSpentMinutes: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

// Quizzes
export const quizzes = pgTable("quizzes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  lessonId: varchar("lesson_id"),
  categoryId: varchar("category_id"),
  difficulty: text("difficulty").default("beginner"),
  passingScore: integer("passing_score").default(70),
});

export const insertQuizSchema = createInsertSchema(quizzes).pick({
  title: true,
  description: true,
  lessonId: true,
  categoryId: true,
  difficulty: true,
  passingScore: true,
});

export type InsertQuiz = z.infer<typeof insertQuizSchema>;
export type Quiz = typeof quizzes.$inferSelect;

// Quiz questions
export const quizQuestions = pgTable("quiz_questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quizId: varchar("quiz_id").notNull(),
  questionType: text("question_type").default("multiple_choice"), // multiple_choice, sign_video, match
  questionText: text("question_text").notNull(),
  signId: varchar("sign_id"),
  videoUrl: text("video_url"),
  options: jsonb("options").$type<string[]>(),
  correctAnswer: text("correct_answer").notNull(),
  points: integer("points").default(10),
  orderIndex: integer("order_index").default(0),
});

export const insertQuizQuestionSchema = createInsertSchema(quizQuestions).pick({
  quizId: true,
  questionType: true,
  questionText: true,
  signId: true,
  videoUrl: true,
  options: true,
  correctAnswer: true,
  points: true,
  orderIndex: true,
});

export type InsertQuizQuestion = z.infer<typeof insertQuizQuestionSchema>;
export type QuizQuestion = typeof quizQuestions.$inferSelect;

// Quiz attempts
export const quizAttempts = pgTable("quiz_attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  quizId: varchar("quiz_id").notNull(),
  score: integer("score").default(0),
  totalPoints: integer("total_points").default(0),
  passed: boolean("passed").default(false),
  completedAt: text("completed_at"),
  answers: jsonb("answers").$type<Record<string, string>>(),
});

export const insertQuizAttemptSchema = createInsertSchema(quizAttempts).pick({
  userId: true,
  quizId: true,
  score: true,
  totalPoints: true,
  passed: true,
  completedAt: true,
  answers: true,
});

export type InsertQuizAttempt = z.infer<typeof insertQuizAttemptSchema>;
export type QuizAttempt = typeof quizAttempts.$inferSelect;

// Practice sessions
export const practiceSessions = pgTable("practice_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  signId: varchar("sign_id").notNull(),
  videoUrl: text("video_url"),
  accuracyScore: integer("accuracy_score"),
  feedback: text("feedback"),
  completedAt: text("completed_at"),
});

export const insertPracticeSessionSchema = createInsertSchema(practiceSessions).pick({
  userId: true,
  signId: true,
  videoUrl: true,
  accuracyScore: true,
  feedback: true,
  completedAt: true,
});

export type InsertPracticeSession = z.infer<typeof insertPracticeSessionSchema>;
export type PracticeSession = typeof practiceSessions.$inferSelect;

// Community forum posts
export const forumPosts = pgTable("forum_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").default("general"), // general, questions, tips, showcase
  likes: integer("likes").default(0),
  createdAt: text("created_at"),
  updatedAt: text("updated_at"),
});

export const insertForumPostSchema = createInsertSchema(forumPosts).pick({
  userId: true,
  title: true,
  content: true,
  category: true,
});

export type InsertForumPost = z.infer<typeof insertForumPostSchema>;
export type ForumPost = typeof forumPosts.$inferSelect;

// Forum comments
export const forumComments = pgTable("forum_comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull(),
  userId: varchar("user_id").notNull(),
  content: text("content").notNull(),
  likes: integer("likes").default(0),
  createdAt: text("created_at"),
});

export const insertForumCommentSchema = createInsertSchema(forumComments).pick({
  postId: true,
  userId: true,
  content: true,
});

export type InsertForumComment = z.infer<typeof insertForumCommentSchema>;
export type ForumComment = typeof forumComments.$inferSelect;

// User achievements/badges
export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  iconName: text("icon_name"),
  requirement: text("requirement"), // JSON string describing unlock conditions
  points: integer("points").default(100),
});

export const insertAchievementSchema = createInsertSchema(achievements).pick({
  name: true,
  description: true,
  iconName: true,
  requirement: true,
  points: true,
});

export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type Achievement = typeof achievements.$inferSelect;

// User earned achievements
export const userAchievements = pgTable("user_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  achievementId: varchar("achievement_id").notNull(),
  earnedAt: text("earned_at"),
});

export const insertUserAchievementSchema = createInsertSchema(userAchievements).pick({
  userId: true,
  achievementId: true,
  earnedAt: true,
});

export type InsertUserAchievement = z.infer<typeof insertUserAchievementSchema>;
export type UserAchievement = typeof userAchievements.$inferSelect;
