import React from 'react';
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { articles } from "@/mock/articles";
import { toast } from "sonner";

export function Header() {
  const { theme, toggleTheme, isDark } = useTheme();
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof articles>([]);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.info("请输入搜索内容");
      return;
    }

    const results = articles.filter(article => 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    
    setSearchResults(results);
    
    if (results.length === 0) {
      toast.info("没有找到相关文章");
    }
  };

  // 关闭搜索面板
  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  // 点击搜索结果跳转
  const handleResultClick = (articleId: string) => {
    navigate(`/article/${articleId}`);
    closeSearch();
  };

  // 获取搜索提示文本
  const getSearchTooltipText = () => {
    if (location.pathname === '/jobs') {
      return '高级安全工程师';
    } else {
      return '漏洞挖掘、渗透测试...';
    }
  };

  return (
    <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-900/95 backdrop-blur-sm' : 'bg-white/95 backdrop-blur-sm'} border-b ${isDark ? 'border-gray-800/50' : 'border-gray-100'} transition-all duration-300`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and brand name */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white w-9 h-9 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <i className="fa-solid fa-shield-halved text-lg"></i>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-white tracking-tight">lee信安</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link to="/" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>首页</Link>
            <Link to="/articles" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>文章</Link>
            <Link to="/jobs" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>招聘</Link>
            <Link to="/categories" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>分类</Link>
            <Link to="/tools" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>工具</Link>
            <Link to="/forum" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>论坛</Link>
            
               {/* 更多下拉菜单 */}
               <div className="relative">
                 <button 
                   onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                   onBlur={() => setTimeout(() => setIsMoreMenuOpen(false), 200)}
                   className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
                 >
                   更多
                   <i className={`fa-solid fa-chevron-down ml-1.5 text-xs opacity-60 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`}></i>
                 </button>
                 {isMoreMenuOpen && (
                   <div className={`absolute top-full left-0 mt-1 w-44 rounded-xl shadow-lg py-1.5 z-50 ${isDark ? 'bg-gray-800 border border-gray-700/50' : 'bg-white border border-gray-100'}`}>
                     <Link 
                       to="/vulnerability-fixer" 
                       className={`flex items-center px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:bg-purple-900/20 hover:text-purple-400' : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'}`}
                       onClick={() => setIsMoreMenuOpen(false)}
                     >
                       <i className="fa-solid fa-code-fork mr-2.5 text-purple-500 text-xs"></i>自愈工坊
                     </Link>
                     <Link 
                       to="/security-levels" 
                       className={`flex items-center px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:bg-blue-900/20 hover:text-blue-400' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`}
                       onClick={() => setIsMoreMenuOpen(false)}
                     >
                       <i className="fa-solid fa-graduation-cap mr-2.5 text-blue-500 text-xs"></i>网安资质
                     </Link>
                     <Link 
                       to="/book-summary" 
                       className={`flex items-center px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:bg-green-900/20 hover:text-green-400' : 'text-gray-600 hover:bg-green-50 hover:text-green-600'}`}
                       onClick={() => setIsMoreMenuOpen(false)}
                     >
                       <i className="fa-solid fa-book mr-2.5 text-green-500 text-xs"></i>书籍提炼
                     </Link>
                   </div>
                 )}
               </div>
             <Link to="/about" className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800/50 hover:shadow-md hover:shadow-blue-500/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:shadow-md hover:shadow-blue-500/5'}`}>关于</Link>
          </nav>

           {/* Right side actions */}
          <div className="flex items-center space-x-2">
        {/* Conditionally render search button only if not on jobs page */}
        {location.pathname !== '/jobs' && (
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.05] hover:shadow-md hover:shadow-blue-500/10"
            aria-label="Search"
          >
            <i className="fa-solid fa-search text-base"></i>
          </button>
        )}

            {/* Theme toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.05] hover:shadow-md hover:shadow-amber-500/10"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? 
                <i className="fa-solid fa-moon text-base"></i> : 
                <i className="fa-solid fa-sun text-base"></i>
              }
            </button>

            {/* User authentication */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.05]">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-medium shadow-sm">
                    {user ? (
                      user.username.charAt(0).toUpperCase()
                    ) : (
                      <i className="fa-solid fa-user text-xs"></i>
                    )}
                  </div>
                </button>
                <div className={`absolute right-0 mt-1 w-44 rounded-xl shadow-lg py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 ${isDark ? 'bg-gray-800 border border-gray-700/50' : 'bg-white border border-gray-100'}`}>
                    <Link to="/profile" className={`flex items-center px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:bg-blue-900/20 hover:text-blue-400' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`}>
                       <i className="fa-solid fa-user mr-2 text-xs"></i>个人中心
                     </Link>
                     <Link to="/favorites" className={`flex items-center px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-gray-300 hover:bg-purple-900/20 hover:text-purple-400' : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'}`}>
                       <i className="fa-solid fa-bookmark mr-2 text-xs"></i>我的收藏
                     </Link>
                   <button 
                     onClick={logout} 
                     className={`flex items-center w-full text-left px-4 py-2 text-sm mx-1.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${isDark ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300' : 'text-red-500 hover:bg-red-50 hover:text-red-600'}`}
                   >
                     <i className="fa-solid fa-sign-out mr-2 text-xs"></i>退出登录
                   </button>
                </div>
              </div>
             ) : (
                <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5 hover:scale-[1.02] inline-flex items-center">
                  登录
                </Link>
             )}

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              aria-label="Open main menu"
            >
              <i className={`fa-solid text-base ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} ${isDark ? 'bg-gray-900 border-t border-gray-800/50' : 'bg-white border-t border-gray-100'}`}>
        <div className="px-3 py-3 space-y-0.5">
           <Link 
              to="/" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              首页
            </Link>
            <Link 
              to="/articles" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              文章
            </Link>
            <Link 
              to="/jobs" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              招聘
            </Link>
            <Link 
              to="/categories" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              分类
            </Link>
            <Link 
              to="/tools" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              工具
            </Link>
            <Link 
              to="/forum" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              论坛
            </Link>
             <Link 
              to="/vulnerability-fixer" 
              className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <i className="fa-solid fa-code-fork mr-2 text-purple-500 text-xs"></i>自愈工坊
            </Link>
            <div className={`px-3 py-2 ${isDark ? 'text-gray-500' : 'text-gray-400'} text-xs font-medium`}>
              更多
            </div>
            <Link 
              to="/security-levels" 
              className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <i className="fa-solid fa-graduation-cap mr-2 text-blue-500 text-xs"></i>网安资质
            </Link>
            <Link 
              to="/book-summary" 
              className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <i className="fa-solid fa-book mr-2 text-green-500 text-xs"></i>书籍提炼
            </Link>
            <Link 
              to="/about" 
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              关于
            </Link>
          {!isAuthenticated && (
            <Link 
              to="/login" 
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 mt-2"
            >
              登录
            </Link>
          )}
        </div>
      </div>

      {/* Search panel */}
      {isSearchOpen && (<div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-20">
          <div className={`w-full max-w-2xl ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-100'} rounded-2xl shadow-2xl p-5 transform transition-all duration-200`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>搜索文章</h2>
              <button onClick={closeSearch} className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <i className="fa-solid fa-times text-base"></i>
              </button>
            </div>
            
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="输入关键词搜索文章..."
                  className={`w-full pl-10 pr-20 py-3 rounded-xl text-sm ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                  } border focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
                  autoFocus
                />
                <div className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <i className="fa-solid fa-search"></i>
                </div>
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1.5 rounded-lg font-medium"
                >
                  搜索
                </button>
              </div>
            </form>
            
            {/* Search results */}
            {searchResults.length > 0 && (
              <div className={`rounded-xl divide-y ${isDark ? 'bg-gray-800/50 divide-gray-700/50' : 'bg-gray-50 divide-gray-100'} max-h-80 overflow-y-auto`}>
                {searchResults.map((article) => (
                  <div 
                    key={article.id}
                    onClick={() => handleResultClick(article.id)}
                    className={`p-3.5 cursor-pointer transition-colors ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-100'}`}
                  >
                     <h3 className={`font-medium text-sm mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                       {highlightKeyword(article.title, searchQuery)}
                     </h3>
                     <p className={`text-xs mb-2 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                       {highlightKeyword(article.excerpt, searchQuery)}
                     </p>
                     <div className="flex items-center text-xs">
                       <span className={`${isDark ? 'text-blue-400' : 'text-blue-600'} mr-3`}>{article.category}</span>
                       <span className="text-gray-400">{article.publishDate}</span>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
     </header>
   );
 }

// 高亮搜索关键字的函数
function highlightKeyword(text: string, keyword: string): JSX.Element {
  if (!keyword.trim()) {
    return <>{text}</>;
  }
  
  const parts = text.split(new RegExp(`(${keyword})`, 'gi'));
  
  return (
    <>
      {parts.map((part, index) => 
        part.toLowerCase() === keyword.toLowerCase() ? (
          <span key={index} className="bg-yellow-200 text-red-700 px-1 rounded">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}