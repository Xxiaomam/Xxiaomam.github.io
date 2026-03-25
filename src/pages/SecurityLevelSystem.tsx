import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { examQuestions, ExamQuestion } from "@/data/examQuestions";
import { generateCertificate, SecurityLevel as CertificateSecurityLevel } from "@/utils/certificateGenerator";

// 定义等级接口
interface SecurityLevel {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  progressRequired: number; // 升级所需进度 (0-100)
  vipReward?: string; // 通过考试获得的VIP奖励
}

// 定义学习任务接口
interface LearningTask {
  id: string;
  levelId: number;
  title: string;
  description: string;
  link: string;
}

// 定义用户等级进度接口
interface UserLevelProgress {
  levelId: number;
  progress: number;
  isCompleted: boolean;
  certificateUrl?: string;
  examHistory: {
    score: number;
    date: string;
    isPassed: boolean;
  }[];
}

export default function SecurityLevelSystem() {
  const { isDark } = useTheme();
  const { user, isAuthenticated, updateUser } = useContext(AuthContext);
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [userProgress, setUserProgress] = useState<UserLevelProgress[]>([]);
  const [showExamModal, setShowExamModal] = useState(false);
  const [currentExamQuestionIndex, setCurrentExamQuestionIndex] = useState(0);
  const [examAnswers, setExamAnswers] = useState<number[][]>([]);
  const [currentExamQuestions, setCurrentExamQuestions] = useState<ExamQuestion[]>([]); // 固定的考试题目
  const [showExamResult, setShowExamResult] = useState(false);
  const [examResult, setExamResult] = useState<{ score: number; correctCount: number; totalQuestions: number; isPassed: boolean } | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<UserLevelProgress | null>(null);
  const [showExamHistoryModal, setShowExamHistoryModal] = useState(false); // 考试历史记录弹窗
  
  // 网安资质定义
  const securityLevels: SecurityLevel[] = [
    {
      id: 1,
      name: "Lv1",
      title: "脚本小白",
      description: "刚入坑的小萌新，除了会运行脚本啥也不会，但有一颗想成为大牛的心",
      icon: "fa-terminal",
      color: "blue",
      progressRequired: 100,
      vipReward: "6小时"
    },
    {
      id: 2,
      name: "Lv2",
      title: "隐私摸鱼师",
      description: "摸鱼也讲究安全，懂得保护自己的隐私，老板看不了你的屏幕",
      icon: "fa-user-secret",
      color: "green",
      progressRequired: 100,
      vipReward: "1天"
    },
    {
      id: 3,
      name: "Lv3",
      title: "网页防火墙侠",
      description: "Web安全初入门，能防住三成攻击，剩下七成靠运气和百度",
      icon: "fa-shield-halved",
      color: "yellow",
      progressRequired: 100,
      vipReward: "2天"
    },
    {
      id: 4,
      name: "Lv4",
      title: "内网寻宝学徒",
      description: "拿到shell后不急着提权，先在内网里东瞅瞅西看看，寻找宝藏",
      icon: "fa-magnifying-glass",
      color: "orange",
      progressRequired: 100,
      vipReward: "3天"
    },
    {
      id: 5,
      name: "Lv5",
      title: "内网摸金校尉",
      description: "内网横着走，域控是家常便饭，黄金票据只是入门操作",
      icon: "fa-skull",
      color: "red",
      progressRequired: 100,
      vipReward: "5天"
    },
    {
      id: 6,
      name: "Lv6",
      title: "安全架构学徒",
      description: "从攻击者视角转防守者视角，开始研究怎么让攻击者头皮发麻",
      icon: "fa-sitemap",
      color: "purple",
      progressRequired: 100,
      vipReward: "7天"
    },
    {
      id: 7,
      name: "Lv7",
      title: "安全守塔大魔王",
      description: "全网安全由你守护，攻防两端皆有建树，圈内传说级人物",
      icon: "fa-crown",
      color: "gold",
      progressRequired: 100,
      vipReward: "10天"
    }
  ];
  
  // 学习任务定义
  const learningTasks: LearningTask[] = [
    {
      id: "t1",
      levelId: 1,
      title: "了解常见网络安全威胁",
      description: "学习识别钓鱼邮件、恶意软件和网络诈骗等常见威胁",
      link: "/article/4"
    },
    {
      id: "t2",
      levelId: 1,
      title: "创建强密码和密码管理",
      description: "掌握如何创建安全的密码并使用密码管理器",
      link: "/article/8"
    },
    {
      id: "t3",
      levelId: 1,
      title: "个人设备安全基础设置",
      description: "学习手机和电脑的基本安全设置和最佳实践",
      link: "/article/9"
    },
    // 更多任务...
  ];
  
  // 各等级考试题目数量配置
  const examQuestionCount: Record<number, number> = {
    1: 10,  // 脚本小白: 10题
    2: 20,  // 隐私摸鱼师: 20题
    3: 30,  // 网页防火墙侠: 30题
    4: 40,  // 内网寻宝学徒: 40题
    5: 50,  // 内网摸金校尉: 50题
    6: 60,  // 安全架构学徒: 60题
    7: 70   // 安全守塔大魔王: 70题
  };
  
  // 考试通过奖励VIP时长配置（单位：小时）
  const examVipReward: Record<number, number> = {
    1: 6,       // Lv1: 6小时VIP
    2: 24,      // Lv2: 1天VIP
    3: 48,      // Lv3: 2天VIP
    4: 72,      // Lv4: 3天VIP
    5: 120,     // Lv5: 5天VIP
    6: 168,     // Lv6: 7天VIP
    7: 240      // Lv7: 10天VIP
  };
  
  // 获取VIP奖励描述
  const getVipRewardDescription = (levelId: number): string => {
    const hours = examVipReward[levelId];
    if (hours < 24) {
      return `${hours}小时VIP`;
    } else {
      return `${hours / 24}天VIP`;
    }
  };
  
  // 计算VIP到期时间
  const calculateVipExpiry = (rewardHours: number): string => {
    const now = new Date();
    // 如果用户已有VIP且未过期，则从当前到期时间延长
    if (user?.isVIP && user.vipExpiryDate) {
      const currentExpiry = new Date(user.vipExpiryDate);
      if (currentExpiry > now) {
        currentExpiry.setHours(currentExpiry.getHours() + rewardHours);
        return currentExpiry.toISOString();
      }
    }
    // 否则从当前时间计算
    now.setHours(now.getHours() + rewardHours);
    return now.toISOString();
  };
  
  // 发放VIP奖励
  const grantVipReward = (levelId: number) => {
    const rewardHours = examVipReward[levelId];
    if (!rewardHours) return;
    
    const vipExpiryDate = calculateVipExpiry(rewardHours);
    
    updateUser({
      isVIP: true,
      vipExpiryDate: vipExpiryDate
    });
    
    const rewardDesc = getVipRewardDescription(levelId);
    toast.success(`恭喜获得${rewardDesc}权限奖励！`, {
      duration: 5000,
      icon: '🎁'
    });
  };
  
  // 加载用户进度
  useEffect(() => {
    if (user) {
      const userId = user.id;
      const savedProgress = localStorage.getItem(`securityLevelProgress_${userId}`);
      
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      } else {
        // 初始化进度
        const initialProgress = securityLevels.map(level => ({
          levelId: level.id,
          progress: 0,
          isCompleted: false,
          examHistory: []
        }));
        setUserProgress(initialProgress);
        localStorage.setItem(`securityLevelProgress_${userId}`, JSON.stringify(initialProgress));
      }
    }
  }, [user]);
  
  // 计算下一个要展示的等级（核心逻辑）
  const getNextDisplayLevel = (): { level: SecurityLevel; isMaxLevel: boolean; isCompleted: boolean; completedCount: number } | null => {
    if (!userProgress.length) {
      // 没有进度数据，显示Lv1
      return { level: securityLevels[0], isMaxLevel: false, isCompleted: false, completedCount: 0 };
    }
    
    // 找到已完成的最高等级
    let maxCompletedLevel = 0;
    for (let i = 1; i <= securityLevels.length; i++) {
      const progress = userProgress.find(p => p.levelId === i);
      if (progress?.isCompleted) {
        maxCompletedLevel = i;
      }
    }
    
    // 如果满级
    if (maxCompletedLevel >= securityLevels.length) {
      return { 
        level: securityLevels[securityLevels.length - 1], 
        isMaxLevel: true, 
        isCompleted: true,
        completedCount: maxCompletedLevel
      };
    }
    
    // 显示下一级
    const nextLevel = securityLevels.find(l => l.id === maxCompletedLevel + 1);
    if (nextLevel) {
      return { level: nextLevel, isMaxLevel: false, isCompleted: false, completedCount: maxCompletedLevel };
    }
    
    return { level: securityLevels[0], isMaxLevel: false, isCompleted: false, completedCount: 0 };
  };
  
  const displayLevelInfo = getNextDisplayLevel();
  
  // 获取当前等级的学习任务
  const getCurrentLevelTasks = (levelId: number): LearningTask[] => {
    return learningTasks.filter(task => task.levelId === levelId);
  };
  
  // 开始考试
  const startExam = (levelId: number) => {
    // 检查用户是否登录
    if (!user) {
      toast.error('请先登录后再参加考试');
      return;
    }
    
    // 检查该等级是否已通过（通过后不可重考）
    const levelProgress = userProgress.find(p => p.levelId === levelId);
    if (levelProgress?.isCompleted) {
      toast.warning('您已通过该等级考试，无需重考');
      return;
    }
    
    // 检查是否按顺序解锁（必须通过前一等级才可考下一等级）
    if (levelId > 1) {
      const prevLevelProgress = userProgress.find(p => p.levelId === levelId - 1);
      if (!prevLevelProgress?.isCompleted) {
        toast.warning(`请先通过 Lv${levelId - 1} 等级考试后再挑战本等级`);
        return;
      }
    }
    
    // 检查今日重考次数（未通过每日最多2次）
    const today = new Date().toISOString().split('T')[0];
    const todayExams = levelProgress?.examHistory.filter(e => e.date === today && !e.isPassed) || [];
    if (todayExams.length >= 2) {
      toast.warning('今日该等级考试次数已达上限（2次），请明天再来');
      return;
    }
    
    const requiredCount = examQuestionCount[levelId] || 10;
    const levelQuestions = examQuestions.filter(q => q.levelId === levelId);
    
    if (levelQuestions.length < requiredCount) {
      toast.warning(`题库题目不足（需要${requiredCount}题），暂时无法进行考试`);
      return;
    }
    
    // 随机打乱并取指定数量，固定题目列表
    const shuffled = [...levelQuestions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, requiredCount);
    
    setCurrentLevelId(levelId);
    setCurrentExamQuestions(selectedQuestions); // 固定考试题目
    setCurrentExamQuestionIndex(0);
    setExamAnswers([]); // 初始化为空二维数组
    setShowExamResult(false); // 重置考试结果状态
    setExamResult(null);
    setShowExamModal(true);
  };
  
  // 提交答案
  const submitAnswer = (answerIndex: number, isMultipleChoice: boolean) => {
    setExamAnswers(prev => {
      const newAnswers = [...prev];
      // 确保数组有足够的空间
      while (newAnswers.length <= currentExamQuestionIndex) {
        newAnswers.push([]);
      }
      
      if (isMultipleChoice) {
        // 多选题处理
        const currentAnswers = [...newAnswers[currentExamQuestionIndex]];
        if (currentAnswers.includes(answerIndex)) {
          newAnswers[currentExamQuestionIndex] = currentAnswers.filter(idx => idx !== answerIndex);
        } else {
          newAnswers[currentExamQuestionIndex] = [...currentAnswers, answerIndex];
        }
      } else {
        // 单选题处理
        newAnswers[currentExamQuestionIndex] = [answerIndex];
      }
      return newAnswers;
    });
  };
  
  // 下一题
  const nextQuestion = () => {
    const questions = currentExamQuestions;
    if (currentExamQuestionIndex < questions.length - 1) {
      setCurrentExamQuestionIndex(prev => prev + 1);
    } else {
      // 最后一题，提交考试
      submitExam();
    }
  };
  
  // 提交考试
  const submitExam = () => {
    const questions = currentExamQuestions;
    let correctCount = 0;
    
    questions.forEach((q, index) => {
      const userAnswers = examAnswers[index] || [];
      const isCorrect = q.correctAnswers.length === userAnswers.length && 
                        q.correctAnswers.every(ans => userAnswers.includes(ans));
      if (isCorrect) {
        correctCount++;
      }
    });
    
    const score = Math.round((correctCount / questions.length) * 100);
    const isPassed = score >= 80;
    
    // 设置考试结果并显示结果页面
    setExamResult({
      score,
      correctCount,
      totalQuestions: questions.length,
      isPassed
    });
    setShowExamResult(true);
  };
  
  // 关闭考试结果并更新进度
  const closeExamResult = () => {
    if (!examResult) return;
    
    const { score, isPassed } = examResult;
    
    // 更新用户进度
    const updatedProgress = [...userProgress];
    const levelProgressIndex = updatedProgress.findIndex(p => p.levelId === currentLevelId);
    
    if (levelProgressIndex !== -1) {
      updatedProgress[levelProgressIndex].examHistory.push({
        score,
        date: new Date().toISOString().split('T')[0],
        isPassed
      });
      
      if (isPassed && !updatedProgress[levelProgressIndex].isCompleted) {
        updatedProgress[levelProgressIndex].isCompleted = true;
        updatedProgress[levelProgressIndex].progress = 100;
        
        // 自动解锁下一级（如果有）
        if (currentLevelId < securityLevels.length) {
          updatedProgress[currentLevelId] = {
            ...updatedProgress[currentLevelId],
            progress: 0 // 重置下一级进度
          };
        }
        
        // 生成证书
        handleGenerateCertificate(currentLevelId, user!.username);
        
        // 发放VIP奖励
        grantVipReward(currentLevelId);
      }
      
      setUserProgress(updatedProgress);
      localStorage.setItem(`securityLevelProgress_${user!.id}`, JSON.stringify(updatedProgress));
    }
    
    // 关闭模态框
    setShowExamModal(false);
    setShowExamResult(false);
    setExamResult(null);
    
    // 显示职称提示
    if (isPassed) {
      const levelName = securityLevels.find(l => l.id === currentLevelId)?.title || '';
      toast.success(`恭喜您获得【${levelName}】职称`, {
        duration: 5000
      });
    } else {
      toast.info(`考试未通过，得分${score}分，请再接再厉`);
    }
  };
  
  // 生成证书 - 使用共享的证书生成工具
  const handleGenerateCertificate = (levelId: number, username: string, score?: number) => {
    const level = securityLevels.find(l => l.id === levelId)!;
    const date = new Date().toISOString().split('T')[0];
    const examScore = score || examResult?.score || 0;
    
    // 使用共享的证书生成工具
    const certificateLevel: CertificateSecurityLevel = {
      id: level.id,
      name: level.name,
      title: level.title,
      description: level.description,
      icon: level.icon,
      color: level.color,
      progressRequired: level.progressRequired
    };
    
    const certificateUrl = generateCertificate(certificateLevel, username, date, examScore);
    
    // 更新用户进度中的证书URL
    const updatedProgress = [...userProgress];
    const levelProgressIndex = updatedProgress.findIndex(p => p.levelId === levelId);
    
    if (levelProgressIndex !== -1) {
      updatedProgress[levelProgressIndex].certificateUrl = certificateUrl;
      setUserProgress(updatedProgress);
      localStorage.setItem(`securityLevelProgress_${user!.id}`, JSON.stringify(updatedProgress));
      
      // 显示证书
      setSelectedCertificate(updatedProgress[levelProgressIndex]);
      setShowCertificateModal(true);
    }
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* 页面标题 */}
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-gradient-to-r from-blue-900/30 to-purple-900/30 dark:from-blue-900/50 dark:to-purple-900/50 text-blue-400 dark:text-blue-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-graduation-cap text-2xl"></i>
            </div>
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              网安资质晋升体系
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              从脚本小白到安全守塔大魔王的成长之路，通过学习和考试提升安全技能
            </p>
          </motion.div>
          
          {isAuthenticated && user ? (
            <>
              {/* 等级进度展示 */}
              <motion.div 
                className={`p-6 rounded-xl mb-8 ${
                  isDark ? 'bg-gray-900' : 'bg-white'
                } shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                  <i className="fa-solid fa-chart-line text-green-500 mr-2"></i>
                  我的等级进度
                </h2>
                
                <div className="relative px-2">
                  {/* 分段式进度条 */}
                  <div className="flex gap-2 mb-4">
                    {securityLevels.map((level) => {
                      const levelProgress = userProgress.find(p => p.levelId === level.id);
                      const isCompleted = levelProgress?.isCompleted || false;
                      const progress = isCompleted ? 100 : (levelProgress?.progress || 0);
                      
                      return (
                        <div key={level.id} className="flex-1 relative">
                          {/* 进度条容器 */}
                          <div className={`h-3 rounded-full overflow-hidden ${
                            isDark ? 'bg-gray-800' : 'bg-gray-200'
                          }`}>
                            {/* 进度填充 */}
                            <motion.div
                              className={`h-full rounded-full ${getColorClass(level.color)} relative`}
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                            >
                              {/* 光效动画 */}
                              {progress > 0 && (
                                <div className={`absolute inset-0 ${getColorClass(level.color)} opacity-80`}>
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                                </div>
                              )}
                            </motion.div>
                          </div>
                          
                          {/* 等级图标和名称 */}
                          <div className="mt-3 flex flex-col items-center">
                            {/* 图标圆圈 */}
                            <motion.div 
                              className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-all duration-300 ${
                                isCompleted 
                                  ? `${getColorClass(level.color)} text-white shadow-lg` 
                                  : progress > 0 
                                    ? isDark 
                                      ? 'bg-gray-800 border-2 text-white' 
                                      : 'bg-white border-2 text-gray-700'
                                    : isDark 
                                      ? 'bg-gray-800 text-gray-500' 
                                      : 'bg-gray-200 text-gray-400'
                              }`}
                              style={isCompleted ? {
                                boxShadow: level.color === 'gold' 
                                  ? '0 0 20px rgba(245, 158, 11, 0.6), 0 0 40px rgba(245, 158, 11, 0.3)' 
                                  : level.color === 'purple'
                                    ? '0 0 20px rgba(139, 92, 246, 0.6)'
                                    : level.color === 'red'
                                      ? '0 0 20px rgba(239, 68, 68, 0.6)'
                                      : level.color === 'orange'
                                        ? '0 0 20px rgba(249, 115, 22, 0.6)'
                                        : level.color === 'yellow'
                                          ? '0 0 20px rgba(234, 179, 8, 0.6)'
                                          : level.color === 'green'
                                            ? '0 0 20px rgba(34, 197, 94, 0.6)'
                                            : '0 0 20px rgba(59, 130, 246, 0.6)'
                              } : progress > 0 ? {
                                borderColor: level.color === 'gold' 
                                  ? '#f59e0b' 
                                  : level.color === 'purple'
                                    ? '#8b5cf6'
                                    : level.color === 'red'
                                      ? '#ef4444'
                                      : level.color === 'orange'
                                        ? '#f97316'
                                        : level.color === 'yellow'
                                          ? '#eab308'
                                          : level.color === 'green'
                                            ? '#22c55e'
                                            : '#3b82f6'
                              } : {}}
                              whileHover={{ scale: 1.1 }}
                            >
                              <i className={`fa-solid ${level.icon} text-sm`}></i>
                            </motion.div>
                            
                            {/* 等级名称 */}
                            <div className={`text-xs font-bold text-center ${
                              isCompleted ? getColorClass(level.color) : isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              {level.name}
                            </div>
                            <div className={`text-xs text-center ${
                              isCompleted 
                                ? isDark ? 'text-gray-300' : 'text-gray-700' 
                                : isDark ? 'text-gray-500' : 'text-gray-400'
                            }`}>
                              {level.title}
                            </div>
                            
                            {/* 进度百分比 */}
                            <div className={`text-xs mt-1 font-medium ${
                              isCompleted 
                                ? 'text-green-500' 
                                : progress > 0 
                                  ? isDark ? 'text-blue-400' : 'text-blue-600'
                                  : 'text-transparent'
                            }`}>
                              {progress > 0 ? `${progress}%` : ''}
                            </div>
                          </div>
                          
                          {/* 完成标记 */}
                          {isCompleted && (
                            <motion.div
                              className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.5, type: "spring" }}
                            >
                              <i className="fa-solid fa-check text-white text-xs"></i>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* 进度说明 */}
                  <div className={`mt-4 text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    <i className="fa-solid fa-lightbulb text-yellow-500 mr-1"></i>
                    完成学习任务并通过考试即可升级，每个等级独立考核
                  </div>
                </div>
              </motion.div>
              
              {/* 当前等级详情 - 只展示下一个要挑战的等级 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* 左侧：等级详情和学习任务 */}
                <motion.div 
                  className="lg:col-span-7"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-900' : 'bg-white'
                  } shadow-lg`}
                >
                    {displayLevelInfo && (
                      <>
                        {/* 满级卡片 */}
                        {displayLevelInfo.isMaxLevel ? (
                          <div className="text-center py-8">
                            <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${getIconStyle(displayLevelInfo.level)} text-white relative`}>
                              <i className={`fa-solid ${displayLevelInfo.level.icon} text-4xl`}></i>
                              {/* 金色流光效果 */}
                              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
                            </div>
                            <div className="inline-block px-4 py-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white rounded-full text-sm font-medium mb-4">
                              恭喜满级
                            </div>
                            <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {displayLevelInfo.level.name} {displayLevelInfo.level.title}
                            </h2>
                            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
                              {displayLevelInfo.level.description}
                            </p>
                            <div className={`p-6 rounded-xl ${
                              isDark 
                                ? 'bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border border-yellow-700/30' 
                                : 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200'
                            }`}>
                              <p className={`text-lg ${isDark ? 'text-yellow-300' : 'text-yellow-700'}`}>
                                您已达成最高等级，成为圈内传说级人物！
                              </p>
                              <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                感谢您一路以来的努力，继续守护网络安全！
                              </p>
                            </div>
                          </div>
                        ) : (
                          /* 正常等级卡片 */
                          <>
                            <div className="flex items-center mb-6">
                              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mr-4 ${getIconStyle(displayLevelInfo.level)} text-white`}>
                                <i className={`fa-solid ${displayLevelInfo.level.icon} text-2xl`}></i>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center">
                                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    {displayLevelInfo.level.name} {displayLevelInfo.level.title}
                                  </h2>
                                  {displayLevelInfo.completedCount > 0 && (
                                    <span className={`ml-3 px-2 py-0.5 text-xs rounded-full ${
                                      isDark ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'
                                    }`}>
                                      已通过 Lv{displayLevelInfo.completedCount}
                                    </span>
                                  )}
                                </div>
                                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                  {displayLevelInfo.level.description}
                                </p>
                              </div>
                            </div>
                            
                            {/* 学习任务 */}
                            <div className="mb-6">
                              <h3 className={`text-lg font-medium mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                <i className="fa-solid fa-book-open text-blue-500 mr-2"></i>
                                学习任务
                              </h3>
                              <div className="space-y-3">
                                {getCurrentLevelTasks(displayLevelInfo.level.id).length > 0 ? (
                                  getCurrentLevelTasks(displayLevelInfo.level.id).map(task => (
                                    <div key={task.id} className={`p-4 rounded-lg ${
                                      isDark ? 'bg-gray-800' : 'bg-gray-50'
                                    }`}>
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                            {task.title}
                                          </h4>
                                          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                            {task.description}
                                          </p>
                                        </div>
                                        <Link 
                                          to={task.link}
                                          className={`px-3 py-1 rounded-lg text-sm ${
                                            isDark 
                                              ? 'bg-blue-900/50 hover:bg-blue-900/70 text-blue-300' 
                                              : 'bg-blue-100 hover:bg-blue-200 text-blue-800'
                                          } transition-colors flex items-center`}
                                        >
                                          <i className="fa-solid fa-arrow-right mr-1"></i>
                                          学习
                                        </Link>
                                      </div>
                                    </div>
                                  ))
                                ) : (
                                  <div className={`p-6 text-center rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                                    <i className="fa-solid fa-book text-3xl mb-3 text-gray-500"></i>
                                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                      暂无学习任务，可直接参加考试
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* 考试按钮 */}
                            <button
                              onClick={() => startExam(displayLevelInfo.level.id)}
                              className={`w-full py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center text-lg ${
                                isDark 
                                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25' 
                                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25'
                              }`}
                            >
                              <i className="fa-solid fa-file-signature mr-2"></i>
                              参加升级考试
                            </button>
                            
                            {/* 考试说明 */}
                            <p className={`mt-4 text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                              考试包含 {examQuestionCount[displayLevelInfo.level.id] || 10} 道题目，80分及以上通过
                            </p>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
                
                {/* 右侧：等级说明和考试记录 */}
                <motion.div 
                  className="lg:col-span-5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  {/* 等级体系说明 */}
                  <div className={`p-6 rounded-xl mb-8 ${
                    isDark ? 'bg-gray-900' : 'bg-white'
                  } shadow-lg`}>
                    <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                      <i className="fa-solid fa-trophy text-yellow-500 mr-2"></i>
                      等级体系说明
                    </h2>
                    <div className="space-y-4">
                      <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        lee信安网安资质体系包含7个等级，每个等级对应不同的安全知识和技能水平。通过完成学习任务和通过考试，您可以不断提升自己的网安资质等级。
                      </p>
                      <ul className={`space-y-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        <li className="flex items-start">
                          <i className={`fa-solid fa-check-circle mt-1 mr-2 ${isDark ? 'text-green-500' : 'text-green-600'}`}></i>
                          <span>每个等级包含特定的学习任务和在线考试</span>
                        </li>
                        <li className="flex items-start">
                          <i className={`fa-solid fa-check-circle mt-1 mr-2 ${isDark ? 'text-green-500' : 'text-green-600'}`}></i>
                          <span>题库包含上万道安全题目（单选+多选），正确率80%及以上视为通过</span>
                        </li>
                        <li className="flex items-start">
                          <i className={`fa-solid fa-check-circle mt-1 mr-2 ${isDark ? 'text-green-500' : 'text-green-600'}`}></i>
                          <span>通过考试后自动升级，并获得电子证书</span>
                        </li>
                      </ul>
                      
                      {/* 考试规则说明 */}
                      <div className={`mt-4 p-4 rounded-lg ${isDark ? 'bg-blue-900/20 border border-blue-700/30' : 'bg-blue-50 border border-blue-200'}`}>
                        <h3 className={`font-bold mb-3 flex items-center ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                          <i className="fa-solid fa-scroll mr-2"></i>
                          考试规则
                        </h3>
                        <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                          <li className="flex items-start">
                            <i className={`fa-solid fa-shield-alt mt-0.5 mr-2 ${isDark ? 'text-blue-400' : 'text-blue-500'}`}></i>
                            <span>每个等级每个账号<span className="font-medium">终身仅可通过一次</span>，通过后不可重考、不可重复领取奖励</span>
                          </li>
                          <li className="flex items-start">
                            <i className={`fa-solid fa-shield-alt mt-0.5 mr-2 ${isDark ? 'text-blue-400' : 'text-blue-500'}`}></i>
                            <span>未通过考试可重考，<span className="font-medium">每日最多重考2次</span></span>
                          </li>
                          <li className="flex items-start">
                            <i className={`fa-solid fa-shield-alt mt-0.5 mr-2 ${isDark ? 'text-blue-400' : 'text-blue-500'}`}></i>
                            <span>等级必须<span className="font-medium">按顺序解锁</span>，必须通过前一等级才可考下一等级，不可跳级</span>
                          </li>
                        </ul>
                      </div>
                      
                      {/* VIP奖励说明 */}
                      <div className={`mt-4 p-4 rounded-lg ${isDark ? 'bg-gradient-to-r from-amber-900/30 to-yellow-900/30 border border-amber-700/30' : 'bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200'}`}>
                        <h3 className={`font-bold mb-3 flex items-center ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                          <i className="fa-solid fa-gift mr-2"></i>
                          考试通过奖励VIP时长
                        </h3>
                        <p className={`text-sm mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                          通过对应等级考试，即可获得相应时长的VIP权限奖励（自动发放）：
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {securityLevels.map(level => (
                            <div key={level.id} className={`flex items-center justify-between px-3 py-2 rounded ${isDark ? 'bg-gray-800/50' : 'bg-white'}`}>
                              <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{level.name}</span>
                              <span className={`text-sm ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>{getVipRewardDescription(level.id)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* 考试记录 */}
                  <div className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-900' : 'bg-white'
                  } shadow-lg`}>
                    <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                      <i className="fa-solid fa-history text-purple-500 mr-2"></i>
                      考试记录
                    </h2>
                    <div className="space-y-3">
                      {(() => {
                        // 获取所有考试记录并按时间排序（最新在前）
                        const allExamRecords = userProgress
                          .filter(progress => progress.examHistory && progress.examHistory.length > 0)
                          .flatMap(progress => 
                            progress.examHistory.map((exam, index) => ({
                              ...exam,
                              levelId: progress.levelId,
                              level: securityLevels.find(l => l.id === progress.levelId),
                              originalIndex: index
                            }))
                          )
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                        
                        if (allExamRecords.length === 0) {
                          return (
                            <div className={`p-8 text-center rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                                <i className="fa-solid fa-file-signature text-2xl text-gray-500"></i>
                              </div>
                              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                                暂无考试记录
                              </p>
                              <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                参加升级考试后，记录将显示在这里
                              </p>
                            </div>
                          );
                        }
                        
                        // 只显示最新一条记录
                        const latestExam = allExamRecords[0];
                        
                        return (
                          <>
                            <div 
                              className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                                latestExam.isPassed 
                                  ? isDark 
                                    ? 'bg-gradient-to-r from-green-900/20 to-green-800/10 border-green-800/30' 
                                    : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                                  : isDark 
                                    ? 'bg-gradient-to-r from-red-900/20 to-red-800/10 border-red-800/30' 
                                    : 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                                    latestExam.level?.color === 'gold' 
                                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                                      : latestExam.level?.color === 'purple'
                                        ? 'bg-purple-500'
                                        : latestExam.level?.color === 'red'
                                          ? 'bg-red-500'
                                          : latestExam.level?.color === 'orange'
                                            ? 'bg-orange-500'
                                            : latestExam.level?.color === 'yellow'
                                              ? 'bg-yellow-500'
                                              : latestExam.level?.color === 'green'
                                                ? 'bg-green-500'
                                                : 'bg-blue-500'
                                  } text-white`}>
                                    <i className={`fa-solid ${latestExam.level?.icon} text-sm`}></i>
                                  </div>
                                  <div>
                                    <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                      {latestExam.level?.name} {latestExam.level?.title}
                                    </span>
                                  </div>
                                </div>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                  latestExam.isPassed 
                                    ? isDark 
                                      ? 'bg-green-900/50 text-green-300 border border-green-700' 
                                      : 'bg-green-100 text-green-700 border border-green-300'
                                    : isDark 
                                      ? 'bg-red-900/50 text-red-300 border border-red-700' 
                                      : 'bg-red-100 text-red-700 border border-red-300'
                                }`}>
                                  {latestExam.isPassed ? '通过' : '未通过'}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-sm pl-11">
                                <div className="flex items-center gap-4">
                                  <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    <i className="fa-solid fa-star text-yellow-500 mr-1"></i>
                                    得分: <span className={`font-medium ${latestExam.isPassed ? 'text-green-500' : 'text-red-500'}`}>{latestExam.score}分</span>
                                  </span>
                                  <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    <i className="fa-regular fa-calendar mr-1"></i>
                                    {latestExam.date}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            {/* 查看更多按钮 */}
                            {allExamRecords.length > 1 && (
                              <button
                                onClick={() => setShowExamHistoryModal(true)}
                                className={`w-full py-3 rounded-lg border transition-all hover:shadow-md flex items-center justify-center gap-2 ${
                                  isDark 
                                    ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:border-purple-500' 
                                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:border-purple-400'
                                }`}
                              >
                                <i className="fa-solid fa-ellipsis text-purple-500"></i>
                                <span>查看更多</span>
                                <span className={`px-2 py-0.5 rounded-full text-xs ${
                                  isDark ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700'
                                }`}>
                                  {allExamRecords.length}
                                </span>
                              </button>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center py-16">
              <div className="text-center">
                <i className="fa-solid fa-lock text-4xl mb-4 text-blue-600 dark:text-blue-400"></i>
                <h3 className="text-xl font-medium mb-2">请先登录</h3>
                <p className="mb-6">登录后开始您的安全学习之旅</p>
                <Link to="/login">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    去登录
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      
      {/* 考试模态框 */}
      {showExamModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl max-h-[90vh] flex flex-col`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-file-signature text-blue-500 mr-2"></i>
                {showExamResult ? '考试结果' : `${securityLevels.find(l => l.id === currentLevelId)?.name} ${securityLevels.find(l => l.id === currentLevelId)?.title}升级考试`}
              </h3>
              <button 
                onClick={() => {
                  if (showExamResult) {
                    closeExamResult();
                  } else {
                    setShowExamModal(false);
                  }
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {showExamResult && examResult ? (
              // 考试结果页面
              <>
                <div className="flex-1 overflow-y-auto">
                  {/* 成绩概览 */}
                  <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                          examResult.isPassed 
                            ? 'bg-green-500' 
                            : 'bg-orange-500'
                        }`}>
                          <i className={`fa-solid ${examResult.isPassed ? 'fa-check' : 'fa-times'} text-white text-2xl`}></i>
                        </div>
                        <div className="ml-4">
                          <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {examResult.score}分
                          </div>
                          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            答对 {examResult.correctCount}/{examResult.totalQuestions} 题
                          </div>
                        </div>
                      </div>
                      <div className={`text-lg font-medium ${
                        examResult.isPassed 
                          ? 'text-green-500' 
                          : 'text-orange-500'
                      }`}>
                        {examResult.isPassed ? '考试通过！' : '未能通过'}
                      </div>
                    </div>
                    {examResult.isPassed && (
                      <>
                        <div className={`text-center py-2 px-4 rounded ${isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800'}`}>
                          <i className="fa-solid fa-trophy mr-2"></i>
                          恭喜您获得【{securityLevels.find(l => l.id === currentLevelId)?.title}】职称
                        </div>
                        {/* VIP奖励提示 */}
                        <div className={`mt-2 text-center py-2 px-4 rounded ${isDark ? 'bg-amber-900/30 text-amber-400' : 'bg-amber-100 text-amber-800'}`}>
                          <i className="fa-solid fa-gift mr-2"></i>
                          考试通过奖励：{getVipRewardDescription(currentLevelId)}
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* 题目解析 */}
                  <div className="space-y-4">
                    <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      <i className="fa-solid fa-list-check mr-2 text-blue-500"></i>
                      题目解析
                    </h4>
                    {currentExamQuestions.map((question, index) => {
                      const userAnswers = examAnswers[index] || [];
                      const isCorrect = question.correctAnswers.length === userAnswers.length && 
                                        question.correctAnswers.every(ans => userAnswers.includes(ans));
                      
                      return (
                        <div 
                          key={question.id}
                          className={`p-4 rounded-lg border ${
                            isCorrect
                              ? isDark ? 'border-green-600 bg-green-900/20' : 'border-green-300 bg-green-50'
                              : isDark ? 'border-red-600 bg-red-900/20' : 'border-red-300 bg-red-50'
                          }`}
                        >
                          <div className="flex items-start mb-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-0.5 ${
                              isCorrect ? 'bg-green-500' : 'bg-red-500'
                            }`}>
                              <i className={`fa-solid ${isCorrect ? 'fa-check' : 'fa-times'} text-white text-xs`}></i>
                            </div>
                            <div className="flex-1">
                              <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                {index + 1}. {question.question}
                                {question.isMultipleChoice && (
                                  <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                                    isDark ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-800'
                                  }`}>
                                    多选题
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-9 space-y-2">
                            {question.options.map((option, optIndex) => {
                              const isUserSelected = userAnswers.includes(optIndex);
                              const isCorrectAnswer = question.correctAnswers.includes(optIndex);
                              
                              return (
                                <div 
                                  key={optIndex}
                                  className={`p-2 rounded text-sm ${
                                    isCorrectAnswer
                                      ? isDark ? 'bg-green-800/50 text-green-300' : 'bg-green-200 text-green-800'
                                      : isUserSelected && !isCorrectAnswer
                                        ? isDark ? 'bg-red-800/50 text-red-300' : 'bg-red-200 text-red-800'
                                        : isDark ? 'text-gray-400' : 'text-gray-600'
                                  }`}
                                >
                                  <span className="font-medium">
                                    {String.fromCharCode(65 + optIndex)}. 
                                  </span> {option}
                                  {isCorrectAnswer && <span className="ml-2 text-green-400">✓ 正确答案</span>}
                                  {isUserSelected && !isCorrectAnswer && <span className="ml-2 text-red-400">✗ 您的选择</span>}
                                </div>
                              );
                            })}
                            
                            <div className={`mt-3 p-3 rounded ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <i className="fa-solid fa-lightbulb text-yellow-500 mr-2"></i>
                                <strong>解析：</strong>{question.explanation}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={closeExamResult}
                    className={`px-8 py-3 rounded-lg font-medium transition-colors flex items-center ${
                      examResult.isPassed
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : isDark 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <i className="fa-solid fa-check mr-2"></i>
                    确定
                  </button>
                </div>
              </>
            ) : (
              // 考试答题页面
              <>
                <div className="flex-1 overflow-y-auto">
                  {currentExamQuestions.map((question, index) => (
                    <div 
                      key={question.id}
                      className={`mb-8 ${index !== currentExamQuestionIndex ? 'hidden' : ''}`}
                    >
                      <div className={`text-lg font-medium mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {index + 1}. {question.question}
                        {question.isMultipleChoice && (
                          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                            isDark ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-800'
                          }`}>
                            多选题
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        {question.options.map((option, optionIndex) => {
                          const currentAnswers = examAnswers[currentExamQuestionIndex] || [];
                          const isSelected = currentAnswers.includes(optionIndex);
                          return (
                            <button
                              key={optionIndex}
                              onClick={() => submitAnswer(optionIndex, question.isMultipleChoice)}
                              className={`w-full text-left p-4 rounded-lg border ${
                                isDark 
                                  ? isSelected
                                    ? 'border-blue-500 bg-blue-900/20 text-blue-300'
                                    : 'border-gray-700 bg-gray-800 text-gray-300'
                                  : isSelected
                                    ? 'border-blue-500 bg-blue-50 text-blue-800'
                                    : 'border-gray-200 bg-white text-gray-700'
                              } transition-colors flex items-center`}
                            >
                              <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center border ${
                                isSelected
                                  ? isDark ? 'border-blue-500' : 'border-blue-500'
                                  : isDark ? 'border-gray-600' : 'border-gray-300'
                              }`}>
                                {isSelected && (
                                  question.isMultipleChoice ? (
                                    <div className={`w-2.5 h-2.5 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-500'}`}></div>
                                  ) : (
                                    <div className={`w-3 h-1.5 bg-blue-500 rotate-45 ml-0.5`}></div>
                                  )
                                )}
                              </div>
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 flex justify-between items-center">
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    第 {currentExamQuestionIndex + 1}/{currentExamQuestions.length} 题
                  </div>
                  <button
                    onClick={nextQuestion}
                    disabled={!(examAnswers[currentExamQuestionIndex]?.length > 0) && !currentExamQuestions[currentExamQuestionIndex].isMultipleChoice}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center ${
                      !(examAnswers[currentExamQuestionIndex]?.length > 0) && !currentExamQuestions[currentExamQuestionIndex].isMultipleChoice
                        ? isDark 
                          ? 'bg-gray-700 text-gray-400' 
                          : 'bg-gray-300 text-gray-500'
                        : isDark 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {currentExamQuestionIndex === currentExamQuestions.length - 1 ? (
                      <>
                        <i className="fa-solid fa-check mr-2"></i>
                        提交考试
                      </>
                    ) : (
                      <>
                        下一题
                        <i className="fa-solid fa-arrow-right ml-2"></i>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
      
      {/* 证书模态框 */}
      {showCertificateModal && selectedCertificate && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-4xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-certificate text-yellow-500 mr-2"></i>
网安资质证书
              </h3>
              <button 
                onClick={() => setShowCertificateModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {/* 顶部醒目提示 */}
            <div className={`mb-6 p-4 rounded-lg text-center ${
              isDark ? 'bg-gradient-to-r from-green-900/50 to-emerald-900/50 border border-green-500/30' : 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200'
            }`}>
              <div className="flex items-center justify-center gap-3">
                <i className="fa-solid fa-trophy text-2xl text-yellow-500"></i>
                <span className={`text-lg font-bold ${isDark ? 'text-green-300' : 'text-green-700'}`}>
                  恭喜！已成功获得 {securityLevels.find(l => l.id === selectedCertificate.levelId)?.name} 等级认证
                </span>
                <i className="fa-solid fa-trophy text-2xl text-yellow-500"></i>
              </div>
              <div className={`mt-2 flex items-center justify-center gap-2 ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>
                <i className="fa-solid fa-crown text-purple-500"></i>
                <span className="font-medium">
                  并获得 {securityLevels.find(l => l.id === selectedCertificate.levelId)?.vipReward} VIP时长奖励
                </span>
                <i className="fa-solid fa-crown text-purple-500"></i>
              </div>
            </div>
            
            <div className="flex flex-col items-center">
              {/* 证书展示 - 所有等级统一使用Canvas图片 */}
              {selectedCertificate.certificateUrl && (
                <div className="mb-6">
                  <img 
                    src={selectedCertificate.certificateUrl} 
                    alt="网安资质证书" 
                    className="max-w-full h-auto rounded-lg border-4 border-gray-200 dark:border-gray-700"
                  />
                </div>
              )}
              
              {/* 底部说明文字 */}
              <div className={`text-center p-4 rounded-lg w-full ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  <i className="fa-solid fa-info-circle mr-2 text-blue-500"></i>
                  完整证书可在 <span className="font-medium">个人中心 - 网安资质</span> 内查看、下载与保存
                </p>
              </div>
              
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setShowCertificateModal(false)}
                  className={`px-8 py-3 rounded-lg font-medium transition-colors flex items-center ${
                    isDark 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white' 
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                  }`}
                >
                  <i className="fa-solid fa-check mr-2"></i>
                  我知道了
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* 考试历史记录弹窗 */}
      {showExamHistoryModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-2xl max-h-[80vh] rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl flex flex-col`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            {/* 弹窗标题 */}
            <div className={`flex items-center justify-between p-6 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
              <h2 className={`text-xl font-bold flex items-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <i className="fa-solid fa-history text-purple-500 mr-2"></i>
                完整考试记录
              </h2>
              <button
                onClick={() => setShowExamHistoryModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {/* 记录列表 */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-3">
                {(() => {
                  // 获取所有考试记录并按时间排序（最新在前）
                  const allExamRecords = userProgress
                    .filter(progress => progress.examHistory && progress.examHistory.length > 0)
                    .flatMap(progress => 
                      progress.examHistory.map((exam, index) => ({
                        ...exam,
                        levelId: progress.levelId,
                        level: securityLevels.find(l => l.id === progress.levelId),
                        originalIndex: index
                      }))
                    )
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                  
                  return allExamRecords.map((exam, index) => (
                    <motion.div 
                      key={`${exam.levelId}-${exam.originalIndex}-${index}`}
                      className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                        exam.isPassed 
                          ? isDark 
                            ? 'bg-gradient-to-r from-green-900/20 to-green-800/10 border-green-800/30' 
                            : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                          : isDark 
                            ? 'bg-gradient-to-r from-red-900/20 to-red-800/10 border-red-800/30' 
                            : 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                            exam.level?.color === 'gold' 
                              ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                              : exam.level?.color === 'purple'
                                ? 'bg-purple-500'
                                : exam.level?.color === 'red'
                                  ? 'bg-red-500'
                                  : exam.level?.color === 'orange'
                                    ? 'bg-orange-500'
                                    : exam.level?.color === 'yellow'
                                      ? 'bg-yellow-500'
                                      : exam.level?.color === 'green'
                                        ? 'bg-green-500'
                                        : 'bg-blue-500'
                          } text-white`}>
                            <i className={`fa-solid ${exam.level?.icon} text-sm`}></i>
                          </div>
                          <div>
                            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {exam.level?.name} {exam.level?.title}
                            </span>
                          </div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          exam.isPassed 
                            ? isDark 
                              ? 'bg-green-900/50 text-green-300 border border-green-700' 
                              : 'bg-green-100 text-green-700 border border-green-300'
                            : isDark 
                              ? 'bg-red-900/50 text-red-300 border border-red-700' 
                              : 'bg-red-100 text-red-700 border border-red-300'
                        }`}>
                          {exam.isPassed ? '通过' : '未通过'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm pl-11">
                        <div className="flex items-center gap-4">
                          <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            <i className="fa-solid fa-star text-yellow-500 mr-1"></i>
                            得分: <span className={`font-medium ${exam.isPassed ? 'text-green-500' : 'text-red-500'}`}>{exam.score}分</span>
                          </span>
                          <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            <i className="fa-regular fa-calendar mr-1"></i>
                            {exam.date}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ));
                })()}
              </div>
            </div>
            
            {/* 底部统计 */}
            <div className={`p-6 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {(() => {
                    const allExamRecords = userProgress
                      .filter(progress => progress.examHistory && progress.examHistory.length > 0)
                      .flatMap(progress => progress.examHistory);
                    const passedCount = allExamRecords.filter(e => e.isPassed).length;
                    const totalScore = allExamRecords.reduce((sum, e) => sum + e.score, 0);
                    const avgScore = allExamRecords.length > 0 ? Math.round(totalScore / allExamRecords.length) : 0;
                    return (
                      <>
                        <span className="mr-4">
                          <i className="fa-solid fa-check-circle text-green-500 mr-1"></i>
                          通过: <span className="font-medium text-green-500">{passedCount}</span> / {allExamRecords.length}
                        </span>
                        <span>
                          <i className="fa-solid fa-chart-line text-blue-500 mr-1"></i>
                          平均分: <span className="font-medium text-blue-500">{avgScore}分</span>
                        </span>
                      </>
                    );
                  })()}
                </div>
                <button
                  onClick={() => setShowExamHistoryModal(false)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    isDark 
                      ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  关闭
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}

// 根据颜色名称返回对应的Tailwind类
function getColorClass(color: string): string {
  const colorMap: Record<string, string> = {
    "blue": "bg-blue-600 text-blue-600",
    "green": "bg-green-600 text-green-600",
    "yellow": "bg-yellow-500 text-yellow-500",
    "orange": "bg-orange-500 text-orange-500",
    "red": "bg-red-600 text-red-600",
    "purple": "bg-purple-600 text-purple-600",
    "gold": "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-yellow-500"
  };
  
  return colorMap[color] || "bg-blue-600 text-blue-600";
}

// 获取等级图标样式类（带光效）
function getIconStyle(level: SecurityLevel): string {
  const baseClasses: Record<string, string> = {
    "blue": "bg-blue-600 shadow-blue-500/50",
    "green": "bg-green-600 shadow-green-500/50",
    "yellow": "bg-yellow-500 shadow-yellow-500/50",
    "orange": "bg-orange-500 shadow-orange-500/50",
    "red": "bg-red-600 shadow-red-500/50",
    "purple": "bg-purple-600 shadow-purple-500/50",
    "gold": "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-yellow-400/70"
  };
  
  const glowIntensity = {
    1: "shadow-lg",
    2: "shadow-lg",
    3: "shadow-xl",
    4: "shadow-xl",
    5: "shadow-2xl",
    6: "shadow-2xl",
    7: "shadow-[0_0_30px_10px_rgba(251,191,36,0.5)]"
  };
  
  const base = baseClasses[level.color] || baseClasses["blue"];
  const glow = glowIntensity[level.id as keyof typeof glowIntensity] || "shadow-lg";
  
  // Lv7 特殊金色流光效果
  if (level.id === 7) {
    return `bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-[0_0_30px_10px_rgba(251,191,36,0.5)] animate-pulse`;
  }
  
  return `${base} ${glow}`;
}