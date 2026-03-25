import React from 'react';
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthContext, User } from './contexts/authContext';
import { Toaster } from 'sonner';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';

  // 导入页面组件
  import Home from './pages/Home';
  import Articles from './pages/Articles';
  import ArticleDetail from './pages/ArticleDetail';
  import Jobs from './pages/Jobs';
  import Categories from './pages/Categories';
  import About from './pages/About';
  import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import ArticleEdit from './pages/ArticleEdit';
import VipSubscribe from './pages/VipSubscribe';
import { Empty } from './components/Empty';
import Tools from './pages/Tools';
import AISecurityAssistant from './pages/AISecurityAssistant';
import VulnerabilityFixer from './pages/VulnerabilityFixer'
import SecurityLevelSystem from './pages/SecurityLevelSystem'
import BookSummary from './pages/BookSummary'
import Forum from './pages/Forum'
import ForumList from './pages/ForumList'

// Mock用户数据
const mockUsers = [
  {
    id: '1',
    username: 'test',
    password: 'password',
    email: 'test@example.com',
    avatar: '',
    registerDate: '2026-01-01',
    inviteCode: 'A1B2-C3D4-E5F6-G7H8',
    points: 100,
    inviteCount: 0
  }
];

function App() {
  // 认证状态管理
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

// 检查本地存储中的认证状态
  useEffect(() => {
    // 首先检查是否有管理员登录信息
    const savedAdmin = localStorage.getItem('admin');
    if (savedAdmin) {
      try {
        const parsedAdmin = JSON.parse(savedAdmin);
        setUser(parsedAdmin);
        setIsAuthenticated(true);
        return; // 如果有管理员信息，直接返回，不再检查普通用户
      } catch (error) {
        console.error('Failed to parse admin data:', error);
        localStorage.removeItem('admin');
      }
    }
    
    // 如果没有管理员信息，检查普通用户信息
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        
        // 检查VIP是否过期
        if (parsedUser.isVIP && parsedUser.vipExpiry) {
          const expiryDate = new Date(parsedUser.vipExpiry);
          const now = new Date();
          
          if (expiryDate < now) {
            // VIP已过期，更新用户状态
            parsedUser.isVIP = false;
            parsedUser.vipExpiryDate = undefined;
            localStorage.setItem('user', JSON.stringify(parsedUser));
          }
        }
        
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to parse user data:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // 登录方法
  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      // 检查是否是模拟用户
      const mockUser = mockUsers.find(u => u.username === username && u.password === password);
      if (mockUser) {
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(mockUser));
        return true;
      }
      
      // 检查注册用户
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const foundUser = registeredUsers.find((u: User) => 
        u.username === username && u.password === password
      );
      
      if (foundUser) {
        setUser(foundUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(foundUser));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  // 管理员登录方法
  const loginAdmin = async (username: string, password: string): Promise<boolean> => {
    try {
      // 检查是否是管理员账户（在实际项目中应该有更安全的验证方式）
      if (username === 'mahaiwuqie' && password === 'mahaiwuqie') {
        const adminUser: User = {
          id: 'admin',
          username: username, // 使用用户输入的用户名
          email: 'admin@leesec.com',
          isAdmin: true,
          registerDate: '2026-01-01'
        };
        
        // 确保正确设置用户状态
        setUser(adminUser);
        setIsAuthenticated(true);
        
        // 存储到本地存储
        localStorage.setItem('admin', JSON.stringify(adminUser));
        
        console.log('Admin login successful:', adminUser);
        return true;
      } else {
        console.log('Admin login failed: Invalid credentials');
        return false;
      }
    } catch (error) {
      console.error('Admin login error:', error);
      return false;
    }
  };

  // 注册方法
  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      // 检查是否已存在
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const exists = registeredUsers.some((u: User) => u.username === username || u.email === email);
      
      if (exists) {
        return false;
      }
      
      // 生成邀请码格式：xxxx-xxxx-xxxx-xxxx（数字和英文字母组合）
      const generateInviteCode = (): string => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        const generateSegment = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
        return `${generateSegment()}-${generateSegment()}-${generateSegment()}-${generateSegment()}`;
      };
      
      // 创建新用户
      const newUser: User = {
        id: Date.now().toString(),
        username,
        email,
        password,
        registerDate: new Date().toISOString().split('T')[0],
        inviteCode: generateInviteCode(),
        points: 0,
        inviteCount: 0
      };
      
      registeredUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  // 退出登录方法
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('admin'); // 同时移除管理员信息
  };

  // 更新用户信息
  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    // 同步更新registeredUsers中的用户信息
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const userIndex = registeredUsers.findIndex((u: User) => u.id === user.id);
    if (userIndex !== -1) {
      registeredUsers[userIndex] = { ...registeredUsers[userIndex], ...userData };
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }
  };

  // 认证上下文值
  const authContextValue = {
    isAuthenticated,
    user,
    setIsAuthenticated,
    setUser,
    login,
    register,
    logout,
    updateUser,
    loginAdmin
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      <Routes>
            <Route path="/" element={<Home />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/jobs" element={<Jobs />} />
           <Route path="/category/:categoryId" element={<Articles />} />
           <Route path="/tag/:tag" element={<Articles />} />
         <Route path="/article/:id" element={<ArticleDetail />} />
         <Route path="/categories" element={<Categories />} />
           <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
             <Route path="/register" element={<Register />} />
             <Route path="/profile" element={<Profile />} />
             <Route path="/favorites" element={<Favorites />} />
             <Route path="/admin" element={<Admin />} />
             <Route path="/article-edit" element={<ArticleEdit />} />
              <Route path="/article-edit/:id" element={<ArticleEdit />} />
              <Route path="/tools" element={<Tools />} />
              <Route path="/vip-subscribe" element={<VipSubscribe />} />
               <Route path="/ai-assistant" element={<AISecurityAssistant />} />
                <Route path="/vulnerability-fixer" element={<VulnerabilityFixer />} />
                <Route path="/security-levels" element={<SecurityLevelSystem />} />
                <Route path="/book-summary" element={<BookSummary />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/forum/list" element={<ForumList />} />
                <Route path="/forum/:category" element={<Forum />} />

              <Route path="/guides" element={<Empty />} />
              <Route path="/courses" element={<Empty />} />
              <Route path="/contact" element={<Empty />} />
              <Route path="/privacy" element={<Empty />} />
              <Route path="/terms" element={<Empty />} />
              <Route path="/sitemap" element={<Empty />} />
        </Routes>
      <Toaster />
      <FloatingAIAssistant />
    </AuthContext.Provider>
  );
}

export default App;