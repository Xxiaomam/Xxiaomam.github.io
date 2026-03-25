import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "@/contexts/authContext";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { generateCertificate as generateCertificateFromUtil, getOfficialLevelName, SecurityLevel as SecurityLevelUtil } from "@/utils/certificateGenerator";

// 网安资质段位定义
interface SecurityLevel {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface UserLevelProgress {
  levelId: number;
  progress: number;
  isCompleted: boolean;
  examHistory: any[];
}

const securityLevels: SecurityLevel[] = [
  {
    id: 1,
    name: "Lv1",
    title: "脚本小白",
    description: "刚入坑的小萌新，除了会运行脚本啥也不会，但有一颗想成为大牛的心",
    icon: "fa-terminal",
    color: "blue"
  },
  {
    id: 2,
    name: "Lv2",
    title: "隐私摸鱼师",
    description: "摸鱼也讲究安全，懂得保护自己的隐私，老板看不了你的屏幕",
    icon: "fa-user-secret",
    color: "green"
  },
  {
    id: 3,
    name: "Lv3",
    title: "网页防火墙侠",
    description: "Web安全初入门，能防住三成攻击，剩下七成靠运气和百度",
    icon: "fa-shield-halved",
    color: "yellow"
  },
  {
    id: 4,
    name: "Lv4",
    title: "内网寻宝学徒",
    description: "拿到shell后不急着提权，先在内网里东瞅瞅西看看，寻找宝藏",
    icon: "fa-magnifying-glass",
    color: "orange"
  },
  {
    id: 5,
    name: "Lv5",
    title: "内网摸金校尉",
    description: "内网横着走，域控是家常便饭，黄金票据只是入门操作",
    icon: "fa-skull",
    color: "red"
  },
  {
    id: 6,
    name: "Lv6",
    title: "安全架构学徒",
    description: "从攻击者视角转防守者视角，开始研究怎么让攻击者头皮发麻",
    icon: "fa-sitemap",
    color: "purple"
  },
  {
    id: 7,
    name: "Lv7",
    title: "安全守塔大魔王",
    description: "全网安全由你守护，攻防两端皆有建树，圈内传说级人物",
    icon: "fa-crown",
    color: "gold"
  }
];

export default function Profile() {
  const { isDark } = useTheme();
  const { user, isAuthenticated, updateUser } = useContext(AuthContext);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [showVipPrivileges, setShowVipPrivileges] = useState(false);
  
  // 网安资质相关状态
  const [userProgress, setUserProgress] = useState<UserLevelProgress[]>([]);
  const [showCertificatesModal, setShowCertificatesModal] = useState(false);
  
  // 文章投稿相关状态
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitArticle, setSubmitArticle] = useState({
    title: '',
    content: '',
    category: '',
    tags: ''
  });
  
  // 加载用户网安资质进度
  useEffect(() => {
    if (user) {
      const userId = user.id;
      
      // 加载进度
      const savedProgress = localStorage.getItem(`securityLevelProgress_${userId}`);
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
    }
  }, [user]);
  
  // 计算当前显示的等级（显示已获得的最高等级称号）
  const getDisplayLevel = (): { level: SecurityLevel; isMaxLevel: boolean; completedLevel: number; hasAnyLevel: boolean } | null => {
    if (!userProgress.length) {
      // 没有进度数据，显示Lv1作为目标
      return { level: securityLevels[0], isMaxLevel: false, completedLevel: 0, hasAnyLevel: false };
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
        completedLevel: maxCompletedLevel,
        hasAnyLevel: true
      };
    }
    
    // 如果有已完成的等级，显示最高已完成的等级
    if (maxCompletedLevel > 0) {
      const completedLevel = securityLevels.find(l => l.id === maxCompletedLevel);
      if (completedLevel) {
        return { 
          level: completedLevel, 
          isMaxLevel: false, 
          completedLevel: maxCompletedLevel,
          hasAnyLevel: true
        };
      }
    }
    
    // 没有完成任何等级，显示Lv1作为目标
    return { level: securityLevels[0], isMaxLevel: false, completedLevel: 0, hasAnyLevel: false };
  };

  // 获取正式等级名称（统一使用正式名称，不显示趣味称号）
  const getOfficialLevelName = (levelId: number): string => {
    const officialNames: Record<number, string> = {
      1: '安全小白',
      2: '安全服务初级',
      3: '安全服务中级',
      4: '安全服务高级',
      5: '安全工程师',
      6: '高级安全工程师',
      7: '安全技术专家'
    };
    return officialNames[levelId] || '安全小白';
  };

  // 生成专业证书图片 - 使用统一的证书生成工具
  const generateCertificate = (
    level: SecurityLevel, 
    username: string, 
    date: string, 
    score: number
  ): string => {
    return generateCertificateFromUtil(level as SecurityLevelUtil, username, date, score);
  };

  // 保留getOfficialLevelName函数用于显示（如果需要可以覆盖导入的版本）
  const displayOfficialLevelName = (levelId: number): string => {
    return getOfficialLevelName(levelId);
  };

  // 下载证书
  const downloadCertificate = (
    level: SecurityLevel, 
    username: string, 
    date: string, 
    score: number
  ) => {
    const certUrl = generateCertificate(level, username, date, score);
    if (!certUrl) {
      toast.error('证书生成失败');
      return;
    }
    
    const link = document.createElement('a');
    link.href = certUrl;
    link.download = "Lee信安_" + level.name + "_" + getOfficialLevelName(level.id) + "_证书.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('证书已下载');
  };
  
  // 预览证书
  const previewCertificate = (
    level: SecurityLevel, 
    username: string, 
    date: string, 
    score: number
  ) => {
    // 所有等级统一使用 Canvas 版本
    const certUrl = generateCertificate(level, username, date, score);
    if (!certUrl) {
      toast.error('证书生成失败');
      return;
    }
    
    // 打开新窗口预览
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      const htmlContent = '<!DOCTYPE html><html><head><title>证书预览 - ' + level.name + ' ' + getOfficialLevelName(level.id) + '</title><style>body{margin:0;padding:20px;background:#f5f5f5;display:flex;justify-content:center;align-items:center;min-height:100vh}img{max-width:100%;height:auto;box-shadow:0 4px 20px rgba(0,0,0,0.15);border-radius:4px}</style></head><body><img src="' + certUrl + '" alt="证书" /></body></html>';
      newWindow.document.write(htmlContent);
      newWindow.document.close();
    }
  };
  
  // 获取进度条颜色类
  const getProgressColor = (color: string): string => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      yellow: 'bg-yellow-500',
      orange: 'bg-orange-500',
      red: 'bg-red-500',
      purple: 'bg-purple-500',
      gold: 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500'
    };
    return colorMap[color] || 'bg-blue-500';
  };
  
  // 获取图标样式（带光效，等级越高越精致）
  const getIconStyle = (level: SecurityLevel): string => {
    const baseClasses: Record<string, string> = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      yellow: 'bg-yellow-500',
      orange: 'bg-orange-500',
      red: 'bg-red-500',
      purple: 'bg-purple-500',
      gold: 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500'
    };
    
    const glowIntensity: Record<number, string> = {
      1: 'shadow-lg shadow-blue-500/30',
      2: 'shadow-lg shadow-green-500/30',
      3: 'shadow-xl shadow-yellow-500/40',
      4: 'shadow-xl shadow-orange-500/40',
      5: 'shadow-2xl shadow-red-500/50',
      6: 'shadow-2xl shadow-purple-500/50',
      7: 'shadow-[0_0_25px_8px_rgba(251,191,36,0.5)]'
    };
    
    const base = baseClasses[level.color] || baseClasses['blue'];
    const glow = glowIntensity[level.id] || 'shadow-lg';
    
    // Lv7 特殊金色流光效果
    if (level.id === 7) {
      return `bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-[0_0_25px_8px_rgba(251,191,36,0.5)]`;
    }
    
    return `${base} ${glow}`;
  };
  
  // 获取等级发光颜色
  const getLevelGlow = (color: string): string => {
    const glowMap: Record<string, string> = {
      blue: 'rgba(59, 130, 246, 0.5)',
      green: 'rgba(34, 197, 94, 0.5)',
      yellow: 'rgba(234, 179, 8, 0.5)',
      orange: 'rgba(249, 115, 22, 0.5)',
      red: 'rgba(239, 68, 68, 0.5)',
      purple: 'rgba(168, 85, 247, 0.5)',
      gold: 'rgba(251, 191, 36, 0.6)'
    };
    return glowMap[color] || 'rgba(59, 130, 246, 0.5)';
  };
  
  const displayLevelInfo = getDisplayLevel();
  
  // 获取用户的收藏数量和阅读数量
  const getStats = () => {
    if (!user) return { favorites: 0, reads: 0 };
    
    const userId = user.id;
    const savedFavorites = localStorage.getItem(`favorites_${userId}`);
    const favorites = savedFavorites ? JSON.parse(savedFavorites).length : 0;
    
    const savedReadCount = localStorage.getItem(`readCount_${userId}`);
    const reads = savedReadCount ? parseInt(savedReadCount) : 0;
    
    return { favorites, reads };
  };
  
  const stats = getStats();
  
  // 处理编辑信息
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 处理头像上传
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatarPreview(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  // 保存修改
  const handleSaveChanges = () => {
    if (!user) return;
    
    // 验证新密码（如果有）
    if (editData.newPassword) {
      if (editData.newPassword !== editData.confirmNewPassword) {
        toast.error("两次输入的密码不一致");
        return;
      }
      
      if (editData.newPassword.length < 8) {
        toast.error("密码长度至少为8位");
        return;
      }
    }
    
    // 准备更新的用户数据
    const updatedData: any = {
      username: editData.username,
      email: editData.email,
    };
    
    // 如果有新密码，添加到更新数据中
    if (editData.newPassword) {
      updatedData.password = editData.newPassword;
    }
    
    // 如果有新头像，添加到更新数据中
    if (avatarPreview !== user.avatar) {
      updatedData.avatar = avatarPreview;
    }
    
    // 更新用户信息
    updateUser(updatedData);
    
    // 更新本地存储中的注册用户信息
    if (editData.newPassword) {
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = registeredUsers.findIndex((u: any) => u.id === user.id);
      
      if (userIndex !== -1) {
        registeredUsers[userIndex] = {
          ...registeredUsers[userIndex],
          ...updatedData
        };
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      }
    }
    
    // 重置状态
    setIsEditMode(false);
    setEditData({
      username: editData.username,
      email: editData.email,
      newPassword: '',
      confirmNewPassword: '',
    });
    
    toast.success("个人信息更新成功");
   };
   
   return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {isAuthenticated && user ? (
            <>
               {/* 页面标题 */}
               <div className="mb-6">
                 <motion.h1 
                   className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.5 }}
                 >
                   {user.isAdmin ? (
                     <span><i className="fa-solid fa-crown text-yellow-500 mr-2 text-sm"></i>管理员中心</span>
                   ) : (
                     <span><i className="fa-solid fa-user text-blue-500 mr-2 text-sm"></i>个人中心</span>
                   )}
                 </motion.h1>
               </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 左侧：个人信息 */}
                <motion.div 
                  className={`col-span-1 p-5 rounded-xl ${
                    isDark ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-100'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-center mb-5">
                    {/* 头像 */}
                    <div className="relative w-24 h-24 rounded-full mx-auto mb-3 overflow-hidden">
                      {avatarPreview ? (
                        <img 
                          src={avatarPreview} 
                          alt={user.username} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className={`w-full h-full flex items-center justify-center text-2xl ${
                          isDark ? 'bg-gray-800 text-blue-400' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                      )}
                      {isEditMode && (
                        <label className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs py-1.5 cursor-pointer">
                          更换头像
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden"
                            onChange={handleAvatarUpload}
                          />
                        </label>
                      )}
                    </div>
                    
                    {/* 用户名 */}
                    {isEditMode ? (
                      <input
                        type="text"
                        name="username"
                        value={editData.username}
                        onChange={handleEditChange}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          isDark 
                            ? 'bg-gray-800 border-gray-700 text-white' 
                            : 'bg-white border-gray-200 text-gray-700'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center mb-2`}
                        placeholder="请输入用户名"
                      />
                    ) : (
                       <div className="flex items-center justify-center">
                         <h2 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                           {user.username}
                         </h2>
                         {user.isVIP && (
                           <span className="ml-2 text-xs bg-amber-500/90 text-white px-1.5 py-0.5 rounded-full flex items-center">
                             <i className="fa-solid fa-crown mr-1 text-[8px]"></i> VIP
                           </span>
                         )}
                       </div>
                    )}
                    
                    {/* 邮箱 */}
                    {isEditMode ? (
                      <input
                        type="email"
                        name="email"
                        value={editData.email}
                        onChange={handleEditChange}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          isDark 
                            ? 'bg-gray-800 border-gray-700 text-white' 
                            : 'bg-white border-gray-200 text-gray-700'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center`}
                        placeholder="请输入邮箱地址"
                      />
                    ) : (
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {user.email}
                      </p>
                    )}
                    
                    {/* 可用积分 - 点击跳转积分兑换VIP */}
                    <Link to="/vip-subscribe" className="flex items-center justify-center mt-3">
                      <div className={`px-3 py-1.5 rounded-full ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'} flex items-center cursor-pointer transition-colors`}>
                        <i className="fa-solid fa-coins text-yellow-500 mr-2 text-xs"></i>
                        <span className={`${isDark ? 'text-gray-400' : 'text-gray-500'} text-xs`}>积分：</span>
                        <span className="font-semibold text-yellow-500 ml-1 text-sm">{user.points || 0}</span>
                        <i className="fa-solid fa-arrow-right text-xs text-gray-400 ml-2"></i>
                      </div>
                    </Link>
                  </div>
                  
                  {/* 注册信息 */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className={`${isDark ? 'text-gray-500' : 'text-gray-400'}`}>注册时间</span>
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {user.registerDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`${isDark ? 'text-gray-500' : 'text-gray-400'}`}>上次登录</span>
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {user.lastLogin || '首次登录'}
                      </span>
                    </div>
                  </div>
                  
                  {/* 编辑按钮 */}
                  {!isEditMode ? (
                    <button 
                      onClick={() => {
                        setIsEditMode(true);
                        setEditData({
                          username: user.username,
                          email: user.email || '',
                          newPassword: '',
                          confirmNewPassword: '',
                        });
                      }}
                      className={`w-full mt-5 py-2 rounded-lg text-sm ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                      } transition-colors flex items-center justify-center`}
                    >
                      <i className="fa-solid fa-pen-to-square mr-2 text-xs"></i>
                      编辑个人信息
                    </button>
                  ) : (
                    <div className="flex space-x-2 mt-5">
                      <button 
                        onClick={handleSaveChanges}
                        className={`flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm transition-colors flex items-center justify-center`}
                      >
                        <i className="fa-solid fa-check mr-2 text-xs"></i>
                        保存
                      </button>
                      <button 
                        onClick={() => {
                          setIsEditMode(false);
                        }}
                        className={`flex-1 py-2 rounded-lg text-sm ${
                          isDark 
                            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700' 
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                        } transition-colors flex items-center justify-center`}
                      >
                        <i className="fa-solid fa-times mr-2 text-xs"></i>取消
                      </button>
                    </div>
                  )}
                  
                  {/* 网安资质卡片 - 放在编辑按钮下方 */}
                  {displayLevelInfo && !isEditMode && (
                    <motion.div 
                      className={`mt-5 p-4 rounded-xl ${
                        isDark 
                          ? 'bg-gray-800/50 border border-gray-700' 
                          : 'bg-gray-50 border border-gray-100'
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                          <i className="fa-solid fa-medal text-yellow-500 mr-2"></i>网安资质
                        </h3>
                        <Link to="/security-level">
                          <button className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors flex items-center ${
                            isDark 
                              ? 'bg-gray-700 hover:bg-gray-600 text-blue-400' 
                              : 'bg-blue-100 hover:bg-blue-200 text-blue-600'
                          }`}>
                            <i className="fa-solid fa-arrow-right mr-1"></i>
                            前往考试
                          </button>
                        </Link>
                      </div>
                      
                      {/* 当前称号展示 - 显示已获得的最高等级 */}
                      {displayLevelInfo.hasAnyLevel ? (
                        <div className={`p-4 rounded-xl ${
                          displayLevelInfo.isMaxLevel 
                            ? isDark 
                              ? 'bg-gradient-to-br from-yellow-900/30 to-orange-900/20 border border-yellow-700/30' 
                              : 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200'
                            : isDark
                              ? 'bg-gray-700/50 border border-gray-600'
                              : 'bg-white border border-gray-200'
                        }`}>
                          <div className="flex items-center mb-3">
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mr-4 ${
                              displayLevelInfo.isMaxLevel 
                                ? 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-[0_0_25px_8px_rgba(251,191,36,0.4)] animate-pulse' 
                                : getIconStyle(displayLevelInfo.level)
                            } text-white relative`}>
                              <i className={`fa-solid ${displayLevelInfo.level.icon} text-2xl`}></i>
                              {displayLevelInfo.isMaxLevel && (
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/30 to-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center">
                                <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                  {displayLevelInfo.level.name} {displayLevelInfo.level.title}
                                </span>
                                {displayLevelInfo.isMaxLevel && (
                                  <span className="ml-2 px-2 py-0.5 text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full animate-pulse">
                                    满级
                                  </span>
                                )}
                              </div>
                              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                                {displayLevelInfo.level.description}
                              </p>
                            </div>
                          </div>
                          
                          {/* 查看证书按钮 */}
                          <button 
                            onClick={() => setShowCertificatesModal(true)}
                            className={`w-full py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center ${
                              isDark 
                                ? 'bg-gradient-to-r from-yellow-600/80 to-orange-600/80 hover:from-yellow-600 hover:to-orange-600 text-white' 
                                : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white'
                            }`}
                          >
                            <i className="fa-solid fa-certificate mr-2"></i>
                            查看我的证书 ({userProgress.filter(p => p.isCompleted).length})
                          </button>
                        </div>
                      ) : (
                        /* 没有获得任何等级 */
                        <div className={`p-6 rounded-xl text-center ${
                          isDark ? 'bg-gray-700/50 border border-gray-600' : 'bg-white border border-gray-200'
                        }`}>
                          <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                            isDark ? 'bg-gray-600' : 'bg-gray-100'
                          }`}>
                            <i className={`fa-solid fa-graduation-cap text-xl ${isDark ? 'text-gray-400' : 'text-gray-500'}`}></i>
                          </div>
                          <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            暂未获得网安资质称号
                          </p>
                          <Link to="/security-level">
                            <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                              isDark 
                                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                                : 'bg-blue-500 hover:bg-blue-600 text-white'
                            }`}>
                              去挑战 Lv1 脚本小白
                            </button>
                          </Link>
                        </div>
                      )}
                      
                      {/* 精美进度条 - 显示全部7个等级 */}
                      <div className="mt-4">
                        {/* 分段进度条 */}
                        <div className="flex gap-1 h-2">
                          {securityLevels.map((level, index) => {
                            const isCompleted = index < displayLevelInfo.completedLevel;
                            const isCurrent = index === displayLevelInfo.completedLevel && !displayLevelInfo.isMaxLevel;
                            
                            return (
                              <div 
                                key={level.id}
                                className="flex-1 relative group"
                              >
                                <div 
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    isCompleted 
                                      ? getProgressColor(level.color)
                                      : isCurrent
                                        ? `${getProgressColor(level.color)} opacity-50`
                                        : isDark ? 'bg-gray-700' : 'bg-gray-200'
                                  }`}
                                  style={{
                                    boxShadow: isCompleted ? `0 0 8px ${getLevelGlow(level.color)}` : 'none'
                                  }}
                                ></div>
                                
                                {/* 等级图标指示器 */}
                                <div 
                                  className={`absolute -top-6 left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-[8px] transition-all ${
                                    isCompleted 
                                      ? `${getProgressColor(level.color)} text-white shadow-lg`
                                      : isDark ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'
                                  }`}
                                  style={{
                                    boxShadow: isCompleted ? `0 0 10px ${getLevelGlow(level.color)}` : 'none'
                                  }}
                                >
                                  <i className={`fa-solid ${level.icon}`}></i>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* 等级名称 */}
                        <div className="flex justify-between mt-7">
                          {securityLevels.map((level, index) => {
                            const isCompleted = index < displayLevelInfo.completedLevel;
                            return (
                              <span 
                                key={level.id}
                                className={`text-[10px] text-center flex-1 ${
                                  isCompleted 
                                    ? isDark ? 'text-gray-300 font-medium' : 'text-gray-700 font-medium'
                                    : isDark ? 'text-gray-600' : 'text-gray-400'
                                }`}
                              >
                                {level.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
                
                {/* 右侧：安全统计和设置 */}
                <div className="col-span-1 md:col-span-2">
                  {/* 安全统计 */}
                  <motion.div 
                    className={`p-6 rounded-xl mb-8 ${
                      isDark ? 'bg-gray-900' : 'bg-white'
                    } shadow-md`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      <i className="fa-solid fa-shield-alt text-green-500 mr-2"></i>使用统计
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-orange-50'} text-center`}>
                        <div className="text-3xl font-bold text-orange-500 mb-2">
                          {JSON.parse(localStorage.getItem('article_submissions') || '[]').filter((s: any) => s.authorId === user?.id).length}
                        </div>
                        <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          投稿文章
                        </div>
                      </div>
                      
                      <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-blue-50'} text-center`}>
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                          {stats.reads}
                        </div>
                        <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          阅读文章
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* 快捷入口 */}
                  <motion.div 
                    className={`p-6 rounded-xl ${
                      isDark ? 'bg-gray-900' : 'bg-white'
                    } shadow-md`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      <i className="fa-solid fa-th-large text-blue-500 mr-2"></i>快捷入口
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-4">
                         {user.isAdmin ? (
                           <Link to="/admin" className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-blue-500/30 border border-gray-700' : 'bg-gray-50 hover:bg-white hover:border-blue-300 border border-gray-100'} transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5 hover:scale-[1.01]`}>
                             <div className="flex items-center justify-between">
                               <div className="flex items-center">
                                 <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-purple-900/30' : 'bg-purple-50'} flex items-center justify-center text-purple-600 dark:text-purple-400 mr-4`}>
                                   <i className="fa-solid fa-cog"></i>
                                 </div>
                                 <div>
                                   <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>管理后台</h4>
                                   <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>管理用户和文章</p>
                                 </div>
                               </div>
                               <i className={`fa-solid ${isDark ? 'text-gray-400' : 'text-gray-600'}`}></i>
                             </div>
                           </Link>
                         ) : (
                            <>
                            {/* 我的收藏 */}
                            <Link to="/favorites" className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-purple-500/30 border border-gray-700' : 'bg-gray-50 hover:bg-white hover:border-purple-300 border border-gray-100'} transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-0.5 hover:scale-[1.01]`}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                  <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-purple-900/30' : 'bg-purple-50'} flex items-center justify-center text-purple-600 dark:text-purple-400 mr-4`}>
                                    <i className="fa-solid fa-bookmark"></i>
                                  </div>
                                  <div>
                                    <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>我的收藏</h4>
                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>查看您收藏的文章</p>
                                  </div>
                                </div>
                                <i className={`fa-solid ${isDark ? 'text-gray-400' : 'text-gray-600'}`}></i>
                              </div>
                            </Link>
                            
                            {/* 文章投稿入口 */}
                            <div 
                              onClick={() => setShowSubmitModal(true)} 
                              className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-orange-500/30 border border-gray-700' : 'bg-gray-50 hover:bg-white hover:border-orange-300 border border-gray-100'} transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-0.5 hover:scale-[1.01] cursor-pointer`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                  <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-orange-900/30' : 'bg-orange-50'} flex items-center justify-center text-orange-600 dark:text-orange-400 mr-4`}>
                                    <i className="fa-solid fa-pen-to-square"></i>
                                  </div>
                                  <div>
                                    <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>文章投稿</h4>
                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>投稿文章，审核通过获得积分</p>
                                  </div>
                                </div>
                                <i className={`fa-solid ${isDark ? 'text-gray-400' : 'text-gray-600'}`}></i>
                              </div>
                            </div>
                            
                            {/* 我的邀请码 */}
                            <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-white'} border border-dashed ${isDark ? 'border-purple-500/30 hover:border-purple-400/50' : 'border-purple-200 hover:border-purple-300'} transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-0.5 hover:scale-[1.01]`}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                  <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-purple-900/30' : 'bg-purple-50'} flex items-center justify-center text-purple-600 dark:text-purple-400 mr-4`}>
                                    <i className="fa-solid fa-gift"></i>
                                  </div>
                                  <div>
                                    <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>我的邀请码</h4>
                                    <p className={`font-mono text-sm ${isDark ? 'text-purple-400' : 'text-purple-600'} font-semibold tracking-wider`}>
                                      {user.inviteCode || 'N/A'}
                                    </p>
                                  </div>
                                </div>
                                <button 
                                  onClick={() => {
                                    if (user.inviteCode) {
                                      navigator.clipboard.writeText(user.inviteCode);
                                      alert('邀请码已复制到剪贴板');
                                    }
                                  }}
                                  className={`px-3 py-1.5 rounded-lg ${isDark ? 'bg-purple-600 hover:bg-purple-500' : 'bg-purple-500 hover:bg-purple-600'} text-white text-sm font-medium transition-colors`}
                                >
                                  <i className="fa-solid fa-copy mr-1"></i>复制
                                </button>
                              </div>
                            </div>
                            
                            {/* VIP会员卡片 */}
                             {!user.isVIP ? (
                               <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-amber-500/30 border border-gray-700' : 'bg-gray-50 hover:bg-white hover:border-amber-300 border border-gray-100'} transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-0.5 hover:scale-[1.01]`}>
                                 <div className="flex items-center justify-between">
                                   <div className="flex items-center">
                                     <div className={`w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500 mr-4`}>
                                       <i className="fa-solid fa-crown"></i>
                                     </div>
                                     <div>
                                       <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>开通VIP会员</h4>
                                       <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>解锁所有付费文章和专属工具</p>
                                     </div>
                                   </div>
                                    <Link to="/vip-subscribe">
                                      <button 
                                        className={`px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium transition-colors`}
                                      >
                                        立即开通
                                      </button>
                                    </Link>
                                 </div>
                               </div>
                             ) : (
                               <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-amber-500/30 border border-gray-700' : 'bg-gray-50 hover:bg-white hover:border-amber-300 border border-gray-100'} transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-0.5 hover:scale-[1.01]`}>
                                 <div className="flex items-center justify-between">
                                   <div className="flex items-center">
                                     <div className={`w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white mr-4`}>
                                       <i className="fa-solid fa-crown"></i>
                                     </div>
                                     <div>
                                       <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                                         您已是VIP会员
                                         <span className="ml-2 text-xs bg-yellow-500 text-white px-2 py-0.5 rounded-full">
                                           <i className="fa-solid fa-crown mr-1 text-[8px]"></i>
                                         </span>
                                       </h4>
                                       <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                         有效期至：{user.vipExpiryDate}
                                       </p>
                                     </div>
                                   </div>
                                    <button 
                                      onClick={() => setShowVipPrivileges(true)}
                                      className={`px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors`}
                                    >
                                      查看特权
                                    </button>
                                  </div>
                               </div>
                             )}
                            </>
                         )}
                      </div>
                  </motion.div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center py-16">
              <div className="text-center">
                <i className="fa-solid fa-lock text-4xl mb-4 text-blue-600 dark:text-blue-400"></i>
                <h3 className="text-xl font-medium mb-2">请先登录</h3>
                <p className="mb-6">登录后查看您的个人信息</p>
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
    
    {/* VIP特权详情模态框 */}
    {showVipPrivileges && (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <motion.div 
          className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className="fa-solid fa-crown text-yellow-500 mr-2"></i>
              VIP会员特权详情
            </h3>
            <button 
              onClick={() => setShowVipPrivileges(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <i className="fa-solid fa-times text-xl"></i>
            </button>
          </div>
          
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-block bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-crown text-2xl"></i>
              </div>
              <h4 className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {user.username} 的VIP会员有效期至 {user.vipExpiryDate}
              </h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                    <i className="fa-solid fa-book"></i>
                  </div>
                  <div>
                    <h5 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>解锁全部付费文章</h5>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      访问所有VIP专享文章，包括最新的安全研究和实战指南
                    </p>
                  </div>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                    <i className="fa-solid fa-tools"></i>
                  </div>
                  <div>
                    <h5 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>专属工具下载</h5>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      获取VIP专享的安全工具包和资源，提升工作效率
                    </p>
                  </div>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                    <i className="fa-solid fa-users"></i>
                  </div>
                  <div>
                    <h5 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>VIP社群准入</h5>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      加入VIP专属微信群，与安全专家和同行交流学习
                    </p>
                  </div>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                    <i className="fa-solid fa-ban"></i>
                  </div>
                  <div>
                    <h5 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>无广告体验</h5>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      全站无广告干扰，提供纯净的阅读和学习环境
                    </p>
                  </div>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} md:col-span-2`}>
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                    <i className="fa-solid fa-chart-line"></i>
                  </div>
                  <div>
                    <h5 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>学习数据统计</h5>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      查看详细的学习数据统计和阅读记录，了解学习进度
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => setShowVipPrivileges(false)}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
    
    {/* 证书查看模态框 */}
    {showCertificatesModal && (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <motion.div 
          className={`w-full max-w-4xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl max-h-[85vh] overflow-y-auto`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className="fa-solid fa-certificate text-yellow-500 mr-2"></i>
              我的网安资质证书
            </h3>
            <button 
              onClick={() => setShowCertificatesModal(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <i className="fa-solid fa-times text-xl"></i>
            </button>
          </div>
          
          {/* 基于userProgress生成证书列表 */}
          {(() => {
            // 从userProgress中获取已完成的等级
            const completedLevels = userProgress
              .filter(p => p.isCompleted)
              .map(p => {
                const level = securityLevels.find(l => l.id === p.levelId);
                // 从examHistory中找最后一次通过的考试日期
                const passedExam = p.examHistory?.filter(e => e.isPassed).sort((a, b) => 
                  new Date(b.date).getTime() - new Date(a.date).getTime()
                )[0];
                return {
                  levelId: p.levelId,
                  level: level,
                  date: passedExam?.date || new Date().toISOString().split('T')[0],
                  score: passedExam?.score || 0
                };
              })
              .filter(item => item.level);
            
            if (completedLevels.length === 0) {
              return (
                <div className={`p-12 text-center rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <i className="fa-solid fa-certificate text-3xl text-gray-500"></i>
                  </div>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                    暂无证书
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    通过升级考试后，证书将显示在这里
                  </p>
                </div>
              );
            }
            
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {completedLevels.map((item, index) => (
                  <motion.div 
                    key={item.levelId}
                    className={`p-5 rounded-xl border-2 transition-all ${
                      isDark 
                        ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-gray-500' 
                        : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:border-gray-400'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* 证书头部 */}
                    <div className="flex items-center mb-4">
                      <div 
                        className={`w-14 h-14 rounded-xl flex items-center justify-center text-white mr-4 shadow-lg ${
                          item.level?.color === 'gold' 
                            ? 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500' 
                            : item.level?.color === 'purple'
                              ? 'bg-purple-500'
                              : item.level?.color === 'red'
                                ? 'bg-red-500'
                                : item.level?.color === 'orange'
                                  ? 'bg-orange-500'
                                  : item.level?.color === 'yellow'
                                    ? 'bg-yellow-500'
                                    : item.level?.color === 'green'
                                      ? 'bg-green-500'
                                      : 'bg-blue-500'
                        }`}
                        style={{
                          boxShadow: item.level?.color === 'gold' 
                            ? '0 0 20px rgba(245, 158, 11, 0.5)' 
                            : 'none'
                        }}
                      >
                        <i className={`fa-solid ${item.level?.icon} text-2xl`}></i>
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {item.level?.name} {item.level?.title}
                        </h4>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          网安资质等级证书
                        </div>
                      </div>
                    </div>
                    
                    {/* 证书详情 */}
                    <div className={`p-4 rounded-lg mb-4 ${isDark ? 'bg-gray-700/50' : 'bg-gray-100'}`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            <i className="fa-solid fa-user mr-2"></i>获得者
                          </span>
                          <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {user?.username}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            <i className="fa-solid fa-calendar-check mr-2"></i>获得日期
                          </span>
                          <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {item.date}
                          </span>
                        </div>
                        {item.score > 0 && (
                          <div className="flex items-center justify-between">
                            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                              <i className="fa-solid fa-star mr-2"></i>考试得分
                            </span>
                            <span className={`font-medium text-green-500`}>
                              {item.score}分
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* 等级描述 */}
                    <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.level?.description}
                    </p>
                    
                    {/* 证书编号 */}
                    <div className={`text-xs mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      证书编号：LEESEC-{item.levelId.toString().padStart(2, '0')}-{user?.id?.substring(0, 8).toUpperCase()}-{item.date.replace(/-/g, '')}
                    </div>
                    
                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          if (item.level && user) {
                            previewCertificate(item.level, user.username, item.date, item.score);
                          }
                        }}
                        className={"flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center " + (
                          isDark 
                            ? 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30' 
                            : 'bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200'
                        )}
                      >
                        <i className="fa-solid fa-eye mr-2"></i>预览证书
                      </button>
                      <button 
                        onClick={() => {
                          if (item.level && user) {
                            downloadCertificate(item.level, user.username, item.date, item.score);
                          }
                        }}
                        className={"flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center " + (
                          isDark 
                            ? 'bg-gradient-to-r from-yellow-600/80 to-orange-600/80 hover:from-yellow-600 hover:to-orange-600 text-white' 
                            : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white'
                        )}
                      >
                        <i className="fa-solid fa-download mr-2"></i>下载证书
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            );
        })()}
        
        <div className="flex justify-center mt-6">
          <button 
            onClick={() => setShowCertificatesModal(false)}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            关闭
          </button>
        </div>
      </motion.div>
    </div>
  )}
    
    {/* 文章投稿弹窗 */}
    {showSubmitModal && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} p-6`}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className="fa-solid fa-pen-to-square text-orange-500 mr-2"></i>
              文章投稿
            </h3>
            <button 
              onClick={() => setShowSubmitModal(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <i className="fa-solid fa-times text-xl"></i>
            </button>
          </div>
          
          {/* 投稿说明 */}
          <div className={`p-4 rounded-lg mb-6 ${isDark ? 'bg-blue-900/30' : 'bg-blue-50'}`}>
            <p className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>
              <i className="fa-solid fa-info-circle mr-2"></i>
              投稿须知：文章审核通过后可获得 <span className="font-bold">50积分</span> 奖励。请确保文章内容原创、质量高、与网络安全相关。
            </p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                文章标题 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={submitArticle.title}
                onChange={(e) => setSubmitArticle({ ...submitArticle, title: e.target.value })}
                placeholder="请输入文章标题"
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                文章分类 <span className="text-red-500">*</span>
              </label>
              <select
                value={submitArticle.category}
                onChange={(e) => setSubmitArticle({ ...submitArticle, category: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                <option value="">请选择分类</option>
                <option value="渗透测试">渗透测试</option>
                <option value="漏洞研究">漏洞研究</option>
                <option value="安全工具">安全工具</option>
                <option value="代码审计">代码审计</option>
                <option value="CTF竞赛">CTF竞赛</option>
                <option value="安全资讯">安全资讯</option>
                <option value="安全开发">安全开发</option>
                <option value="其他">其他</option>
              </select>
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                标签 <span className="text-gray-400 text-xs">(多个标签用逗号分隔)</span>
              </label>
              <input
                type="text"
                value={submitArticle.tags}
                onChange={(e) => setSubmitArticle({ ...submitArticle, tags: e.target.value })}
                placeholder="例如：SQL注入,Web安全,渗透测试"
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                文章内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                value={submitArticle.content}
                onChange={(e) => setSubmitArticle({ ...submitArticle, content: e.target.value })}
                placeholder="请输入文章内容，支持Markdown格式..."
                rows={12}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            
            <div className="flex justify-end gap-4 pt-4">
              <button
                onClick={() => setShowSubmitModal(false)}
                className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                取消
              </button>
              <button
                onClick={() => {
                  if (!submitArticle.title.trim() || !submitArticle.content.trim() || !submitArticle.category) {
                    toast.warning("请填写完整的文章标题、分类和内容");
                    return;
                  }
                  
                  // 保存投稿到localStorage
                  const submissions = JSON.parse(localStorage.getItem('article_submissions') || '[]');
                  submissions.push({
                    id: Date.now().toString(),
                    ...submitArticle,
                    tags: submitArticle.tags.split(',').map(t => t.trim()).filter(t => t),
                    author: user?.username,
                    authorId: user?.id,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                  });
                  localStorage.setItem('article_submissions', JSON.stringify(submissions));
                  
                  toast.success("投稿成功！请等待管理员审核");
                  setShowSubmitModal(false);
                  setSubmitArticle({ title: '', content: '', category: '', tags: '' });
                }}
                className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                <i className="fa-solid fa-paper-plane mr-2"></i>提交投稿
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