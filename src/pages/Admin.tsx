import React from 'react';
import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { articles, Article, categories } from "@/mock/articles";
import { toast } from "sonner";
import { JobPosting } from "@/mock/jobs";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

// 扩展用户接口，添加VIP相关字段
interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  lastLogin?: string;
  registerDate?: string;
  isAdmin?: boolean;
  password?: string;
  isVIP?: boolean;
  vipExpiryDate?: string;
  securityLevel?: number; // 网安资质等级（1-7）
}

// 网安资质等级定义
interface SecurityLevel {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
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
    title: "漏洞挖掘大师",
    description: "漏洞挖掘如有神助，别人挖一天你挖一周，但你就是能挖出来",
    icon: "fa-bug",
    color: "red"
  },
  {
    id: 6,
    name: "Lv6",
    title: "安全架构学徒",
    description: "从攻击者视角转向防御者视角，开始设计安全架构，虽然还经常被绕过",
    icon: "fa-sitemap",
    color: "purple"
  },
  {
    id: 7,
    name: "Lv7",
    title: "安全守塔大魔王",
    description: "圈内传说级人物，守护网络安全的终极Boss，黑客见了都要绕道走",
    icon: "fa-crown",
    color: "gold"
  }
];

export default function Admin() {
  const { isDark } = useTheme();
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("users");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // 从URL获取tab参数
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);
  
  // 状态管理
  const [users, setUsers] = useState<User[]>([]);
  const [adminArticles, setAdminArticles] = useState<Article[]>([]);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: "", email: "", password: "" });
  const [showAddArticleModal, setShowAddArticleModal] = useState(false);
  const [newArticle, setNewArticle] = useState({ 
    title: "", 
    excerpt: "", 
    content: "", 
    category: "", 
    author: "", 
    tags: "" 
  });
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", icon: "" });
  
  // 批量操作状态
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedArticles, setSelectedArticles] = useState<string[]>([]);
   const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  
  // 发放称号状态
  const [showGrantLevelModal, setShowGrantLevelModal] = useState(false);
  const [grantingUserId, setGrantingUserId] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  
  // 文章搜索状态
  const [articleSearchKeyword, setArticleSearchKeyword] = useState("");
  
  // 文章归档分类状态
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  
  // 分类管理显示状态
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  
  // 文章投稿审核状态
  const [articleSubmissions, setArticleSubmissions] = useState<any[]>([]);
  
  // VIP期限修改状态
  const [showEditVIPModal, setShowEditVIPModal] = useState(false);
  const [editingVIPUserId, setEditingVIPUserId] = useState<string | null>(null);
  const [editVIPExpiryDate, setEditVIPExpiryDate] = useState("");
  // 招聘管理状态
  const [adminJobs, setAdminJobs] = useState<JobPosting[]>([]);
  // 编辑工具状态
  const [showEditToolModal, setShowEditToolModal] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | null>(null);
  const [editTool, setEditTool] = useState({
    name: "",
    category: "",
    type: "",
    icon: "fa-tools",
    description: "",
    downloadUrl: ""
  });
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [newJob, setNewJob] = useState({ 
    title: "", 
    company: "", 
    location: "", 
    salary: "", 
    type: "全职",
    experience: "1-3年",
    education: "本科及以上",
    description: "",
    email: "",
    requirements: [""]
  });
  const [showEditJobModal, setShowEditJobModal] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPosting | null>(null);
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  
  // 初始化数据
  useEffect(() => {
    // 检查是否有管理员登录信息
    const savedAdmin = localStorage.getItem('admin');
    
    // 如果没有管理员登录或用户不是管理员，重定向到登录页
    if (!savedAdmin || !user?.isAdmin) {
      navigate("/login");
    }
    
    // 加载用户数据
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    setUsers(registeredUsers);
    
    // 加载文章数据
    const mockArticles = JSON.parse(localStorage.getItem('mockArticles') || JSON.stringify(articles));
     setAdminArticles(mockArticles);
     
     // 加载招聘数据
     const mockJobs = JSON.parse(localStorage.getItem('mockJobs') || JSON.stringify([]));
     if (mockJobs.length === 0) {
       // 如果本地存储中没有数据，使用默认数据
       const defaultJobs = [
         {
           id: "1",
           title: "高级网络安全工程师",
           company: "安全科技有限公司",
           location: "北京 · 朝阳区",
           salary: "25K-40K·14薪",
           requirements: [
             "计算机相关专业本科及以上学历，3年以上网络安全相关工作经验",
             "熟悉常见的网络安全技术，如渗透测试、漏洞挖掘、安全加固等",
             "具备较强的安全分析和解决问题的能力",
             "良好的沟通能力和团队协作精神"
           ],
           description: "负责公司网络安全体系的建设和维护，进行安全漏洞扫描和渗透测试，提供安全解决方案和技术支持。",
           postDate: "2026-03-23",
           type: "全职",
           experience: "3-5年",
           education: "本科及以上",
           email: "hr@securitytech.com",
           isVIP: false
         },
         {
           id: "2",
           title: "安全研究员",
           company: "网络安全研究院",
           location: "上海 · 浦东新区",
           salary: "20K-35K·15薪",
           type: "全职",
           experience: "1-3年",
           education: "硕士及以上",
           email: "recruit@cybersecurityinstitute.com",
           requirements: [
             "计算机、网络安全相关专业硕士及以上学历",
             "熟悉常见的网络攻击技术和防御方法",
             "具备安全研究能力，有漏洞挖掘经验者优先",
             "良好的英文阅读能力和文档撰写能力"
           ],
           description: "开展网络安全前沿技术研究，挖掘安全漏洞并提供修复方案，参与安全标准制定和安全产品设计。",
           postDate: "2026-03-21",
           isVIP: true
         }
       ];
       setAdminJobs(defaultJobs);
       localStorage.setItem('mockJobs', JSON.stringify(defaultJobs));
     } else {
       setAdminJobs(mockJobs);
     }
     
     // 加载文章投稿数据
     const submissions = JSON.parse(localStorage.getItem('article_submissions') || '[]');
     setArticleSubmissions(submissions);
  }, [user, isAuthenticated, navigate]);
  
  // 处理用户删除
  const handleDeleteUser = (userId: string) => {
    if (window.confirm("确定要删除这个用户吗？")) {
      const updatedUsers = users.filter(user => user.id !== userId);
      setUsers(updatedUsers);
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      toast.success("用户已删除");
      
      // 更新选中状态
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
    }
  };
  
  // 处理用户批量删除
  const handleBulkDeleteUsers = () => {
    if (selectedUsers.length === 0) {
      toast.info("请选择要删除的用户");
      return;
    }
    
    if (window.confirm(`确定要删除选中的 ${selectedUsers.length} 个用户吗？`)) {
      const updatedUsers = users.filter(user => !selectedUsers.includes(user.id));
      setUsers(updatedUsers);
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      toast.success(`成功删除 ${selectedUsers.length} 个用户`);
      setSelectedUsers([]);
    }
  };
  
  // 处理用户选择
  const handleUserSelect = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId) 
        : [...prev, userId]
    );
  };
  
  // 处理全选用户
  const handleSelectAllUsers = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(users.map(user => user.id));
    } else {
      setSelectedUsers([]);
    }
  };
  
  // 处理用户添加
  const handleAddUser = () => {
    if (!newUser.username || !newUser.email || !newUser.password) {
      toast.error("请填写所有必填字段");
      return;
    }
    
    // 检查用户是否已存在
    const exists = users.some(user => user.username === newUser.username || user.email === newUser.email);
    if (exists) {
      toast.error("用户名或邮箱已存在");
      return;
    }
    
    const userToAdd: User = {
      id: Date.now().toString(),
      username: newUser.username,
      email: newUser.email,
      password: newUser.password,
      registerDate: new Date().toISOString().split('T')[0]
    };
    
    const updatedUsers = [...users, userToAdd];
    setUsers(updatedUsers);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    setNewUser({ username: "", email: "", password: "" });
    setShowAddUserModal(false);
    toast.success("用户添加成功");
  };
  
  // 处理文章删除
  const handleDeleteArticle = (articleId: string) => {
    if (window.confirm("确定要删除这篇文章吗？")) {
      const updatedArticles = adminArticles.filter(article => article.id !== articleId);
      setAdminArticles(updatedArticles);
      localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
      toast.success("文章已删除");
      
      // 更新选中状态
      setSelectedArticles(selectedArticles.filter(id => id !== articleId));
    }
  };
  
  // 处理文章批量删除
  const handleBulkDeleteArticles = () => {
    if (selectedArticles.length === 0) {
      toast.info("请选择要删除的文章");
      return;
    }
    
    if (window.confirm(`确定要删除选中的 ${selectedArticles.length} 篇文章吗？`)) {
      const updatedArticles = adminArticles.filter(article => !selectedArticles.includes(article.id));
      setAdminArticles(updatedArticles);
      localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
      toast.success(`成功删除 ${selectedArticles.length} 篇文章`);
      setSelectedArticles([]);
    }
  };
  
  // 处理文章选择
  const handleArticleSelect = (articleId: string) => {
    setSelectedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId) 
        : [...prev, articleId]
    );
  };
  
  // 处理全选文章
  const handleSelectAllArticles = (checked: boolean) => {
    if (checked) {
      setSelectedArticles(adminArticles.map(article => article.id));
    } else {
      setSelectedArticles([]);
    }
  };
  
  // 处理VIP状态切换
  const handleToggleVIP = (articleId: string) => {
    const updatedArticles = adminArticles.map(article => 
      article.id === articleId 
        ? { ...article, isVIP: !article.isVIP } 
        : article
    );
    setAdminArticles(updatedArticles);
    localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
    toast.success("VIP状态已更新");
  };
  
  // 处理文章置顶切换
  const handleTogglePinned = (articleId: string) => {
    const article = adminArticles.find(a => a.id === articleId);
    const isCurrentlyPinned = article?.isPinned || false;
    
    // 如果要置顶，先检查是否已经有3篇置顶文章
    if (!isCurrentlyPinned) {
      const pinnedCount = adminArticles.filter(a => a.isPinned).length;
      if (pinnedCount >= 3) {
        toast.warning("最多只能置顶3篇文章，请先取消其他文章的置顶");
        return;
      }
    }
    
    const updatedArticles = adminArticles.map(article => 
      article.id === articleId 
        ? { ...article, isPinned: !article.isPinned } 
        : article
    );
    setAdminArticles(updatedArticles);
    localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
    toast.success(isCurrentlyPinned ? "已取消置顶" : "置顶成功");
  };
  
   // 处理用户VIP设置
  const [showVIPModal, setShowVIPModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [vipDuration, setVipDuration] = useState("1"); // 默认1个月
  
  const openVIPModal = (userId: string) => {
    setSelectedUserId(userId);
    setShowVIPModal(true);
  };
  
   const handleSetVIP = () => {
     if (!selectedUserId) return;
     
     const updatedUsers = users.map(user => {
       if (user.id === selectedUserId) {
         const now = new Date();
         const expiryDate = new Date(now);
         expiryDate.setMonth(now.getMonth() + parseInt(vipDuration));
         
         return {
           ...user,
           isVIP: true,
           vipExpiryDate: expiryDate.toISOString().split('T')[0]
         };
       }
       return user;
     });
     
     setUsers(updatedUsers);
     localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
     toast.success(`已为用户设置${vipDuration}个月VIP权限`);
     setShowVIPModal(false);
     setSelectedUserId(null);
   };
   
   // 取消用户VIP资格
   const cancelVIP = (userId: string) => {
     if (window.confirm("确定要取消该用户的VIP资格吗？")) {
       const updatedUsers = users.map(user => {
         if (user.id === userId) {
           return {
             ...user,
             isVIP: false,
             vipExpiryDate: undefined
           };
         }
         return user;
       });
       
       setUsers(updatedUsers);
       localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
       toast.success('已取消用户的VIP资格');
     }
   };
   
   // 打开发放称号弹窗
   const openGrantLevelModal = (userId: string) => {
     setGrantingUserId(userId);
     const user = users.find(u => u.id === userId);
     setSelectedLevel(user?.securityLevel || 1);
     setShowGrantLevelModal(true);
   };
   
   // 发放网安资质称号
   const handleGrantLevel = () => {
     if (!grantingUserId) return;
     
     const targetUser = users.find(u => u.id === grantingUserId);
     const levelInfo = securityLevels.find(l => l.id === selectedLevel);
     
     if (!targetUser || !levelInfo) {
       toast.error('操作失败，请重试');
       return;
     }
     
     // 更新用户数据
     const updatedUsers = users.map(user => {
       if (user.id === grantingUserId) {
         return {
           ...user,
           securityLevel: selectedLevel
         };
       }
       return user;
     });
     
     setUsers(updatedUsers);
     localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
     
     // 更新用户的网安资质进度数据
     const progressKey = `securityLevelProgress_${grantingUserId}`;
     const savedProgress = localStorage.getItem(progressKey);
     let progressData = savedProgress ? JSON.parse(savedProgress) : [];
     
     // 如果没有进度数据，初始化
     if (progressData.length === 0) {
       progressData = securityLevels.map(level => ({
         levelId: level.id,
         progress: 0,
         isCompleted: false,
         examHistory: []
       }));
     }
     
     // 更新选中等级及以下所有等级为已完成状态
     progressData = progressData.map((item: any) => {
       if (item.levelId <= selectedLevel) {
         return {
           ...item,
           isCompleted: true,
           progress: 100,
           certificateUrl: item.certificateUrl || `granted_by_admin_${Date.now()}`
         };
       }
       return item;
     });
     
     localStorage.setItem(progressKey, JSON.stringify(progressData));
     
     toast.success(`已为用户【${targetUser.username}】授予【${levelInfo.name} ${levelInfo.title}】称号`, {
       duration: 4000
     });
     
     setShowGrantLevelModal(false);
     setGrantingUserId(null);
   };
   
   // 撤销用户称号
   const revokeLevel = (userId: string) => {
     if (window.confirm("确定要撤销该用户的网安资质称号吗？")) {
       const updatedUsers = users.map(user => {
         if (user.id === userId) {
           return {
             ...user,
             securityLevel: undefined
           };
         }
         return user;
       });
       
       setUsers(updatedUsers);
       localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
       
       // 清除用户的网安资质进度数据
       const progressKey = `securityLevelProgress_${userId}`;
       localStorage.removeItem(progressKey);
       
       toast.success('已撤销用户的网安资质称号');
     }
   };
   
   // 打开修改VIP期限模态框
   const openEditVIPModal = (userId: string) => {
     const user = users.find(u => u.id === userId);
     if (user && user.vipExpiryDate) {
       setEditingVIPUserId(userId);
       setEditVIPExpiryDate(user.vipExpiryDate);
       setShowEditVIPModal(true);
     }
   };
   
   // 修改VIP到期时间
   const handleEditVIPExpiry = () => {
     if (!editingVIPUserId || !editVIPExpiryDate) {
       toast.error("请选择有效的到期日期");
       return;
     }
     
     const selectedDate = new Date(editVIPExpiryDate);
     const today = new Date();
     today.setHours(0, 0, 0, 0);
     
     if (selectedDate < today) {
       toast.error("到期日期不能早于今天");
       return;
     }
     
     const updatedUsers = users.map(user => {
       if (user.id === editingVIPUserId) {
         return {
           ...user,
           vipExpiryDate: editVIPExpiryDate
         };
       }
       return user;
     });
     
     setUsers(updatedUsers);
     localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
     toast.success("VIP到期时间已修改");
     setShowEditVIPModal(false);
     setEditingVIPUserId(null);
     setEditVIPExpiryDate("");
   };
   
   // 搜索文章
   const filteredArticles = adminArticles.filter(article => {
     if (!articleSearchKeyword.trim()) return true;
     const keyword = articleSearchKeyword.toLowerCase();
     return (
       article.title.toLowerCase().includes(keyword) ||
       article.author.toLowerCase().includes(keyword) ||
       article.category.toLowerCase().includes(keyword)
     );
   });
   
   // 按分类归档文章
   const articlesByCategory = filteredArticles.reduce((acc, article) => {
     const category = article.category;
     if (!acc[category]) {
       acc[category] = [];
     }
     acc[category].push(article);
     return acc;
   }, {} as Record<string, Article[]>);
   
   // 切换分类展开状态
   const toggleCategory = (category: string) => {
     setExpandedCategories(prev => {
       const newSet = new Set(prev);
       if (newSet.has(category)) {
         newSet.delete(category);
       } else {
         newSet.add(category);
       }
       return newSet;
     });
   };
   
   // 展开所有分类
   const expandAllCategories = () => {
     setExpandedCategories(new Set(Object.keys(articlesByCategory)));
   };
   
   // 收起所有分类
   const collapseAllCategories = () => {
     setExpandedCategories(new Set());
   };
  
  // 处理招聘岗位选择
  const handleJobSelect = (jobId: string) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId) 
        : [...prev, jobId]
    );
  };
  
  // 处理全选岗位
  const handleSelectAllJobs = (checked: boolean) => {
    if (checked) {
      setSelectedJobs(adminJobs.map(job => job.id));
    } else {
      setSelectedJobs([]);
    }
  };
  
  // 处理岗位VIP状态切换
  const handleToggleJobVIP = (jobId: string) => {
    const updatedJobs = adminJobs.map(job => 
      job.id === jobId 
        ? { ...job, isVIP: !job.isVIP } 
        : job
    );
    setAdminJobs(updatedJobs);
    localStorage.setItem('mockJobs', JSON.stringify(updatedJobs));
    toast.success("VIP状态已更新");
  };
  
  // 处理岗位删除
  const handleDeleteJob = (jobId: string) => {
    if (window.confirm("确定要删除这个岗位吗？")) {
      const updatedJobs = adminJobs.filter(job => job.id !== jobId);
      setAdminJobs(updatedJobs);
      localStorage.setItem('mockJobs', JSON.stringify(updatedJobs));
      toast.success("岗位已删除");
      
      // 更新选中状态
      setSelectedJobs(selectedJobs.filter(id => id !== jobId));
    }
  };
  
  // 处理岗位批量删除
  const handleBulkDeleteJobs = () => {
    if (selectedJobs.length === 0) {
      toast.info("请选择要删除的岗位");
      return;
    }
    
    if (window.confirm(`确定要删除选中的 ${selectedJobs.length} 个岗位吗？`)) {
      const updatedJobs = adminJobs.filter(job => !selectedJobs.includes(job.id));
      setAdminJobs(updatedJobs);
      localStorage.setItem('mockJobs', JSON.stringify(updatedJobs));
      toast.success(`成功删除 ${selectedJobs.length} 个岗位`);
      setSelectedJobs([]);
    }
  };
  
  // 处理分类排序
  const [draggedCategory, setDraggedCategory] = useState<string | null>(null);
  const [adminCategories, setAdminCategories] = useState(categories);
  
  // 初始化时从本地存储加载分类
  useEffect(() => {
    const savedCategories = localStorage.getItem('adminCategories');
    if (savedCategories) {
      try {
        setAdminCategories(JSON.parse(savedCategories));
      } catch (error) {
        console.error('Failed to parse saved categories:', error);
      }
    }
  }, []);
  
  const handleCategoryDragStart = (categoryId: string) => {
    setDraggedCategory(categoryId);
  };
  
  const handleCategoryDragOver = (e: React.DragEvent, targetCategoryId: string) => {
    e.preventDefault();
    if (draggedCategory !== targetCategoryId) {
      // 创建新的分类顺序
      const newCategories = [...adminCategories];
      const draggedIndex = newCategories.findIndex(cat => cat.id === draggedCategory);
      const targetIndex = newCategories.findIndex(cat => cat.id === targetCategoryId);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        // 移动分类
        const [removed] = newCategories.splice(draggedIndex, 1);
        newCategories.splice(targetIndex, 0, removed);
        
        // 更新状态和本地存储
        setAdminCategories(newCategories);
        localStorage.setItem('adminCategories', JSON.stringify(newCategories));
        toast.success('分类顺序已更新');
      }
    }
  };
  
  // 处理文章添加
  const handleAddArticle = () => {
    if (!newArticle.title || !newArticle.excerpt || !newArticle.content || !newArticle.category) {
      toast.error("请填写所有必填字段");
      return;
    }
    
    const articleToAdd: Article = {
      id: Date.now().toString(),
      title: newArticle.title,
      excerpt: newArticle.excerpt,
      content: newArticle.content,
      category: newArticle.category,
      author: newArticle.author || "管理员",
      publishDate: new Date().toISOString().split('T')[0],
      readTime: `${Math.ceil(newArticle.content.length / 1000)} 分钟`,
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cyber%20security%20article%2C%20digital%20protection%2C%20technology%20news&sign=fc2ff684a841c7c930c4d65cb4d98b3d",
      tags: newArticle.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      views: 0,
      isHot: false,
      isVIP: false
    };
    
    const updatedArticles = [...adminArticles, articleToAdd];
    setAdminArticles(updatedArticles);
    localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
    setNewArticle({ 
      title: "", 
      excerpt: "", 
      content: "", 
      category: "", 
      author: "", 
      tags: "" 
    });
    setShowAddArticleModal(false);
    toast.success("文章添加成功");
  };
  
  // 处理分类添加
  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.icon) {
      toast.error("请填写分类名称和图标");
      return;
    }
    
    // 在实际应用中，这里应该更新本地存储中的分类数据
    setNewCategory({ name: "", icon: "" });
    setShowAddCategoryModal(false);
    toast.success("分类添加成功");
  };
  
  // 处理文件选择
  const handleFileSelect = (fileName: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileName) 
        ? prev.filter(name => name !== fileName) 
        : [...prev, fileName]
    );
  };
  
  // 处理全选文件
  const handleSelectAllFiles = (checked: boolean) => {
    if (checked) {
      // 模拟文件列表
      setSelectedFiles(["网络安全最佳实践.pdf", "安全工具包.zip"]);
    } else {
      setSelectedFiles([]);
    }
  };
  
  // 处理文件批量删除
  const handleBulkDeleteFiles = () => {
    if (selectedFiles.length === 0) {
      toast.info("请选择要删除的文件");
      return;
    }
    
    if (window.confirm(`确定要删除选中的 ${selectedFiles.length} 个文件吗？`)) {
      toast.success(`成功删除 ${selectedFiles.length} 个文件`);
      setSelectedFiles([]);
    }
  };
  
  // 定义工具分类接口
  interface ToolCategory {
    id: string;
    name: string;
    icon: string;
  }
  
  // 定义工具接口
  // 定义工具接口
  interface Tool {
    id: string;
    name: string;
    category: string;
    type: string;
    icon: string;
    description: string;
    createTime: string;
    downloadUrl?: string;
  }
  
  // 模拟工具分类数据
  const toolCategories: ToolCategory[] = [
    { id: "1", name: "网络安全工具", icon: "fa-network-wired" },
    { id: "2", name: "开发安全工具", icon: "fa-code" },
    { id: "3", name: "企业安全工具", icon: "fa-building" },
    { id: "4", name: "个人安全工具", icon: "fa-user-shield" }
  ];
  
  // 模拟工具数据
  const mockTools: Tool[] = [
    {
      id: "1",
      name: "Nmap",
      category: "网络安全工具",
      type: "网络扫描",
      icon: "fa-network-wired",
      description: "功能强大的网络扫描工具，用于发现网络上的主机和服务，进行端口扫描和操作系统识别。",
      createTime: "2026-03-20",
      downloadUrl: "https://nmap.org/download.html"
    },
    {
      id: "2",
      name: "Burp Suite",
      category: "网络安全工具",
      type: "Web安全测试",
      icon: "fa-search",
      description: "专业的Web应用安全测试工具，集成了代理服务器、扫描器和其他工具，用于发现和利用Web应用漏洞。",
      createTime: "2026-03-18"
    },
    {
      id: "3",
      name: "Metasploit",
      category: "网络安全工具",
      type: "渗透测试",
      icon: "fa-virus",
      description: "流行的渗透测试框架，包含大量漏洞利用模块、负载生成器和辅助工具，用于安全评估和漏洞验证。",
      createTime: "2026-03-15"
    }
  ];
  
  // 添加工具相关状态
  const [showAddToolModal, setShowAddToolModal] = useState(false);
  const [newTool, setNewTool] = useState({
    name: "",
    category: "",
    type: "",
    icon: "fa-tools",
    description: ""
  });
  const [toolFileName, setToolFileName] = useState("");
  
  // 处理工具文件上传（在模态框中）
  const handleToolFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 检查文件大小 - 限制为2GB
      const maxSize = 2 * 1024 * 1024 * 1024; // 2GB
      if (file.size > maxSize) {
        toast.error("文件大小不能超过2GB");
        return;
      }
      
      // 检查文件类型
      const validExtensions = ['.pdf', '.doc', '.docx', '.zip', '.rar', '.7z'];
      const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/x-rar-compressed', 'application/x-7z-compressed', 'application/octet-stream'];
      
      if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension)) {
        toast.error("仅支持PDF, DOC, DOCX, ZIP, RAR, 7Z文件格式");
        return;
      }
      
      setToolFileName(file.name);
      toast.success(`已选择文件: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
    }
  };
  
  // 处理添加工具
  const handleAddTool = () => {
    if (!newTool.name || !newTool.category || !newTool.type || !newTool.description) {
      toast.error("请填写所有必填字段");
      return;
    }
    
    // 在实际应用中，这里应该更新本地存储或API
    toast.success("工具添加成功");
    setNewTool({
      name: "",
      category: "",
      type: "",
      icon: "fa-tools",
      description: ""
    });
    setShowAddToolModal(false);
  };
  
  // 检查是否已登录且是管理员
  if (!user?.isAdmin) {
    return (
      <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="bg-blue-600 text-white w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-lock text-2xl"></i>
            </div>
            <h1 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              管理员访问受限
            </h1>
            <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              请使用管理员账号登录
            </p>
            <Link to="/login">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                返回登录
              </button>
            </Link>
           </div>
         </div>
      </div>
    );
  }
  
  // 管理员主界面
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <motion.h1 
              className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <i className="fa-solid fa-crown text-yellow-500 mr-2"></i>
              管理员后台
              <button 
                onClick={() => {
                  logout();
                  localStorage.removeItem('admin');
                  navigate("/login");
                }}
                className={`ml-auto bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors`}
              >
                <i className="fa-solid fa-sign-out mr-1"></i>
                退出登录
              </button>
            </motion.h1>
          </div>
          
          {/* 管理导航 */}
          <div className={`mb-8 p-1 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <nav className="flex overflow-x-auto hide-scrollbar">
              <button
                onClick={() => setActiveTab("users")}
                className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                  activeTab === "users"
                    ? isDark
                      ? 'bg-blue-900/50 text-blue-400'
                      : 'bg-white text-blue-600 shadow-sm'
                    : isDark
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-users mr-2"></i>
                用户管理
              </button>
              <button
                onClick={() => setActiveTab("articles")}
                className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                  activeTab === "articles"
                    ? isDark
                      ? 'bg-blue-900/50 text-blue-400'
                      : 'bg-white text-blue-600 shadow-sm'
                    : isDark
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-newspaper mr-2"></i>
                文章管理
              </button>
              <button
                onClick={() => setActiveTab("review")}
                className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                  activeTab === "review"
                    ? isDark
                      ? 'bg-orange-900/50 text-orange-400'
                      : 'bg-white text-orange-600 shadow-sm'
                    : isDark
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-clipboard-check mr-2"></i>
                文章审核
                {JSON.parse(localStorage.getItem('article_submissions') || '[]').filter((s: any) => s.status === 'pending').length > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">
                    {JSON.parse(localStorage.getItem('article_submissions') || '[]').filter((s: any) => s.status === 'pending').length}
                  </span>
                )}
              </button>
                <button
                    onClick={() => setActiveTab("upload")}
                    className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                      activeTab === "upload"
                        ? isDark
                          ? 'bg-blue-900/50 text-blue-400'
                          : 'bg-white text-blue-600 shadow-sm'
                        : isDark
                        ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    <i className="fa-solid fa-upload mr-2"></i>
                    工具管理
                  </button>
                    <button
                       onClick={() => setActiveTab("jobs")}
                       className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                         activeTab === "jobs"
                           ? isDark
                             ? 'bg-blue-900/50 text-blue-400'
                             : 'bg-white text-blue-600 shadow-sm'
                           : isDark
                           ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                           : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                       }`}
                     >
                       <i className="fa-solid fa-briefcase mr-2"></i>
                       招聘管理
                     </button>
            </nav>
          </div>
          
          {/* 管理内容区域 */}
          <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}>
            {/* 用户管理 */}
            {activeTab === "users" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-users text-blue-500 mr-2"></i>用户管理
                  </h2>
                  <div className="flex space-x-3">
                    {/* 批量删除按钮 */}
                    {selectedUsers.length > 0 && (
                      <button 
                        onClick={handleBulkDeleteUsers}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                      >
                        <i className="fa-solid fa-trash-alt mr-2"></i>
                        批量删除 ({selectedUsers.length})
                      </button>
                    )}
                    <button 
                      onClick={() => setShowAddUserModal(true)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                    >
                      <i className="fa-solid fa-plus mr-2"></i>
                      添加用户
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full min-w-full divide-y divide-gray-700">
                    <thead className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input
                            type="checkbox"
                            checked={selectedUsers.length > 0 && selectedUsers.length === users.length}
                            onChange={(e) => handleSelectAllUsers(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          用户名
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          邮箱
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          注册日期
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          会员到期时间
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          网安资质
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y divide-gray-700 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              checked={selectedUsers.includes(user.id)}
                              onChange={(e) => handleUserSelect(user.id)}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className={`w-8 h-8 rounded-full mr-2 ${
                                isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                              } flex items-center justify-center relative`}>
                                <i className={`fa-solid text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                             {user.username.charAt(0).toUpperCase()}
                           </i>
                           {user.isVIP && (
                             <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                               <i className="fa-solid fa-crown text-[8px]"></i>
                             </span>
                           )}
                         </div>
                         <div className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                           {user.username}
                         </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {user.registerDate}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {user.isVIP && user.vipExpiryDate ? (
                              <span className="text-yellow-600 dark:text-yellow-400 font-medium">
                                <i className="fa-solid fa-crown mr-1"></i>
                                {user.vipExpiryDate}
                              </span>
                            ) : (
                              <span className="text-gray-400 dark:text-gray-500">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {user.securityLevel ? (
                              <span className={`font-medium ${
                                user.securityLevel === 7 ? 'text-yellow-500' :
                                user.securityLevel === 6 ? 'text-purple-500' :
                                user.securityLevel === 5 ? 'text-red-500' :
                                user.securityLevel === 4 ? 'text-orange-500' :
                                user.securityLevel === 3 ? 'text-yellow-600' :
                                user.securityLevel === 2 ? 'text-green-500' :
                                'text-blue-500'
                              }`}>
                                <i className={`fa-solid ${securityLevels.find(l => l.id === user.securityLevel)?.icon} mr-1`}></i>
                                Lv{user.securityLevel} {securityLevels.find(l => l.id === user.securityLevel)?.title}
                              </span>
                            ) : (
                              <span className="text-gray-400 dark:text-gray-500">未授予</span>
                            )}
                          </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                           <div className="flex space-x-2 flex-wrap gap-2">
                             <button 
                               onClick={() => openGrantLevelModal(user.id)}
                               className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-500"
                             >
                               <i className="fa-solid fa-award mr-1"></i>{user.securityLevel ? '修改称号' : '发放称号'}
                             </button>
                             {user.securityLevel && (
                               <button 
                                 onClick={() => revokeLevel(user.id)}
                                 className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500"
                               >
                                 <i className="fa-solid fa-times-circle mr-1"></i>撤销称号
                               </button>
                             )}
                             {user.isVIP ? (
                               <>
                                 <button 
                                   onClick={() => openEditVIPModal(user.id)}
                                   className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500"
                                 >
                                   <i className="fa-solid fa-calendar-alt mr-1"></i>修改期限
                                 </button>
                                 <button 
                                   onClick={() => cancelVIP(user.id)}
                                   className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500"
                                 >
                                   <i className="fa-solid fa-crown mr-1"></i>取消VIP
                                 </button>
                               </>
                             ) : (
                               <button 
                                 onClick={() => openVIPModal(user.id)}
                                 className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-500"
                               >
                                 <i className="fa-solid fa-crown mr-1"></i>设置VIP
                               </button>
                             )}
                             <button 
                               onClick={() => handleDeleteUser(user.id)}
                               className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500"
                             >
                               <i className="fa-solid fa-trash-alt mr-1"></i>删除
                             </button>
                           </div>
                         </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {users.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    暂无用户数据
                </div>
              )}
              
               {/* 工具管理和上传功能已合并到upload标签页 */}
              </motion.div>
            )}
            
            {/* 文章管理 */}
            {activeTab === "articles" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-newspaper text-blue-500 mr-2"></i>文章管理
                  </h2>
                  <div className="flex space-x-3">
                    {/* 文章分类按钮 */}
                    <button 
                      onClick={() => setShowCategoryManager(!showCategoryManager)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center ${
                        showCategoryManager
                          ? 'bg-purple-600 text-white'
                          : isDark 
                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <i className="fa-solid fa-tags mr-2"></i>
                      {showCategoryManager ? '隐藏分类' : '文章分类'}
                    </button>
                    {/* 批量删除按钮 */}
                    {selectedArticles.length > 0 && (
                      <button 
                        onClick={handleBulkDeleteArticles}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                      >
                        <i className="fa-solid fa-trash-alt mr-2"></i>
                        批量删除 ({selectedArticles.length})
                      </button>
                    )}
                    <button 
                      onClick={() => navigate("/article-edit")}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                    >
                      <i className="fa-solid fa-plus mr-2"></i>
                      添加文章
                    </button>
                  </div>
                </div>
                
                {/* 文章分类管理区域 */}
                {showCategoryManager && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`mb-6 p-4 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        <i className="fa-solid fa-folder-tree mr-2 text-purple-500"></i>文章分类管理
                      </h3>
                      <button 
                        onClick={() => setShowAddCategoryModal(true)}
                        className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg"
                      >
                        <i className="fa-solid fa-plus mr-1"></i>添加分类
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      {adminCategories.map((category) => (
                        <div 
                          key={category.id}
                          className={`p-3 rounded-lg border ${
                            isDark 
                              ? 'bg-gray-700 border-gray-600 hover:border-purple-500' 
                              : 'bg-white border-gray-200 hover:border-purple-500'
                          } flex justify-between items-center group cursor-move transition-all`}
                        >
                          <div className="flex items-center">
                            <div className={`w-8 h-8 rounded-full ${
                              isDark ? 'bg-purple-900/30' : 'bg-purple-100'
                            } flex items-center justify-center mr-2 text-purple-600 dark:text-purple-400`}>
                              <i className={`fa-solid ${category.icon} text-sm`}></i>
                            </div>
                            <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {category.name}
                            </span>
                          </div>
                          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => {
                                setNewCategory({ name: category.name, icon: category.icon });
                                setShowAddCategoryModal(true);
                              }}
                              className={`p-1 rounded ${isDark ? 'hover:bg-gray-600 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
                            >
                              <i className="fa-solid fa-edit text-xs"></i>
                            </button>
                            {category.id !== "all" && (
                              <button className={`p-1 rounded ${isDark ? 'hover:bg-red-900/30 text-red-400' : 'hover:bg-red-50 text-red-500'}`}>
                                <i className="fa-solid fa-trash text-xs"></i>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
                
                {/* 搜索框 */}
                <div className="mb-6">
                  <div className="relative">
                    <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <input
                      type="text"
                      value={articleSearchKeyword}
                      onChange={(e) => setArticleSearchKeyword(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                        isDark 
                          ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-700 placeholder-gray-500'
                      } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      placeholder="搜索文章标题、作者或分类..."
                    />
                    {articleSearchKeyword && (
                      <button 
                        onClick={() => setArticleSearchKeyword("")}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <i className="fa-solid fa-times"></i>
                      </button>
                    )}
                  </div>
                  {articleSearchKeyword && (
                    <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      找到 <span className="font-semibold text-blue-500">{filteredArticles.length}</span> 篇相关文章
                    </p>
                  )}
                </div>
                
                {/* 展开/收起所有按钮 */}
                {Object.keys(articlesByCategory).length > 0 && (
                  <div className="flex space-x-3 mb-4">
                    <button 
                      onClick={expandAllCategories}
                      className={`text-sm px-3 py-1 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      } transition-colors`}
                    >
                      <i className="fa-solid fa-expand-alt mr-1"></i>展开所有
                    </button>
                    <button 
                      onClick={collapseAllCategories}
                      className={`text-sm px-3 py-1 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      } transition-colors`}
                    >
                      <i className="fa-solid fa-compress-alt mr-1"></i>收起所有
                    </button>
                  </div>
                )}
                
                {/* 按分类归档显示 */}
                <div className="space-y-4">
                  {Object.entries(articlesByCategory).map(([category, categoryArticles]) => (
                    <div key={category} className={`rounded-xl overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
                      {/* 分类标题 */}
                      <div 
                        className={`px-6 py-4 flex items-center justify-between cursor-pointer ${
                          isDark ? 'bg-gray-750 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                        } transition-colors`}
                        onClick={() => toggleCategory(category)}
                      >
                        <div className="flex items-center">
                          <i className={`fa-solid ${expandedCategories.has(category) ? 'fa-folder-open' : 'fa-folder'} text-blue-500 mr-3`}></i>
                          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {category}
                          </h3>
                          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                            isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'
                          }`}>
                            {categoryArticles.length} 篇
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className={`text-sm mr-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            {expandedCategories.has(category) ? '收起' : '展开'}
                          </span>
                          <i className={`fa-solid fa-chevron-down text-gray-400 transition-transform ${
                            expandedCategories.has(category) ? 'rotate-180' : ''
                          }`}></i>
                        </div>
                      </div>
                      
                      {/* 文章列表 - 默认显示前3篇 */}
                      <div className={`transition-all duration-300 ${expandedCategories.has(category) ? 'max-h-[2000px]' : 'max-h-[200px]'} overflow-hidden`}>
                        <table className="w-full min-w-full divide-y divide-gray-700">
                          <thead className={`${isDark ? 'bg-gray-800/50' : 'bg-gray-50/50'}`}>
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                                <input
                                  type="checkbox"
                                  checked={categoryArticles.every(a => selectedArticles.includes(a.id))}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setSelectedArticles(prev => [...new Set([...prev, ...categoryArticles.map(a => a.id)])]);
                                    } else {
                                      setSelectedArticles(prev => prev.filter(id => !categoryArticles.map(a => a.id).includes(id)));
                                    }
                                  }}
                                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                标题
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                作者
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                发布日期
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                阅读量
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                置顶
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                VIP
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                操作
                              </th>
                            </tr>
                          </thead>
                          <tbody className={`divide-y divide-gray-700 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                            {(expandedCategories.has(category) ? categoryArticles : categoryArticles.slice(0, 3)).map((article) => (
                              <tr key={article.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <input
                                    type="checkbox"
                                    checked={selectedArticles.includes(article.id)}
                                    onChange={() => handleArticleSelect(article.id)}
                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                  />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap max-w-xs">
                                  <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>
                                    {article.title}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                  {article.author}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                  {article.publishDate}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                  {article.views}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <button
                                    onClick={() => handleTogglePinned(article.id)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                      article.isPinned
                                        ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                                        : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-orange-900/20'
                                    }`}
                                  >
                                    <i className={`fa-solid fa-thumbtack mr-1 ${article.isPinned ? '' : 'opacity-50'}`}></i>
                                    {article.isPinned ? '已置顶' : '置顶'}
                                  </button>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={article.isVIP || false}
                                      onChange={() => handleToggleVIP(article.id)}
                                      className="sr-only peer"
                                    />
                                    <div className={`w-11 h-6 rounded-full peer ${
                                      article.isVIP 
                                        ? 'bg-blue-600' 
                                        : isDark 
                                          ? 'bg-gray-700' 
                                          : 'bg-gray-300'
                                    } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600`}></div>
                                  </label>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <button 
                                    onClick={() => navigate(`/article-edit/${article.id}`)}
                                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500 mr-4"
                                  >
                                    <i className="fa-solid fa-edit mr-1"></i>编辑
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteArticle(article.id)}
                                    className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500"
                                  >
                                    <i className="fa-solid fa-trash-alt mr-1"></i>删除
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        
                        {/* 显示更多按钮 */}
                        {categoryArticles.length > 3 && !expandedCategories.has(category) && (
                          <div className="px-6 py-3 text-center border-t border-gray-700">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCategory(category);
                              }}
                              className={`text-sm ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
                            >
                              <i className="fa-solid fa-ellipsis-h mr-1"></i>
                              显示更多 ({categoryArticles.length - 3} 篇)
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {Object.keys(articlesByCategory).length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    {articleSearchKeyword ? "未找到匹配的文章" : "暂无文章数据"}
                  </div>
                )}
              </motion.div>
            )}
            
            {/* 分类管理 */}
            {activeTab === "categories" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-tags text-blue-500 mr-2"></i>分类管理
                  </h2>
                  <button 
                    onClick={() => setShowAddCategoryModal(true)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i>
                    添加分类
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                   {adminCategories.map((category) => (
                      <div 
                       key={category.id}
                       className={`p-4 rounded-lg border ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700' 
                           : 'bg-white border-gray-200'
                       } flex justify-between items-center cursor-move transition-all duration-300 hover:shadow-md`}
                       draggable={category.id !== "all"}
                       onDragStart={() => handleCategoryDragStart(category.id)}
                       onDragOver={(e) => handleCategoryDragOver(e, category.id)}
                       onDragEnter={(e) => {
                         e.preventDefault();
                         if (draggedCategory !== category.id) {
                           e.currentTarget.classList.add('ring-2', 'ring-blue-500');
                         }
                       }}
                       onDragLeave={(e) => {
                         e.currentTarget.classList.remove('ring-2', 'ring-blue-500');
                       }}
                     >
                       <div className="flex items-center">
                         <div className={`w-10 h-10 rounded-full ${
                           isDark 
                             ? 'bg-blue-900/30' 
                             : 'bg-blue-100'
                         } flex items-center justify-center mr-3 text-blue-600 dark:text-blue-400`}>
                           {category.id !== "all" && (
                             <i className="fa-solid fa-grip-vertical mr-1"></i>
                           )}
                           <i className={`fa-solid ${category.icon}`}></i>
                         </div>
                         <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                           {category.name}
                         </span>
                       </div>
                       <div className="flex space-x-2">
                         <button 
                           onClick={() => {
                             setNewCategory({ name: category.name, icon: category.icon });
                             setShowAddCategoryModal(true);
                           }}
                           className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500"
                         >
                           <i className="fa-solid fa-edit"></i>
                         </button>
                         {category.id !== "all" && (
                           <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500">
                             <i className="fa-solid fa-trash-alt"></i>
                           </button>
                         )}
                       </div>
                     </div>
                   ))}
                </div>
              </motion.div>
            )}
            
            {/* 文章审核 */}
            {activeTab === "review" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-clipboard-check text-orange-500 mr-2"></i>文章审核
                  </h2>
                  <div className="flex items-center gap-4">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      待审核：<span className="font-bold text-orange-500">{articleSubmissions.filter(s => s.status === 'pending').length}</span> 篇
                    </span>
                  </div>
                </div>
                
                {articleSubmissions.length === 0 ? (
                  <div className={`text-center py-16 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    <i className="fa-solid fa-inbox text-5xl mb-4 opacity-50"></i>
                    <p>暂无投稿文章</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {articleSubmissions.map((submission) => (
                      <div 
                        key={submission.id}
                        className={`p-5 rounded-xl border-2 transition-all ${
                          submission.status === 'pending' 
                            ? isDark 
                              ? 'bg-orange-900/10 border-orange-700/50' 
                              : 'bg-orange-50 border-orange-200'
                            : submission.status === 'approved'
                              ? isDark
                                ? 'bg-green-900/10 border-green-700/50'
                                : 'bg-green-50 border-green-200'
                              : isDark
                                ? 'bg-red-900/10 border-red-700/50'
                                : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {submission.title}
                            </h3>
                            <div className="flex items-center gap-3 mt-1">
                              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <i className="fa-solid fa-user mr-1"></i>{submission.author}
                              </span>
                              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <i className="fa-solid fa-folder mr-1"></i>{submission.category}
                              </span>
                              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <i className="fa-solid fa-clock mr-1"></i>{new Date(submission.createdAt).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            submission.status === 'pending' 
                              ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                              : submission.status === 'approved'
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          }`}>
                            {submission.status === 'pending' ? '待审核' : submission.status === 'approved' ? '已通过' : '已拒绝'}
                          </span>
                        </div>
                        
                        <div className={`p-4 rounded-lg mb-4 max-h-40 overflow-y-auto ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
                          <p className={`text-sm whitespace-pre-wrap ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {submission.content.substring(0, 500)}...
                          </p>
                        </div>
                        
                        {submission.tags && submission.tags.length > 0 && (
                          <div className="flex gap-2 mb-4">
                            {submission.tags.map((tag: string, index: number) => (
                              <span key={index} className={`px-2 py-1 rounded text-xs ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {submission.status === 'pending' && (
                          <div className="flex gap-3">
                            <button
                              onClick={() => {
                                // 审核通过，添加到文章列表
                                const newArticle = {
                                  id: Date.now().toString(),
                                  title: submission.title,
                                  content: submission.content,
                                  excerpt: submission.content.substring(0, 150) + '...',
                                  category: submission.category,
                                  tags: submission.tags,
                                  author: submission.author,
                                  publishDate: new Date().toISOString().split('T')[0],
                                  readTime: Math.ceil(submission.content.length / 500) + ' 分钟',
                                  imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
                                  views: 0
                                };
                                
                                const updatedArticles = [...adminArticles, newArticle];
                                setAdminArticles(updatedArticles);
                                localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
                                
                                // 更新投稿状态
                                const updatedSubmissions = articleSubmissions.map(s => 
                                  s.id === submission.id ? { ...s, status: 'approved' } : s
                                );
                                setArticleSubmissions(updatedSubmissions);
                                localStorage.setItem('article_submissions', JSON.stringify(updatedSubmissions));
                                
                                // 发放积分给投稿用户
                                const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                                const updatedUsers = users.map((u: any) => {
                                  if (u.id === submission.authorId) {
                                    return { ...u, points: (u.points || 0) + 50 };
                                  }
                                  return u;
                                });
                                localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
                                
                                toast.success(`审核通过！已发放50积分给${submission.author}`);
                              }}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium transition-colors"
                            >
                              <i className="fa-solid fa-check mr-2"></i>通过并发放50积分
                            </button>
                            <button
                              onClick={() => {
                                const reason = prompt('请输入拒绝原因：');
                                if (reason) {
                                  const updatedSubmissions = articleSubmissions.map(s => 
                                    s.id === submission.id ? { ...s, status: 'rejected', rejectReason: reason } : s
                                  );
                                  setArticleSubmissions(updatedSubmissions);
                                  localStorage.setItem('article_submissions', JSON.stringify(updatedSubmissions));
                                  toast.info('已拒绝该投稿');
                                }
                              }}
                              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg font-medium transition-colors"
                            >
                              <i className="fa-solid fa-times mr-2"></i>拒绝
                            </button>
                          </div>
                        )}
                        
                        {submission.status === 'approved' && (
                          <div className={`text-sm ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                            <i className="fa-solid fa-check-circle mr-1"></i>已通过审核，奖励50积分已发放
                          </div>
                        )}
                        
                        {submission.status === 'rejected' && submission.rejectReason && (
                          <div className={`text-sm ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                            <i className="fa-solid fa-times-circle mr-1"></i>拒绝原因：{submission.rejectReason}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
            
             {/* 工具管理（整合了上传和工具管理） */}
            {activeTab === "upload" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-tools text-blue-500 mr-2"></i>工具管理
                  </h2>
                  <div className="flex space-x-3">
                    {/* 批量删除按钮 */}
                    {selectedFiles.length > 0 && (
                      <button 
                        onClick={handleBulkDeleteFiles}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                      >
                        <i className="fa-solid fa-trash-alt mr-2"></i>
                        批量删除 ({selectedFiles.length})
                      </button>
                    )}
                    <button 
                      onClick={() => setShowAddToolModal(true)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                    >
                      <i className="fa-solid fa-plus mr-2"></i>
                      添加工具
                    </button>
                  </div>
                </div>
                
                {/* 工具分类管理 */}
                <div className={`p-6 rounded-lg mb-8 ${
                  isDark ? 'bg-gray-800' : 'bg-blue-50'
                }`}>
                  <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                    <i className="fa-solid fa-tags text-blue-600 dark:text-blue-400 mr-2"></i>
                    工具分类管理
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    {toolCategories.map((category) => (
                      <div key={category.id} className={`p-4 rounded-lg ${
                        isDark ? 'bg-gray-900' : 'bg-white'
                      } flex justify-between items-center`}>
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full mr-3 ${
                            isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                          } flex items-center justify-center text-blue-600 dark:text-blue-400`}>
                            <i className={`fa-solid ${category.icon}`}></i>
                          </div>
                          <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{category.name}</span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500">
                            <i className="fa-solid fa-edit"></i>
                          </button>
                          <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500">
                            <i className="fa-solid fa-trash-alt"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setShowAddCategoryModal(true)}
                    className={`text-sm flex items-center ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
                  >
                    <i className="fa-solid fa-plus mr-1"></i> 添加分类
                  </button>
                </div>
                
                {/* 工具列表 */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-full divide-y divide-gray-700">
                    <thead className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input
                            type="checkbox"
                            checked={selectedFiles.length > 0 && selectedFiles.length === mockTools.length}
                            onChange={(e) => handleSelectAllFiles(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          工具名称
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          分类
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          类型
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          创建时间
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y divide-gray-700 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                      {mockTools.map((tool) => (
                        <tr key={tool.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              checked={selectedFiles.includes(tool.id)}
                              onChange={() => handleFileSelect(tool.id)}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap max-w-xs">
                            <div className="flex items-center">
                              <div className={`w-10 h-10 rounded-lg mr-3 ${
                                isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                              } flex items-center justify-center text-blue-600 dark:text-blue-400`}>
                                <i className={`fa-solid ${tool.icon}`}></i>
                              </div>
                              <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                {tool.name}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              isDark 
                                ? 'bg-blue-900/30 text-blue-400' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {tool.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {tool.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {tool.createTime}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                               <button onClick={() => {
                                 setEditingTool(tool);
                                 setEditTool({
                                   name: tool.name,
                                   category: tool.category,
                                   type: tool.type,
                                   icon: tool.icon,
                                   description: tool.description,
                                   downloadUrl: tool.downloadUrl || ""
                                 });
                                 setShowEditToolModal(true);
                               }} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500">
                                <i className="fa-solid fa-edit mr-1"></i>编辑
                              </button>
                              <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500">
                                <i className="fa-solid fa-trash-alt mr-1"></i>删除
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {mockTools.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    暂无工具数据
                  </div>
                )}
              </motion.div>
            )}
             {/* 招聘管理 */}
             {activeTab === "jobs" && (
               <motion.div
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ duration: 0.5 }}
               >
                 <div className="flex justify-between items-center mb-6">
                   <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                     <i className="fa-solid fa-briefcase text-blue-500 mr-2"></i>招聘管理
                   </h2>
                   <div className="flex space-x-3">
                     {/* 批量删除按钮 */}
                     {selectedJobs.length > 0 && (
                       <button 
                         onClick={handleBulkDeleteJobs}
                         className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                       >
                         <i className="fa-solid fa-trash-alt mr-2"></i>
                         批量删除 ({selectedJobs.length})
                       </button>
                     )}
                     <button 
                       onClick={() => setShowAddJobModal(true)}
                       className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                     >
                       <i className="fa-solid fa-plus mr-2"></i>
                       添加岗位
                     </button>
                   </div>
                 </div>
                 
                 <div className="overflow-x-auto">
                   <table className="w-full min-w-full divide-y divide-gray-700">
                     <thead className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                       <tr>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           <input
                             type="checkbox"
                             checked={selectedJobs.length > 0 && selectedJobs.length === adminJobs.length}
                             onChange={(e) => handleSelectAllJobs(e.target.checked)}
                             className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                           />
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           岗位名称
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           公司名称
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           地点
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           薪资
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           发布日期
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           VIP
                         </th>
                         <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                           操作
                         </th>
                       </tr>
                     </thead>
                     <tbody className={`divide-y divide-gray-700 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                       {adminJobs.map((job) => (
                         <tr key={job.id}>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <input
                               type="checkbox"
                               checked={selectedJobs.includes(job.id)}
                               onChange={(e) => handleJobSelect(job.id)}
                               className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                             />
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap max-w-xs">
                             <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>
                               {job.title}
                             </div>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{job.company}</span>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{job.location}</span>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className="text-blue-600 dark:text-blue-400 font-medium">{job.salary}</span>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                             {job.postDate}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <label className="relative inline-flex items-center cursor-pointer">
                               <input
                                 type="checkbox"
                                 checked={job.isVIP || false}
                                 onChange={() => handleToggleJobVIP(job.id)}
                                 className="sr-only peer"
                               />
                               <div className={`w-11 h-6 rounded-full peer ${
                                 job.isVIP 
                                   ? 'bg-blue-600' 
                                   : isDark 
                                     ? 'bg-gray-700' 
                                     : 'bg-gray-300'
                               } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600`}></div>
                             </label>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                             <button 
                               onClick={() => {
                                 setEditingJob(job);
                                 setShowEditJobModal(true);
                               }}
                               className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500 mr-4"
                             >
                               <i className="fa-solid fa-edit mr-1"></i>编辑
                             </button>
                             <button 
                               onClick={() => handleDeleteJob(job.id)}
                               className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-500"
                             >
                               <i className="fa-solid fa-trash-alt mr-1"></i>删除
                             </button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
                 
                 {adminJobs.length === 0 && (
                   <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                     暂无招聘数据
                   </div>
                 )}
               </motion.div>
             )}
          </div>
        </div>
      </main>
      
      {/* 添加用户模态框 */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>添加用户</h3>
              <button 
                onClick={() => setShowAddUserModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  用户名
                </label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="请输入用户名"
                />
              </div>
              
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  邮箱
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="请输入邮箱"
                />
              </div>
              
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  密码
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="请输入密码"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={handleAddUser}
                className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                添加
              </button>
              <button 
                onClick={() => setShowAddUserModal(false)}
                className={`flex-1 py-2 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                } transition-colors`}
              >
                取消
              </button>
            </div>
          </motion.div>
        </div>
      )}
       
       {/* 修改VIP期限模态框 */}
       {showEditVIPModal && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
           <motion.div 
             className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                 <i className="fa-solid fa-calendar-alt text-blue-500 mr-2"></i>修改VIP到期时间
               </h3>
               <button 
                 onClick={() => {
                   setShowEditVIPModal(false);
                   setEditingVIPUserId(null);
                   setEditVIPExpiryDate("");
                 }}
                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
               >
                 <i className="fa-solid fa-times"></i>
               </button>
             </div>
             
             <div className="space-y-4">
               <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                 <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                   当前用户：{users.find(u => u.id === editingVIPUserId)?.username}
                 </p>
                 <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                   当前到期时间：{users.find(u => u.id === editingVIPUserId)?.vipExpiryDate}
                 </p>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   新的到期日期 <span className="text-red-500">*</span>
                 </label>
                 <input
                   type="date"
                   value={editVIPExpiryDate}
                   onChange={(e) => setEditVIPExpiryDate(e.target.value)}
                   min={new Date().toISOString().split('T')[0]}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                 />
               </div>
               
               <div className={`p-3 rounded-lg ${isDark ? 'bg-blue-900/20' : 'bg-blue-50'}`}>
                 <p className={`text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                   <i className="fa-solid fa-info-circle mr-1"></i>
                   提示：修改后的到期时间将立即生效
                 </p>
               </div>
             </div>
             
             <div className="flex space-x-3 mt-6">
               <button 
                 onClick={handleEditVIPExpiry}
                 className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
               >
                 确认修改
               </button>
               <button 
                 onClick={() => {
                   setShowEditVIPModal(false);
                   setEditingVIPUserId(null);
                   setEditVIPExpiryDate("");
                 }}
                 className={`flex-1 py-2 rounded-lg ${
                   isDark 
                     ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                     : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                 } transition-colors`}
               >
                 取消
               </button>
             </div>
           </motion.div>
         </div>
       )}
      
      {/* 添加分类模态框 */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{newCategory.name ? '编辑分类' : '添加分类'}</h3>
              <button 
                onClick={() => {
                  setShowAddCategoryModal(false);
                  setNewCategory({ name: "", icon: "" });
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  分类名称
                </label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="请输入分类名称"
                />
              </div>
              
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Font Awesome 图标类名
                </label>
                <input
                  type="text"
                  value={newCategory.icon}
                  onChange={(e) => setNewCategory({...newCategory, icon: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="例如：fa-globe"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={handleAddCategory}
                className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                保存
              </button>
              <button 
                onClick={() => {
                  setShowAddCategoryModal(false);
                  setNewCategory({ name: "", icon: "" });
                }}
                className={`flex-1 py-2 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                } transition-colors`}
              >
                取消
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
       {/* VIP设置模态框 */}
      {showVIPModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <i className="fa-solid fa-crown text-yellow-500 mr-2"></i>设置VIP权限
              </h3>
              <button 
                onClick={() => {
                  setShowVIPModal(false);
                  setSelectedUserId(null);
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  VIP时长
                </label>
                <select
                  value={vipDuration}
                  onChange={(e) => setVipDuration(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white' 
                      : 'bg-white border-gray-300 text-gray-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                >
                  <option value="1">1个月</option>
                  <option value="3">3个月</option>
                  <option value="6">6个月</option>
                  <option value="12">12个月</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={handleSetVIP}
                className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                确认设置
              </button>
              <button 
                onClick={() => {
                  setShowVIPModal(false);
                  setSelectedUserId(null);
                }}
                className={`flex-1 py-2 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                } transition-colors`}
              >
                取消
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* 发放称号模态框 */}
      {showGrantLevelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <i className="fa-solid fa-award text-purple-500 mr-2"></i>发放网安资质称号
              </h3>
              <button 
                onClick={() => {
                  setShowGrantLevelModal(false);
                  setGrantingUserId(null);
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            {/* 当前用户信息 */}
            {grantingUserId && (
              <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full mr-3 ${
                    isDark ? 'bg-purple-900/30' : 'bg-purple-100'
                  } flex items-center justify-center`}>
                    <i className={`fa-solid ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                      {users.find(u => u.id === grantingUserId)?.username.charAt(0).toUpperCase()}
                    </i>
                  </div>
                  <div>
                    <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {users.find(u => u.id === grantingUserId)?.username}
                    </div>
                    <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {users.find(u => u.id === grantingUserId)?.email}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* 等级选择 */}
            <div className="mb-6">
              <label className={`block mb-3 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                选择要授予的网安资质等级
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {securityLevels.map((level) => (
                  <motion.div
                    key={level.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedLevel === level.id
                        ? isDark
                          ? 'border-purple-500 bg-purple-900/20'
                          : 'border-purple-500 bg-purple-50'
                        : isDark
                          ? 'border-gray-700 hover:border-gray-600 bg-gray-800'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                    onClick={() => setSelectedLevel(level.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                        level.color === 'gold' 
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                          : level.color === 'purple'
                            ? 'bg-purple-500'
                            : level.color === 'red'
                              ? 'bg-red-500'
                              : level.color === 'orange'
                                ? 'bg-orange-500'
                                : level.color === 'yellow'
                                  ? 'bg-yellow-500'
                                  : level.color === 'green'
                                    ? 'bg-green-500'
                                    : 'bg-blue-500'
                      } text-white`}>
                        <i className={`fa-solid ${level.icon}`}></i>
                      </div>
                      <div className="flex-1">
                        <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {level.name} {level.title}
                        </div>
                        <div className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {level.description.substring(0, 20)}...
                        </div>
                      </div>
                      {selectedLevel === level.id && (
                        <i className="fa-solid fa-check-circle text-purple-500 text-lg"></i>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* 提示信息 */}
            <div className={`mb-6 p-4 rounded-lg ${
              isDark ? 'bg-blue-900/20 border border-blue-700/30' : 'bg-blue-50 border border-blue-200'
            }`}>
              <div className="flex items-start">
                <i className="fa-solid fa-info-circle text-blue-500 mt-0.5 mr-2"></i>
                <div className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>
                  <p className="font-medium mb-1">授予说明</p>
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>授予该等级后，用户将自动获得该等级及以下所有等级的证书</li>
                    <li>用户可以在个人中心查看已获得的资质称号</li>
                    <li>如需撤销，可在用户列表点击"撤销称号"按钮</li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* 操作按钮 */}
            <div className="flex space-x-3">
              <button 
                onClick={handleGrantLevel}
                className="flex-1 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium transition-all flex items-center justify-center"
              >
                <i className="fa-solid fa-award mr-2"></i>
                确认授予
              </button>
              <button 
                onClick={() => {
                  setShowGrantLevelModal(false);
                  setGrantingUserId(null);
                }}
                className={`flex-1 py-3 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                } transition-colors`}
              >
                取消
              </button>
            </div>
          </motion.div>
        </div>
      )}
       
       {/* 添加岗位模态框 */}
       {showAddJobModal && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
           <motion.div 
             className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>添加岗位</h3>
               <button 
                 onClick={() => {
                   setShowAddJobModal(false);
                   setNewJob({ 
                     title: "", 
                     company: "", 
                     location: "", 
                     salary: "", 
                     type: "全职",
                     experience: "1-3年",
                     education: "本科及以上",
                     description: "",
                     email: "",
                     requirements: [""]
                   });
                 }}
                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
               >
                 <i className="fa-solid fa-times"></i>
               </button>
             </div>
             
             <div className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     岗位名称 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={newJob.title}
                     onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入岗位名称"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     公司名称 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={newJob.company}
                     onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入公司名称"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作地点 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={newJob.location}
                     onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入工作地点，如：北京 · 朝阳区"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     薪资范围 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={newJob.salary}
                     onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入薪资范围，如：20K-35K·14薪"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作类型
                   </label>
                   <select
                     value={newJob.type}
                     onChange={(e) => setNewJob({...newJob, type: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="全职">全职</option>
                     <option value="兼职">兼职</option>
                     <option value="实习">实习</option>
                     <option value="远程">远程</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作经验
                   </label>
                   <select
                     value={newJob.experience}
                     onChange={(e) => setNewJob({...newJob, experience: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="应届生">应届生</option>
                     <option value="1-3年">1-3年</option>
                     <option value="3-5年">3-5年</option>
                     <option value="5-10年">5-10年</option>
                     <option value="10年以上">10年以上</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     学历要求
                   </label>
                   <select
                     value={newJob.education}
                     onChange={(e) => setNewJob({...newJob, education: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="大专及以上">大专及以上</option>
                     <option value="本科及以上">本科及以上</option>
                     <option value="硕士及以上">硕士及以上</option>
                     <option value="博士及以上">博士及以上</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     邮箱地址 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="email"
                     value={newJob.email}
                     onChange={(e) => setNewJob({...newJob, email: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入简历投递邮箱"
                     required
                   />
                 </div>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   职位描述 <span className="text-red-500">*</span>
                 </label>
                 <textarea
                   value={newJob.description}
                   onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border min-h-[120px] ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="请输入职位描述"
                   required
                 ></textarea>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   任职要求 <span className="text-red-500">*</span>
                 </label>
                 {newJob.requirements.map((req, index) => (
                   <div key={index} className="flex items-center mb-2">
                     <input
                       type="text"
                       value={req}
                       onChange={(e) => {
                         const newRequirements = [...newJob.requirements];
                         newRequirements[index] = e.target.value;
                         setNewJob({...newJob, requirements: newRequirements});
                       }}
                       className={`flex-1 px-4 py-2 rounded-lg border ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700 text-white' 
                           : 'bg-white border-gray-300 text-gray-700'
                       } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                       placeholder="请输入任职要求"
                     />
                     {newJob.requirements.length > 1 && (
                       <button 
                         type="button"
                         onClick={() => {
                           const newRequirements = [...newJob.requirements];
                           newRequirements.splice(index, 1);
                           setNewJob({...newJob, requirements: newRequirements});
                         }}
                         className="ml-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                       >
                         <i className="fa-solid fa-times"></i>
                       </button>
                     )}
                   </div>
                 ))}
                 <button 
                   type="button"
                   onClick={() => {
                     setNewJob({...newJob, requirements: [...newJob.requirements, ""]});
                   }}
                   className={`mt-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300`}
                 >
                   <i className="fa-solid fa-plus mr-1"></i> 添加要求
                 </button>
               </div>
             </div>
             
             <div className="flex space-x-3 mt-6">
               <button 
                 onClick={() => {
                   // 表单验证
                   if (!newJob.title || !newJob.company || !newJob.location || !newJob.salary || !newJob.email || !newJob.description || newJob.requirements.some(r => !r)) {
                     toast.error("请填写所有必填字段");
                     return;
                   }
                   
                  // 确保所有必填字段都已填写
                  if (!newJob.title || !newJob.company || !newJob.location || !newJob.salary || !newJob.email || !newJob.description || !newJob.requirements.some(r => r.trim())) {
                    toast.error("请填写所有必填字段");
                    return;
                  }
                  
                  // 创建新岗位对象
                  const jobToAdd: JobPosting = {
                    id: Date.now().toString(),
                    title: newJob.title,
                    company: newJob.company,
                    location: newJob.location,
                    salary: newJob.salary,
                    type: newJob.type,
                    experience: newJob.experience,
                    education: newJob.education,
                    email: newJob.email,
                    description: newJob.description,
                    requirements: newJob.requirements.filter(r => r.trim()),
                    postDate: new Date().toISOString().split('T')[0],
                    isVIP: false
                  };
                  
                  // 更新岗位列表
                  const updatedJobs = [...adminJobs, jobToAdd];
                  setAdminJobs(updatedJobs);
                  localStorage.setItem('mockJobs', JSON.stringify(updatedJobs));
                  toast.success("岗位添加成功");
                  
                  // 重置表单
                  setShowAddJobModal(false);
                  setNewJob({ 
                    title: "", 
                    company: "", 
                    location: "", 
                    salary: "", 
                    type: "全职",
                    experience: "1-3年",
                    education: "本科及以上",
                    description: "",
                    email: "",
                    requirements: [""]
                  });
                 }}
                 className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
               >
                 添加
               </button>
               <button 
                 onClick={() => {
                   setShowAddJobModal(false);
                   setNewJob({ 
                     title: "", 
                     company: "", 
                     location: "", 
                     salary: "", 
                     type: "全职",
                     experience: "1-3年",
                     education: "本科及以上",
                     description: "",
                     email: "",
                     requirements: [""]
                   });
                 }}
                 className={`flex-1 py-2 rounded-lg ${
                   isDark 
                     ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                     : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                 } transition-colors`}
               >
                 取消
               </button>
             </div>
           </motion.div>
         </div>
       )}
       
       {/* 编辑岗位模态框 */}
       {showEditJobModal && editingJob && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
           <motion.div 
             className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>编辑岗位</h3>
               <button 
                 onClick={() => {
                   setShowEditJobModal(false);
                   setEditingJob(null);
                 }}
                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
               >
                 <i className="fa-solid fa-times"></i>
               </button>
             </div>
             
             <div className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     岗位名称 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={editingJob.title}
                     onChange={(e) => setEditingJob({...editingJob, title: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入岗位名称"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     公司名称 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={editingJob.company}
                     onChange={(e) => setEditingJob({...editingJob, company: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入公司名称"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作地点 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={editingJob.location}
                     onChange={(e) => setEditingJob({...editingJob, location: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入工作地点，如：北京 · 朝阳区"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     薪资范围 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={editingJob.salary}
                     onChange={(e) => setEditingJob({...editingJob, salary: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入薪资范围，如：20K-35K·14薪"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作类型
                   </label>
                   <select
                     value={editingJob.type}
                     onChange={(e) => setEditingJob({...editingJob, type: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="全职">全职</option>
                     <option value="兼职">兼职</option>
                     <option value="实习">实习</option>
                     <option value="远程">远程</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     工作经验
                   </label>
                   <select
                     value={editingJob.experience}
                     onChange={(e) => setEditingJob({...editingJob, experience: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="应届生">应届生</option>
                     <option value="1-3年">1-3年</option>
                     <option value="3-5年">3-5年</option>
                     <option value="5-10年">5-10年</option>
                     <option value="10年以上">10年以上</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     学历要求
                   </label>
                   <select
                     value={editingJob.education}
                     onChange={(e) => setEditingJob({...editingJob, education: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   >
                     <option value="大专及以上">大专及以上</option>
                     <option value="本科及以上">本科及以上</option>
                     <option value="硕士及以上">硕士及以上</option>
                     <option value="博士及以上">博士及以上</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     邮箱地址 <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="email"
                     value={editingJob.email}
                     onChange={(e) => setEditingJob({...editingJob, email: e.target.value})}
                     className={`w-full px-4 py-2 rounded-lg border ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700 text-white' 
                         : 'bg-white border-gray-300 text-gray-700'
                     } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     placeholder="请输入简历投递邮箱"
                     required
                   />
                 </div>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   职位描述 <span className="text-red-500">*</span>
                 </label>
                 <textarea
                   value={editingJob.description}
                   onChange={(e) => setEditingJob({...editingJob, description: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border min-h-[120px] ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="请输入职位描述"
                   required
                 ></textarea>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   任职要求 <span className="text-red-500">*</span>
                 </label>
                 {editingJob.requirements.map((req, index) => (
                   <div key={index} className="flex items-center mb-2">
                     <input
                       type="text"
                       value={req}
                       onChange={(e) => {
                         const newRequirements = [...editingJob.requirements];
                         newRequirements[index] = e.target.value;
                         setEditingJob({...editingJob, requirements: newRequirements});
                       }}
                       className={`flex-1 px-4 py-2 rounded-lg border ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700 text-white' 
                           : 'bg-white border-gray-300 text-gray-700'
                       } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                       placeholder="请输入任职要求"
                     />
                     {editingJob.requirements.length > 1 && (
                       <button 
                         type="button"
                         onClick={() => {
                           const newRequirements = [...editingJob.requirements];
                           newRequirements.splice(index, 1);
                           setEditingJob({...editingJob, requirements: newRequirements});
                         }}
                         className="ml-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                       >
                         <i className="fa-solid fa-times"></i>
                       </button>
                     )}
                   </div>
                 ))}
                 <button 
                   type="button"
                   onClick={() => {
                     setEditingJob({...editingJob, requirements: [...editingJob.requirements, ""]});
                   }}
                   className={`mt-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300`}
                 >
                   <i className="fa-solid fa-plus mr-1"></i> 添加要求
                 </button>
               </div>
               
               <div className="flex items-center">
                 <input
                   type="checkbox"
                   id="isVIP"
                   checked={editingJob.isVIP || false}
                   onChange={(e) => setEditingJob({...editingJob, isVIP: e.target.checked})}
                   className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                 />
                 <label htmlFor="isVIP" className={`ml-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   设置为VIP岗位 <i className="fa-solid fa-crown text-yellow-500 ml-1"></i>
                 </label>
               </div>
             </div>
             
             <div className="flex space-x-3 mt-6">
               <button 
                 onClick={() => {
                   // 表单验证
                   if (!editingJob.title || !editingJob.company || !editingJob.location || !editingJob.salary || !editingJob.email || !editingJob.description || editingJob.requirements.some(r => !r)) {
                     toast.error("请填写所有必填字段");
                     return;
                   }
                   
                   const updatedJobs = adminJobs.map(job => 
                     job.id === editingJob.id ? editingJob : job
                   );
                   
                   setAdminJobs(updatedJobs);
                   localStorage.setItem('mockJobs', JSON.stringify(updatedJobs));
                   toast.success("岗位更新成功");
                   setShowEditJobModal(false);
                   setEditingJob(null);
                 }}
                 className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
               >
                 保存
               </button>
               <button 
                 onClick={() => {
                   setShowEditJobModal(false);
                   setEditingJob(null);
                 }}
                 className={`flex-1 py-2 rounded-lg ${
                   isDark 
                     ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                     : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                 } transition-colors`}
               >
                 取消
               </button>
             </div>
           </motion.div>
         </div>
       )}
       
       {/* 编辑工具模态框 */}
       {showEditToolModal && editingTool && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
           <motion.div 
             className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>编辑工具</h3>
               <button 
                 onClick={() => {
                   setShowEditToolModal(false);
                   setEditingTool(null);
                 }}
                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
               >
                 <i className="fa-solid fa-times"></i>
               </button>
             </div>
             
             <div className="space-y-4">
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   工具名称 <span className="text-red-500">*</span>
                 </label>
                 <input
                   type="text"
                   value={editTool.name}
                   onChange={(e) => setEditTool({...editTool, name: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="请输入工具名称"
                   required
                 />
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   分类 <span className="text-red-500">*</span>
                 </label>
                 <select
                   value={editTool.category}
                   onChange={(e) => setEditTool({...editTool, category: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   required
                 >
                   <option value="">请选择分类</option>
                   {toolCategories.map(category => (
                     <option key={category.id} value={category.name}>
                       {category.name}
                     </option>
                   ))}
                 </select>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   类型 <span className="text-red-500">*</span>
                 </label>
                 <input
                   type="text"
                   value={editTool.type}
                   onChange={(e) => setEditTool({...editTool, type: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="如：网络扫描、渗透测试等"
                   required
                 />
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   图标
                 </label>
                 <select
                   value={editTool.icon}
                   onChange={(e) => setEditTool({...editTool, icon: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                 >
                   <option value="fa-tools">工具 (fa-tools)</option>
                   <option value="fa-network-wired">网络 (fa-network-wired)</option>
                   <option value="fa-search">搜索 (fa-search)</option>
                   <option value="fa-virus">病毒 (fa-virus)</option>
                   <option value="fa-shield-alt">盾牌 (fa-shield-alt)</option>
                   <option value="fa-key">密钥 (fa-key)</option>
                 </select>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   描述 <span className="text-red-500">*</span>
                 </label>
                 <textarea
                   value={editTool.description}
                   onChange={(e) => setEditTool({...editTool, description: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border min-h-[100px] ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="请输入工具描述"
                   required
                 ></textarea>
               </div>
               
               <div>
                 <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   下载链接
                 </label>
                 <input
                   type="url"
                   value={editTool.downloadUrl}
                   onChange={(e) => setEditTool({...editTool, downloadUrl: e.target.value})}
                   className={`w-full px-4 py-2 rounded-lg border ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white' 
                       : 'bg-white border-gray-300 text-gray-700'
                   } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                   placeholder="请输入下载链接（可选）"
                 />
               </div>
             </div>
             
             <div className="flex space-x-3 mt-6">
               <button 
                 onClick={() => {
                   // 表单验证
                   if (!editTool.name || !editTool.category || !editTool.type || !editTool.description) {
                     toast.error("请填写所有必填字段");
                     return;
                   }
                   
                   // 更新工具数据（实际应用中应该更新本地存储或API）
                   // 这里仅作演示，实际更新逻辑需要根据项目实际情况实现
                   toast.success("工具更新成功");
                   setShowEditToolModal(false);
                   setEditingTool(null);
                 }}
                 className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
               >
                 保存
               </button>
               <button 
                 onClick={() => {
                   setShowEditToolModal(false);
                   setEditingTool(null);
                 }}
                 className={`flex-1 py-2 rounded-lg ${
                   isDark 
                     ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                     : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                 } transition-colors`}>
                 取消
               </button>
             </div>
           </motion.div>
         </div>
       )}
       
       {/* 添加工具模态框 */}
       {showAddToolModal && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
           <motion.div 
             className={`w-full max-w-lg p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                 <i className="fa-solid fa-tools text-blue-500 mr-2"></i>添加工具
               </h3>
               <button 
                 onClick={() => {
                   setShowAddToolModal(false);
                   setNewTool({
                     name: "",
                     category: "",
                     type: "",
                     icon: "fa-tools",
                     description: ""
                   });
                   setToolFileName("");
                 }}
                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
               >
                 <i className="fa-solid fa-times"></i>
               </button>
             </div>
             
             {/* 步骤指示器 */}
             <div className={`mb-6 p-3 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
               <div className="flex items-center justify-between">
                 <div className="flex items-center">
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isDark ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'}`}>1</div>
                   <span className={`ml-2 text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>填写工具信息</span>
                 </div>
                 <div className={`h-0.5 w-8 ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                 <div className="flex items-center">
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-300 text-gray-500'}`}>2</div>
                   <span className={`ml-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>上传文件（可选）</span>
                 </div>
               </div>
             </div>
             
             <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
               {/* 基本信息 */}
               <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-blue-50/50'}`}>
                 <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   <i className="fa-solid fa-info-circle mr-1 text-blue-500"></i>基本信息
                 </h4>
                 
                 <div className="space-y-3">
                   <div>
                     <label className={`block mb-1 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                       工具名称 <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="text"
                       value={newTool.name}
                       onChange={(e) => setNewTool({...newTool, name: e.target.value})}
                       className={`w-full px-4 py-2 rounded-lg border ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700 text-white' 
                           : 'bg-white border-gray-300 text-gray-700'
                       } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                       placeholder="请输入工具名称"
                       required
                     />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-3">
                     <div>
                       <label className={`block mb-1 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                         分类 <span className="text-red-500">*</span>
                       </label>
                       <select
                         value={newTool.category}
                         onChange={(e) => setNewTool({...newTool, category: e.target.value})}
                         className={`w-full px-4 py-2 rounded-lg border ${
                           isDark 
                             ? 'bg-gray-800 border-gray-700 text-white' 
                             : 'bg-white border-gray-300 text-gray-700'
                         } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                         required
                       >
                         <option value="">请选择分类</option>
                         {toolCategories.map(category => (
                           <option key={category.id} value={category.name}>
                             {category.name}
                           </option>
                         ))}
                       </select>
                     </div>
                     
                     <div>
                       <label className={`block mb-1 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                         类型 <span className="text-red-500">*</span>
                       </label>
                       <input
                         type="text"
                         value={newTool.type}
                         onChange={(e) => setNewTool({...newTool, type: e.target.value})}
                         className={`w-full px-4 py-2 rounded-lg border ${
                           isDark 
                             ? 'bg-gray-800 border-gray-700 text-white' 
                             : 'bg-white border-gray-300 text-gray-700'
                         } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                         placeholder="如：网络扫描"
                         required
                       />
                     </div>
                   </div>
                   
                   <div>
                     <label className={`block mb-1 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                       图标
                     </label>
                     <select
                       value={newTool.icon}
                       onChange={(e) => setNewTool({...newTool, icon: e.target.value})}
                       className={`w-full px-4 py-2 rounded-lg border ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700 text-white' 
                           : 'bg-white border-gray-300 text-gray-700'
                       } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                     >
                       <option value="fa-tools">工具 (fa-tools)</option>
                       <option value="fa-network-wired">网络 (fa-network-wired)</option>
                       <option value="fa-search">搜索 (fa-search)</option>
                       <option value="fa-virus">病毒 (fa-virus)</option>
                       <option value="fa-shield-alt">盾牌 (fa-shield-alt)</option>
                       <option value="fa-key">密钥 (fa-key)</option>
                       <option value="fa-lock">锁 (fa-lock)</option>
                       <option value="fa-bug">Bug (fa-bug)</option>
                     </select>
                   </div>
                   
                   <div>
                     <label className={`block mb-1 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                       描述 <span className="text-red-500">*</span>
                     </label>
                     <textarea
                       value={newTool.description}
                       onChange={(e) => setNewTool({...newTool, description: e.target.value})}
                       className={`w-full px-4 py-2 rounded-lg border min-h-[80px] ${
                         isDark 
                           ? 'bg-gray-800 border-gray-700 text-white' 
                           : 'bg-white border-gray-300 text-gray-700'
                       } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                       placeholder="请输入工具描述"
                       required
                     ></textarea>
                   </div>
                 </div>
               </div>
               
               {/* 文件上传 - 可选 */}
               <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                 <h4 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   <i className="fa-solid fa-upload mr-1 text-blue-500"></i>上传文件（可选）
                 </h4>
                 
                 <div className={`border-2 border-dashed rounded-lg p-4 text-center ${
                   isDark ? 'border-gray-700' : 'border-gray-300'
                 }`}>
                   {toolFileName ? (
                     <div className={`p-3 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center">
                           <i className="fa-solid fa-file-archive text-blue-500 mr-2"></i>
                           <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{toolFileName}</span>
                         </div>
                         <button 
                           onClick={() => setToolFileName("")}
                           className="text-red-500 hover:text-red-600"
                         >
                           <i className="fa-solid fa-times"></i>
                         </button>
                       </div>
                     </div>
                   ) : (
                     <>
                       <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400 mb-2"></i>
                       <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                         点击选择文件或拖拽到此处
                       </p>
                       <label className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer inline-block text-sm">
                         <input type="file" className="hidden" onChange={handleToolFileUpload} />
                         选择文件
                       </label>
                       <p className={`mt-2 text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                         支持 PDF, DOC, ZIP, RAR, 7Z (最大 2GB)
                       </p>
                     </>
                   )}
                 </div>
                 
                 <div className={`mt-3 p-2 rounded ${isDark ? 'bg-yellow-900/20' : 'bg-yellow-50'}`}>
                   <p className={`text-xs ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
                     <i className="fa-solid fa-lightbulb mr-1"></i>
                     提示：文件上传为可选项，您可以先发布工具信息，之后再补充文件
                   </p>
                 </div>
               </div>
             </div>
             
             <div className="flex space-x-3 mt-6">
               <button 
                 onClick={handleAddTool}
                 className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center justify-center"
               >
                 <i className="fa-solid fa-check mr-2"></i>
                 {toolFileName ? '发布工具' : '发布工具信息'}
               </button>
               <button 
                 onClick={() => {
                   setShowAddToolModal(false);
                   setNewTool({
                     name: "",
                     category: "",
                     type: "",
                     icon: "fa-tools",
                     description: ""
                   });
                   setToolFileName("");
                 }}
                 className={`flex-1 py-2 rounded-lg ${
                   isDark 
                     ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                     : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                 } transition-colors`}>
                 取消
               </button>
             </div>
           </motion.div>
         </div>
       )}
      
      <Footer />
    </div>
  );
}