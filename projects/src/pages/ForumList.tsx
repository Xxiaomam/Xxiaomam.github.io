import React from 'react';
import { useState, useEffect, useContext } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext as useAuthContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";

// 论坛分类
interface ForumCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

// 帖子
interface Post {
  id: string;
  categoryId: string;
  title: string;
  content: string;
  author: { id: string; username: string; avatar?: string };
  createdAt: string;
  views: number;
  likes: number;
  replies: number;
  isPinned?: boolean;
  isEssence?: boolean;
}

const categories: ForumCategory[] = [
  { id: 'newbie', name: '新手问答', icon: 'fa-seedling', description: '安全入门问题', color: 'green' },
  { id: 'pentest', name: '渗透测试', icon: 'fa-user-secret', description: '渗透测试技术交流', color: 'red' },
  { id: 'vuln', name: '漏洞研究', icon: 'fa-bug', description: '漏洞挖掘与分析', color: 'orange' },
  { id: 'ctf', name: 'CTF竞赛', icon: 'fa-flag', description: 'CTF赛事、题解', color: 'blue' }
];

export default function ForumList() {
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // 加载数据
  useEffect(() => {
    const savedPosts = localStorage.getItem('forum_posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, []);

  // 过滤帖子
  const filteredPosts = posts.filter(post => {
    const matchCategory = activeCategory === 'all' || post.categoryId === activeCategory;
    const matchSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // 排序帖子
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // 格式化时间
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;
    
    return date.toLocaleDateString();
  };

  // 获取分类信息
  const getCategory = (categoryId: string) => categories.find(c => c.id === categoryId) || categories[0];

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* 页面标题 */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={() => navigate('/forum')}
                  className={`text-sm ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <i className="fa-solid fa-arrow-left mr-1"></i>返回论坛
                </button>
              </div>
              <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                📋 全部帖子
              </h1>
              <p className={`mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                共 {sortedPosts.length} 篇帖子
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* 左侧分类 */}
            <div className="lg:w-64 flex-shrink-0">
              <div className={`rounded-xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg sticky top-20`}>
                <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>板块分类</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveCategory('all')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      activeCategory === 'all'
                        ? 'bg-blue-600 text-white'
                        : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <i className="fa-solid fa-bars mr-2"></i>全部帖子
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        activeCategory === cat.id
                          ? 'bg-blue-600 text-white'
                          : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <i className={`fa-solid ${cat.icon} mr-2 text-${cat.color}-500`}></i>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧内容 */}
            <div className="flex-grow">
              {/* 搜索框 */}
              <div className={`rounded-xl p-4 mb-6 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索帖子..."
                    className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                      isDark 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>

              {/* 帖子列表 */}
              <div className="space-y-4">
                {sortedPosts.map(post => (
                  <div
                    key={post.id}
                    onClick={() => navigate(`/forum?post=${post.id}`)}
                    className={`rounded-xl p-5 cursor-pointer transition-all ${
                      isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:shadow-md'
                    } shadow-lg`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          {post.isPinned && (
                            <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded">置顶</span>
                          )}
                          {post.isEssence && (
                            <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded">精华</span>
                          )}
                          <span className={`text-sm ${
                            getCategory(post.categoryId).color === 'green' ? 'text-green-500' :
                            getCategory(post.categoryId).color === 'red' ? 'text-red-500' :
                            getCategory(post.categoryId).color === 'orange' ? 'text-orange-500' :
                            'text-blue-500'
                          }`}>
                            [{getCategory(post.categoryId).name}]
                          </span>
                        </div>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {post.title}
                        </h3>
                        <p className={`text-sm line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {post.content}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 text-sm">
                      <div className="flex items-center gap-4">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                          <i className="fa-solid fa-user mr-1"></i>{post.author.username}
                        </span>
                        <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                          <i className="fa-solid fa-clock mr-1"></i>{formatTime(post.createdAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                          <i className="fa-solid fa-eye mr-1"></i>{post.views}
                        </span>
                        <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                          <i className="fa-solid fa-heart mr-1"></i>{post.likes}
                        </span>
                        <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                          <i className="fa-solid fa-comment mr-1"></i>{post.replies}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {sortedPosts.length === 0 && (
                  <div className={`text-center py-12 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    <i className="fa-solid fa-inbox text-4xl mb-4"></i>
                    <p>暂无帖子</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
