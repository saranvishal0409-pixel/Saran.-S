console.log("App.tsx executing...");
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Trophy, 
  User, 
  Home, 
  ChevronRight, 
  Volume2, 
  CheckCircle2, 
  XCircle,
  Star,
  Award,
  ArrowLeft
} from 'lucide-react';
import { TAMIL_STRINGS, SYLLABUS, toTamilNumber } from './constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className 
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  variant?: 'primary' | 'secondary' | 'accent' | 'outline',
  className?: string 
}) => {
  const variants = {
    primary: 'bg-primary text-white shadow-lg hover:brightness-110',
    secondary: 'bg-secondary text-white shadow-lg hover:brightness-110',
    accent: 'bg-accent text-white shadow-lg hover:brightness-110',
    outline: 'border-2 border-primary text-primary hover:bg-primary/5'
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        'px-6 py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2',
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void | Promise<void>, key?: React.Key }) => (
  <div 
    onClick={onClick as any}
    className={cn('bg-white rounded-2xl p-6 shadow-sm border border-black/5', className)}
  >
    {children}
  </div>
);

// --- Screens ---

const Onboarding = ({ onComplete }: { onComplete: (name: string, grade: number) => void }) => {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState(5);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 kolam-pattern" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-md text-center space-y-8"
      >
        <div className="space-y-2">
          <h1 className="text-5xl font-bold text-primary">{TAMIL_STRINGS.appName}</h1>
          <p className="text-gray-600 italic">{TAMIL_STRINGS.tagline}</p>
        </div>

        <Card className="space-y-6">
          <div className="space-y-2 text-left">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">உங்கள் பெயர்</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="பெயரை உள்ளிடவும்..."
              className="w-full p-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary outline-none text-lg"
            />
          </div>

          <div className="space-y-2 text-left">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">{TAMIL_STRINGS.onboarding.selectGrade}</label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={cn(
                    "p-3 rounded-lg font-bold transition-all",
                    grade === g ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {toTamilNumber(g)}
                </button>
              ))}
            </div>
          </div>

          <Button 
            className="w-full py-4 text-xl" 
            onClick={() => name && onComplete(name, grade)}
          >
            {TAMIL_STRINGS.onboarding.start}
          </Button>
        </Card>
      </motion.div>
    </div>
  );
};

const Dashboard = ({ user, progress }: { user: any, progress: any[] }) => {
  const navigate = useNavigate();

  if (!user) return null;

  const getChapterProgress = (chapterId: string) => {
    return progress.find(p => p.chapter_id === chapterId);
  };

  return (
    <div className="pb-24 p-6 space-y-8 max-w-2xl mx-auto">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl">
            {user.name[0]}
          </div>
          <div>
            <h2 className="text-2xl font-bold">வணக்கம், {user.name}!</h2>
            <p className="text-gray-500">{toTamilNumber(user.grade)}-ஆம் வகுப்பு</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="bg-white px-3 py-1 rounded-full border border-black/5 flex items-center gap-1 shadow-sm">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="font-bold">{toTamilNumber(user.streak)}</span>
          </div>
          <div className="bg-white px-3 py-1 rounded-full border border-black/5 flex items-center gap-1 shadow-sm">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="font-bold">{toTamilNumber(user.coins)}</span>
          </div>
        </div>
      </header>

      <motion.div whileHover={{ scale: 1.02 }} className="cursor-pointer">
        <Card className="bg-primary text-white overflow-hidden relative">
          <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
            <Award className="w-40 h-40" />
          </div>
          <div className="relative z-10 space-y-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {TAMIL_STRINGS.dashboard.dailyChallenge}
            </span>
            <h3 className="text-3xl font-bold">பின்னங்களை அறிவோம்!</h3>
            <p className="text-white/80">இன்று 10 கேள்விகளுக்கு பதிலளித்து 50 நாணயங்களை வெல்லுங்கள்.</p>
            <Button variant="outline" className="bg-white text-primary border-none hover:bg-white/90">
              தொடங்கு
            </Button>
          </div>
        </Card>
      </motion.div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-primary">பாடங்கள் (Lessons)</h3>
          <button className="text-primary font-bold text-sm">அனைத்தும்</button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {SYLLABUS.map((chapter) => {
            const chapterProgress = getChapterProgress(chapter.id);
            return (
              <Card 
                key={chapter.id} 
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50"
                onClick={() => navigate(`/chapter/${chapter.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{chapter.title}</h4>
                    <div className="flex items-center gap-1">
                      <p className="text-sm text-gray-500">{toTamilNumber(chapter.lessons.length)} பாடங்கள்</p>
                      {chapterProgress && (
                        <div className="flex ml-2">
                          {[...Array(3)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={cn(
                                "w-3 h-3", 
                                i < chapterProgress.stars ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                              )} 
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <ChevronRight className="text-gray-300" />
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const ChapterDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const chapter = SYLLABUS.find(c => c.id === id);

  if (!chapter) return null;

  return (
    <div className="p-6 space-y-6 max-w-2xl mx-auto">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeft />
        </button>
        <h1 className="text-2xl font-bold">{chapter.title}</h1>
      </header>

      <div className="space-y-4">
        {chapter.lessons.map((lesson, idx) => (
          <Card 
            key={lesson.id} 
            className="flex items-center justify-between cursor-pointer group"
            onClick={() => navigate(`/lesson/${id}/${lesson.id}`)}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-primary/20 flex items-center justify-center text-primary font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                {toTamilNumber(idx + 1)}
              </div>
              <span className="font-bold text-lg">{lesson.title}</span>
            </div>
            <ChevronRight className="text-gray-300" />
          </Card>
        ))}
      </div>
      
      <Button className="w-full py-4" variant="secondary" onClick={() => navigate(`/quiz/${id}`)}>
        பயிற்சி செய்க (Practice)
      </Button>
    </div>
  );
};

const LessonScreen = () => {
  const { chapterId, lessonId } = useParams();
  const navigate = useNavigate();
  const chapter = SYLLABUS.find(c => c.id === chapterId);
  const lesson = chapter?.lessons.find(l => l.id === lessonId);

  const speak = () => {
    if (!lesson) return;
    const utterance = new SpeechSynthesisUtterance(lesson.content);
    utterance.lang = 'ta-IN';
    window.speechSynthesis.speak(utterance);
  };

  if (!lesson) return null;

  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto">
      <header className="p-6 flex items-center justify-between border-b bg-white">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeft />
        </button>
        <h1 className="font-bold text-lg">{lesson.title}</h1>
        <button onClick={speak} className="p-3 rounded-full bg-primary/10 text-primary hover:bg-primary/20">
          <Volume2 />
        </button>
      </header>

      <main className="flex-1 p-6 space-y-8 overflow-y-auto">
        <Card className="min-h-[300px] flex flex-col items-center justify-center text-center space-y-6">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center border-4 border-dashed border-primary/30"
          >
            {/* Visual representation could go here */}
            <div className="text-6xl">🍕</div>
          </motion.div>
          <p className="text-2xl font-medium leading-relaxed">
            {lesson.content}
          </p>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={() => navigate(-1)}>முந்தையது</Button>
          <Button onClick={() => navigate(-1)}>அடுத்தது</Button>
        </div>
      </main>
    </div>
  );
};

const QuizScreen = ({ onComplete }: { onComplete: () => void }) => {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const chapter = SYLLABUS.find(c => c.id === chapterId);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const questions = chapter?.quizzes || [];

  const handleAnswer = (ans: string) => {
    const isCorrect = ans === questions[step].a;
    if (isCorrect) {
      setScore(s => s + 1);
      setShowFeedback('correct');
    } else {
      setShowFeedback('wrong');
    }

    setTimeout(async () => {
      setShowFeedback(null);
      if (step < questions.length - 1) {
        setStep(s => s + 1);
      } else {
        setIsFinished(true);
        // Update user stats on server
        await fetch('/api/user/quiz-complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            score: score + (isCorrect ? 1 : 0), 
            total: questions.length,
            chapterId 
          })
        });
        onComplete();
      }
    }, 1200);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center"
        >
          <Award className="w-20 h-20 text-yellow-600" />
        </motion.div>
        
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-primary">அருமை!</h2>
          <p className="text-xl text-gray-600">நீங்கள் பயிற்சியை முடித்துவிட்டீர்கள்.</p>
        </div>

        <Card className="w-full max-w-xs p-8 space-y-4">
          <div className="flex justify-between items-center text-lg">
            <span>மதிப்பெண்:</span>
            <span className="font-bold text-2xl text-primary">{toTamilNumber(score)}/{toTamilNumber(questions.length)}</span>
          </div>
          <div className="flex justify-between items-center text-lg">
            <span>நாணயங்கள்:</span>
            <span className="font-bold text-2xl text-yellow-600">+{toTamilNumber(score * 10)}</span>
          </div>
        </Card>

        <Button className="w-full max-w-xs py-4" onClick={() => navigate('/')}>
          முகப்புக்குச் செல்
        </Button>
      </div>
    );
  }

  if (!questions.length) return <div className="p-10 text-center">கேள்விகள் இல்லை.</div>;

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
          <XCircle />
        </button>
        <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500" 
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="font-bold text-primary">{toTamilNumber(step + 1)}/{toTamilNumber(questions.length)}</span>
      </header>

      <Card className="min-h-[200px] flex items-center justify-center text-center p-8">
        <h2 className="text-3xl font-bold leading-tight">{questions[step].q}</h2>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {questions[step].options.map((opt) => (
          <button
            key={opt}
            disabled={!!showFeedback}
            onClick={() => handleAnswer(opt)}
            className={cn(
              "p-6 rounded-2xl bg-white border-2 transition-all text-xl font-bold text-left flex items-center justify-between",
              showFeedback && opt === questions[step].a ? "border-secondary bg-secondary/5" : 
              showFeedback && opt !== questions[step].a ? "border-gray-100 opacity-50" : "border-black/5 hover:border-primary hover:bg-primary/5"
            )}
          >
            {toTamilNumber(opt)}
            {showFeedback && opt === questions[step].a && <CheckCircle2 className="text-secondary" />}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showFeedback && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={cn(
              "fixed bottom-0 left-0 right-0 p-8 text-white text-center font-bold text-2xl z-50",
              showFeedback === 'correct' ? "bg-secondary" : "bg-red-500"
            )}
          >
            <div className="flex items-center justify-center gap-4">
              {showFeedback === 'correct' ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
              {showFeedback === 'correct' ? TAMIL_STRINGS.feedback.correct : TAMIL_STRINGS.feedback.wrong}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AchievementsScreen = ({ progress }: { progress: any[] }) => {
  const totalStars = progress.reduce((acc, p) => acc + p.stars, 0);
  const completedChapters = progress.length;

  const badges = [
    { id: 1, title: 'தொடக்க வீரர்', desc: 'முதல் பயிற்சியை முடித்தவர்', icon: <Award className="w-8 h-8" />, earned: completedChapters >= 1 },
    { id: 2, title: 'கணித மேதை', desc: '5 பயிற்சிகளை முடித்தவர்', icon: <Trophy className="w-8 h-8" />, earned: completedChapters >= 5 },
    { id: 3, title: 'நட்சத்திர நாயகன்', desc: '10 நட்சத்திரங்களை வென்றவர்', icon: <Star className="w-8 h-8" />, earned: totalStars >= 10 },
  ];

  return (
    <div className="pb-24 p-6 space-y-8 max-w-2xl mx-auto">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-primary">வெற்றிகள்</h1>
        <p className="text-gray-500">உங்கள் சாதனைகளைக் காணுங்கள்</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-6 text-center space-y-2 bg-primary/5 border-primary/20">
          <Star className="w-8 h-8 text-yellow-500 fill-yellow-500 mx-auto" />
          <h4 className="text-2xl font-bold">{toTamilNumber(totalStars)}</h4>
          <p className="text-xs text-gray-500 uppercase font-bold">நட்சத்திரங்கள்</p>
        </Card>
        <Card className="p-6 text-center space-y-2 bg-secondary/5 border-secondary/20">
          <Award className="w-8 h-8 text-secondary mx-auto" />
          <h4 className="text-2xl font-bold">{toTamilNumber(completedChapters)}</h4>
          <p className="text-xs text-gray-500 uppercase font-bold">பயிற்சிகள்</p>
        </Card>
      </div>

      <section className="space-y-4">
        <h3 className="text-xl font-bold">பதக்கங்கள் (Badges)</h3>
        <div className="grid grid-cols-1 gap-4">
          {badges.map(badge => (
            <Card key={badge.id} className={cn("flex items-center gap-4 p-4", !badge.earned && "opacity-50 grayscale")}>
              <div className={cn("w-16 h-16 rounded-full flex items-center justify-center", badge.earned ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400")}>
                {badge.icon}
              </div>
              <div>
                <h4 className="font-bold text-lg">{badge.title}</h4>
                <p className="text-sm text-gray-500">{badge.desc}</p>
              </div>
              {badge.earned && <CheckCircle2 className="ml-auto text-secondary" />}
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

const ProfileScreen = ({ user, onUpdate }: { user: any, onUpdate: (name: string, grade: number) => void }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [grade, setGrade] = useState(user.grade);

  const handleSave = () => {
    onUpdate(name, grade);
    setIsEditing(false);
  };

  return (
    <div className="pb-24 p-6 space-y-8 max-w-2xl mx-auto">
      <header className="flex flex-col items-center space-y-4">
        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-4xl">
          {user.name[0]}
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-gray-500">{toTamilNumber(user.grade)}-ஆம் வகுப்பு</p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <Trophy className="text-primary" />
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold">தொடர் நாட்கள்</p>
            <p className="text-xl font-bold">{toTamilNumber(user.streak)}</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <Star className="text-yellow-500 fill-yellow-500" />
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold">நாணயங்கள்</p>
            <p className="text-xl font-bold">{toTamilNumber(user.coins)}</p>
          </div>
        </Card>
      </div>

      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">சுயவிவரம்</h3>
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'ரத்து' : 'மாற்று'}
          </Button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-500 uppercase">பெயர்</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-xl border-2 border-black/5 focus:border-primary outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-500 uppercase">வகுப்பு</label>
              <select 
                value={grade} 
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full p-3 rounded-xl border-2 border-black/5 focus:border-primary outline-none transition-all"
              >
                {[1,2,3,4,5,6,7,8].map(g => (
                  <option key={g} value={g}>{toTamilNumber(g)}-ஆம் வகுப்பு</option>
                ))}
              </select>
            </div>
            <Button className="w-full" onClick={handleSave}>சேமி (Save)</Button>
          </div>
        ) : (
          <div className="space-y-4 divide-y divide-black/5">
            <div className="py-2 flex justify-between">
              <span className="text-gray-500">பெயர்</span>
              <span className="font-bold">{user.name}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-gray-500">வகுப்பு</span>
              <span className="font-bold">{toTamilNumber(user.grade)}-ஆம் வகுப்பு</span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      console.log("Fetching user...");
      const userRes = await fetch('/api/user');
      const userData = await userRes.json();
      console.log("User data received:", userData);
      
      if (userData && userData.name) {
        setUser(userData);
        const progressRes = await fetch('/api/progress');
        const progressData = await progressRes.json();
        setProgress(progressData);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setUser({ name: "Guest", grade: 5, streak: 0, coins: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOnboarding = async (name: string, grade: number) => {
    await fetch('/api/user/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, grade })
    });
    await fetchData();
  };

  const handleQuizComplete = async () => {
    await fetchData();
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-primary font-bold">தயார் செய்கிறோம்...</p>
      </div>
    </div>
  );

  return (
    <Router>
      {!user ? (
        <Onboarding onComplete={handleOnboarding} />
      ) : (
        <div className="min-h-screen bg-background font-sans">
          <Routes>
            <Route path="/" element={<Dashboard user={user} progress={progress} />} />
            <Route path="/achievements" element={<AchievementsScreen progress={progress} />} />
            <Route path="/profile" element={<ProfileScreen user={user} onUpdate={handleOnboarding} />} />
            <Route path="/chapter/:id" element={<ChapterDetail />} />
            <Route path="/lesson/:chapterId/:lessonId" element={<LessonScreen />} />
            <Route path="/quiz/:chapterId" element={<QuizScreen onComplete={handleQuizComplete} />} />
          </Routes>

          {/* Bottom Navigation */}
          <BottomNav />
        </div>
      )}
    </Router>
  );
}

const BottomNav = () => {
  const navigate = useNavigate();
  const location = window.location.hash; // Using HashRouter

  const isActive = (path: string) => {
    if (path === '/' && (location === '#/' || location === '')) return true;
    return location.startsWith(`#${path}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 p-4 flex justify-around items-center z-40">
      <NavItem 
        icon={<BookOpen />} 
        label="பாடங்கள்" 
        active={isActive('/')} 
        onClick={() => navigate('/')} 
      />
      <NavItem 
        icon={<Trophy />} 
        label="வெற்றிகள்" 
        active={isActive('/achievements')} 
        onClick={() => navigate('/achievements')} 
      />
      <NavItem 
        icon={<User />} 
        label="சுயவிவரம்" 
        active={isActive('/profile')} 
        onClick={() => navigate('/profile')} 
      />
    </nav>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center gap-1 cursor-pointer transition-colors",
      active ? "text-primary" : "text-gray-400 hover:text-gray-600"
    )}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </div>
);
