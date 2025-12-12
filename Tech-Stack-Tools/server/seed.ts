import { db } from "./db";
import {
  users,
  categories,
  signs,
  lessons,
  quizzes,
  quizQuestions,
  forumPosts,
  achievements,
} from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  const existingUsers = await db.select().from(users);
  if (existingUsers.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  const [admin] = await db.insert(users).values({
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
    lastActiveDate: new Date().toISOString(),
  }).returning();

  console.log("Created admin user:", admin.id);

  const categoriesData = [
    { name: "Alphabet", description: "Learn the Sierra Leone sign language alphabet", iconName: "type", color: "#3B82F6" },
    { name: "Numbers", description: "Learn to sign numbers 0-100", iconName: "hash", color: "#10B981" },
    { name: "Greetings", description: "Common greetings and polite expressions", iconName: "hand", color: "#F59E0B" },
    { name: "Family", description: "Signs for family members and relationships", iconName: "users", color: "#8B5CF6" },
    { name: "Food & Drink", description: "Signs for food, drinks, and dining", iconName: "utensils", color: "#EF4444" },
    { name: "Daily Life", description: "Everyday activities and common phrases", iconName: "home", color: "#06B6D4" },
    { name: "Emotions", description: "Express feelings and emotions", iconName: "smile", color: "#EC4899" },
    { name: "Workplace", description: "Professional and work-related signs", iconName: "briefcase", color: "#14B8A6" },
  ];

  const insertedCategories = await db.insert(categories).values(
    categoriesData.map((cat, index) => ({
      name: cat.name,
      description: cat.description,
      iconName: cat.iconName,
      color: cat.color,
      orderIndex: index,
    }))
  ).returning();

  console.log("Created categories:", insertedCategories.length);

  const categoryMap = insertedCategories.reduce((acc, cat) => {
    acc[cat.name] = cat.id;
    return acc;
  }, {} as Record<string, string>);

  const signsData = [
    { name: "Hello", description: "A friendly greeting", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Wave your open hand from side to side at face level." },
    { name: "Thank You", description: "Express gratitude", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Touch your chin with your fingertips, then move your hand forward and down." },
    { name: "Please", description: "Polite request", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Rub your open palm in a circle on your chest." },
    { name: "Sorry", description: "Apologize or express regret", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Make a fist and rub it in a circle over your heart." },
    { name: "Yes", description: "Affirmative response", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Make a fist and nod it up and down like a head nodding yes." },
    { name: "No", description: "Negative response", categoryId: categoryMap["Greetings"], difficulty: "beginner", videoUrl: "/assets/sign_language_greetings_demo.mp4", instructions: "Extend your index and middle fingers together and snap them together with your thumb." },
    { name: "A", description: "Letter A in sign alphabet", categoryId: categoryMap["Alphabet"], difficulty: "beginner", videoUrl: "/assets/sign_language_letter_a_demo.mp4", instructions: "Make a fist with your thumb alongside the fingers." },
    { name: "B", description: "Letter B in sign alphabet", categoryId: categoryMap["Alphabet"], difficulty: "beginner", videoUrl: "/assets/sign_language_letter_b_demo.mp4", instructions: "Hold your fingers straight up with thumb tucked across palm." },
    { name: "C", description: "Letter C in sign alphabet", categoryId: categoryMap["Alphabet"], difficulty: "beginner", videoUrl: "/assets/sign_language_letter_c_demo.mp4", instructions: "Curve your hand to form a C shape." },
    { name: "D", description: "Letter D in sign alphabet", categoryId: categoryMap["Alphabet"], difficulty: "beginner", videoUrl: "/assets/alphabet_signs_a-e_tutorial.mp4", instructions: "Point your index finger up, other fingers bent." },
    { name: "E", description: "Letter E in sign alphabet", categoryId: categoryMap["Alphabet"], difficulty: "beginner", videoUrl: "/assets/alphabet_signs_a-e_tutorial.mp4", instructions: "Spread all fingers out, hand shaped like E." },
    { name: "Mother", description: "Sign for mother", categoryId: categoryMap["Family"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Open hand with thumb on chin, fingers spread." },
    { name: "Father", description: "Sign for father", categoryId: categoryMap["Family"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Open hand with thumb on forehead, fingers spread." },
    { name: "Brother", description: "Sign for brother", categoryId: categoryMap["Family"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Sign 'boy' then 'same'." },
    { name: "Sister", description: "Sign for sister", categoryId: categoryMap["Family"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Sign 'girl' then 'same'." },
    { name: "One", description: "Number 1", categoryId: categoryMap["Numbers"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Hold up your index finger." },
    { name: "Two", description: "Number 2", categoryId: categoryMap["Numbers"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Hold up your index and middle fingers." },
    { name: "Three", description: "Number 3", categoryId: categoryMap["Numbers"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Hold up your thumb, index, and middle fingers." },
    { name: "Water", description: "Sign for water", categoryId: categoryMap["Food & Drink"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Make a W with three fingers and tap your chin twice." },
    { name: "Food", description: "Sign for food or eat", categoryId: categoryMap["Food & Drink"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Bring flattened O hand to mouth repeatedly." },
    { name: "Happy", description: "Express happiness or joy", categoryId: categoryMap["Emotions"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Brush both hands upward on face, smiling." },
    { name: "Sad", description: "Express sadness or sorrow", categoryId: categoryMap["Emotions"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Trace both hands downward on face." },
    { name: "Angry", description: "Express anger or annoyance", categoryId: categoryMap["Emotions"], difficulty: "intermediate", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Make claw hands near face, expression intense." },
    { name: "Work", description: "Sign for work or job", categoryId: categoryMap["Workplace"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Make fist hands, tap on top of each other." },
    { name: "Help", description: "Request or offer help", categoryId: categoryMap["Daily Life"], difficulty: "beginner", videoUrl: "/assets/sign_language_hand_gestures_demo.mp4", instructions: "Lift left palm with right fist." },
  ];

  const insertedSigns = await db.insert(signs).values(
    signsData.map((sign) => ({
      name: sign.name,
      description: sign.description,
      categoryId: sign.categoryId,
      difficulty: sign.difficulty,
      videoUrl: sign.videoUrl,
      instructions: sign.instructions,
    }))
  ).returning();

  console.log("Created signs:", insertedSigns.length);

  const lessonsData = [
    { title: "Getting Started with Sign Language", description: "Learn the basics of sign language and why it matters.", categoryId: categoryMap["Greetings"], difficulty: "beginner", estimatedMinutes: 10, videoUrl: "/assets/sign_language_app_concept.png" },
    { title: "The Alphabet A-E", description: "Master the first five letters of the sign alphabet.", categoryId: categoryMap["Alphabet"], difficulty: "beginner", estimatedMinutes: 15, videoUrl: "/assets/alphabet_signs_a-e_tutorial.mp4" },
    { title: "The Alphabet F-J", description: "Learn letters F through J.", categoryId: categoryMap["Alphabet"], difficulty: "beginner", estimatedMinutes: 15 },
    { title: "Basic Greetings", description: "Learn to say hello, goodbye, and other common greetings.", categoryId: categoryMap["Greetings"], difficulty: "beginner", estimatedMinutes: 12, videoUrl: "/assets/sign_language_greetings_demo.mp4" },
    { title: "Numbers 1-10", description: "Count from 1 to 10 in sign language.", categoryId: categoryMap["Numbers"], difficulty: "beginner", estimatedMinutes: 10 },
    { title: "Numbers 11-20", description: "Learn to sign numbers 11 through 20.", categoryId: categoryMap["Numbers"], difficulty: "beginner", estimatedMinutes: 10 },
    { title: "Family Members", description: "Learn signs for mother, father, and other family members.", categoryId: categoryMap["Family"], difficulty: "beginner", estimatedMinutes: 15, videoUrl: "/assets/sign_language_hand_gestures_demo.mp4" },
    { title: "Common Phrases", description: "Essential everyday phrases to get by.", categoryId: categoryMap["Daily Life"], difficulty: "intermediate", estimatedMinutes: 20 },
    { title: "Food & Drink", description: "Learn signs for food, drinks, and eating.", categoryId: categoryMap["Food & Drink"], difficulty: "beginner", estimatedMinutes: 12 },
    { title: "Emotions & Feelings", description: "Express your emotions in sign language.", categoryId: categoryMap["Emotions"], difficulty: "intermediate", estimatedMinutes: 15 },
    { title: "Workplace Communication", description: "Professional signs for the workplace.", categoryId: categoryMap["Workplace"], difficulty: "intermediate", estimatedMinutes: 20 },
  ];

  const insertedLessons = await db.insert(lessons).values(
    lessonsData.map((lesson, index) => ({
      title: lesson.title,
      description: lesson.description,
      categoryId: lesson.categoryId,
      difficulty: lesson.difficulty,
      estimatedMinutes: lesson.estimatedMinutes,
      orderIndex: index,
    }))
  ).returning();

  console.log("Created lessons:", insertedLessons.length);

  const quizzesData = [
    { title: "Alphabet Basics Quiz", description: "Test your knowledge of the sign alphabet.", categoryId: categoryMap["Alphabet"], difficulty: "beginner", passingScore: 70 },
    { title: "Greetings Quiz", description: "How well do you know greeting signs?", categoryId: categoryMap["Greetings"], difficulty: "beginner", passingScore: 70 },
    { title: "Numbers Quiz", description: "Test your number signing skills.", categoryId: categoryMap["Numbers"], difficulty: "beginner", passingScore: 70 },
  ];

  const insertedQuizzes = await db.insert(quizzes).values(
    quizzesData.map((quiz) => ({
      title: quiz.title,
      description: quiz.description,
      categoryId: quiz.categoryId,
      difficulty: quiz.difficulty,
      passingScore: quiz.passingScore,
    }))
  ).returning();

  console.log("Created quizzes:", insertedQuizzes.length);

  const quizMap = insertedQuizzes.reduce((acc, quiz) => {
    acc[quiz.title] = quiz.id;
    return acc;
  }, {} as Record<string, string>);

  const questionsData = [
    { quizId: quizMap["Alphabet Basics Quiz"], questionText: "Which hand shape represents the letter 'A'?", options: ["Fist with thumb alongside", "Open palm", "Closed fist", "Peace sign"], correctAnswer: "Fist with thumb alongside", points: 10 },
    { quizId: quizMap["Alphabet Basics Quiz"], questionText: "How do you sign the letter 'C'?", options: ["Curved hand forming C", "Closed fist", "Finger pointing up", "Flat hand"], correctAnswer: "Curved hand forming C", points: 10 },
    { quizId: quizMap["Greetings Quiz"], questionText: "How do you sign 'Hello'?", options: ["Wave your hand", "Thumbs up", "Point forward", "Close your eyes"], correctAnswer: "Wave your hand", points: 10 },
    { quizId: quizMap["Greetings Quiz"], questionText: "What motion is used for 'Thank You'?", options: ["Touch chin then move forward", "Wave goodbye", "Clap hands", "Point to chest"], correctAnswer: "Touch chin then move forward", points: 10 },
    { quizId: quizMap["Numbers Quiz"], questionText: "How do you sign the number 2?", options: ["Index and middle fingers up", "Two fists", "Open palm", "Thumbs up twice"], correctAnswer: "Index and middle fingers up", points: 10 },
  ];

  await db.insert(quizQuestions).values(
    questionsData.map((q, index) => ({
      quizId: q.quizId,
      questionType: "multiple_choice" as const,
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      points: q.points,
      orderIndex: index,
    }))
  );

  console.log("Created quiz questions");

  await db.insert(forumPosts).values([
    { userId: admin.id, title: "Tips for beginners learning sign language", content: "I've been learning for 3 months and wanted to share some tips that helped me...", category: "tips", likes: 12, createdAt: new Date().toISOString() },
    { userId: admin.id, title: "Question about regional sign variations", content: "Do signs differ between Freetown and other regions?", category: "questions", likes: 5, createdAt: new Date().toISOString() },
    { userId: admin.id, title: "Just passed my first quiz!", content: "So excited to share that I scored 90% on the greetings quiz!", category: "showcase", likes: 18, createdAt: new Date().toISOString() },
  ]);

  console.log("Created forum posts");

  await db.insert(achievements).values([
    { name: "First Sign", description: "Learn your first sign", iconName: "hand", points: 50 },
    { name: "Week Warrior", description: "Maintain a 7-day streak", iconName: "flame", points: 100 },
    { name: "Lesson Master", description: "Complete 10 lessons", iconName: "book-open", points: 200 },
    { name: "Quiz Champion", description: "Pass 5 quizzes", iconName: "trophy", points: 150 },
    { name: "Community Member", description: "Create your first forum post", iconName: "message-square", points: 75 },
  ]);

  console.log("Created achievements");
  console.log("Database seeding complete!");
}

seed().catch(console.error).finally(() => process.exit(0));
