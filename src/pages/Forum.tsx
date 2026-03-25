import React from 'react';
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";
import { useParams, useNavigate } from "react-router-dom";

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

// 评论
interface Comment {
  id: string;
  postId: string;
  content: string;
  author: { id: string; username: string; avatar?: string };
  createdAt: string;
  likes: number;
}

const categories: ForumCategory[] = [
  { id: 'newbie', name: '新手问答', icon: 'fa-seedling', description: '安全入门问题，大佬们来帮忙', color: 'green' },
  { id: 'pentest', name: '渗透测试', icon: 'fa-user-secret', description: '渗透测试技术交流', color: 'red' },
  { id: 'vuln', name: '漏洞研究', icon: 'fa-bug', description: '漏洞挖掘与分析讨论', color: 'orange' },
  { id: 'ctf', name: 'CTF竞赛', icon: 'fa-flag', description: 'CTF赛事、题解、战队招募', color: 'blue' }
];

export default function Forum() {
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useContext(AuthContext);
  const { category: categoryParam } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', categoryId: 'newbie' });
  const [newComment, setNewComment] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // 加载数据
  useEffect(() => {
    const savedPosts = localStorage.getItem('forum_posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // 初始化一些示例帖子
      const initialPosts: Post[] = [
        {
          id: '1',
          categoryId: 'newbie',
          title: '如何入门网络安全？求大佬指点',
          content: '我是一名计算机专业的学生，最近对网络安全很感兴趣，想请教各位大佬应该如何入门？需要学习哪些基础知识？有什么推荐的书籍和资源吗？',
          author: { id: 'user1', username: '安全小白' },
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          views: 156,
          likes: 23,
          replies: 12,
          isPinned: true
        },
        {
          id: '2',
          categoryId: 'ctf',
          title: '2024年CTF赛事日历整理',
          content: '整理了2024年国内外主要CTF赛事的时间安排，方便大家规划参赛计划。包括DEF CON、HITCON、 XCTF等主流赛事。',
          author: { id: 'user2', username: 'CTF选手' },
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          views: 89,
          likes: 45,
          replies: 8,
          isPinned: true,
          isEssence: true
        },
        {
          id: '3',
          categoryId: 'pentest',
          title: '内网渗透实战技巧分享',
          content: '分享一下最近在内网渗透项目中积累的一些技巧，包括横向移动、权限提升、域渗透等内容，希望对大家有帮助。',
          author: { id: 'user3', username: '渗透测试工程师' },
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          views: 234,
          likes: 67,
          replies: 15,
          isEssence: true
        },
        {
          id: '4',
          categoryId: 'vuln',
          title: 'CVE-2024-XXXX 漏洞分析',
          content: '详细分析了最近披露的CVE-2024-XXXX漏洞，包括漏洞原理、利用条件和修复建议。',
          author: { id: 'user4', username: '漏洞研究员' },
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          views: 178,
          likes: 34,
          replies: 6
        }
      ];
      setPosts(initialPosts);
      localStorage.setItem('forum_posts', JSON.stringify(initialPosts));
    }
  }, []);

  // 保存数据
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('forum_posts', JSON.stringify(posts));
    }
  }, [posts]);

  // 监听路由参数变化
  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    } else {
      setActiveCategory('all');
    }
  }, [categoryParam]);

  // 加载评论
  useEffect(() => {
    if (selectedPost) {
      const savedComments = localStorage.getItem(`forum_comments_${selectedPost.id}`);
      if (savedComments) {
        setComments(JSON.parse(savedComments));
      } else {
        setComments([]);
      }
    }
  }, [selectedPost]);

  // 过滤帖子
  const filteredPosts = posts.filter(post => {
    const matchCategory = activeCategory === 'all' || post.categoryId === activeCategory;
    const matchSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // 排序帖子（置顶优先，然后按时间）
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // 创建帖子
  const handleCreatePost = () => {
    if (!isAuthenticated) {
      toast.warning("请先登录后发帖");
      return;
    }

    if (!newPost.title.trim() || !newPost.content.trim()) {
      toast.warning("请填写完整的帖子标题和内容");
      return;
    }

    const post: Post = {
      id: Date.now().toString(),
      categoryId: newPost.categoryId,
      title: newPost.title,
      content: newPost.content,
      author: { id: user!.id, username: user!.username },
      createdAt: new Date().toISOString(),
      views: 0,
      likes: 0,
      replies: 0
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', categoryId: 'newbie' });
    setIsCreatePostOpen(false);
    toast.success("发帖成功");
  };

  // 发表评论
  const handleAddComment = () => {
    if (!isAuthenticated) {
      toast.warning("请先登录后评论");
      return;
    }

    if (!newComment.trim()) {
      toast.warning("请输入评论内容");
      return;
    }

    const comment: Comment = {
      id: Date.now().toString(),
      postId: selectedPost!.id,
      content: newComment,
      author: { id: user!.id, username: user!.username },
      createdAt: new Date().toISOString(),
      likes: 0
    };

    const updatedComments = [...comments, comment];
    setComments(updatedComments);
    localStorage.setItem(`forum_comments_${selectedPost!.id}`, JSON.stringify(updatedComments));

    // 更新帖子回复数
    setPosts(posts.map(p => 
      p.id === selectedPost!.id ? { ...p, replies: p.replies + 1 } : p
    ));

    setNewComment('');
    toast.success("评论成功");
  };

  // 点赞帖子
  const handleLikePost = (postId: string) => {
    if (!isAuthenticated) {
      toast.warning("请先登录后点赞");
      return;
    }

    const likedPosts = JSON.parse(localStorage.getItem('liked_posts') || '[]');
    if (likedPosts.includes(postId)) {
      toast.info("您已经点赞过了");
      return;
    }

    setPosts(posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    ));

    likedPosts.push(postId);
    localStorage.setItem('liked_posts', JSON.stringify(likedPosts));
    toast.success("点赞成功");
  };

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
              <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                💬 安全论坛
              </h1>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                交流技术，分享经验，共同成长
              </p>
            </div>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  toast.warning("请先登录后发帖");
                  return;
                }
                setIsCreatePostOpen(true);
              }}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              <i className="fa-solid fa-pen mr-2"></i>发布帖子
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* 左侧分类 */}
            <div className="lg:w-64 flex-shrink-0">
              <div className={`rounded-xl p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg sticky top-20`}>
                <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>板块分类</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setActiveCategory('all');
                      navigate('/forum');
                    }}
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
                      onClick={() => {
                        setActiveCategory(cat.id);
                        navigate(`/forum/${cat.id}`);
                      }}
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
              {selectedPost ? (
                // 帖子详情
                <div className={`rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => setSelectedPost(null)}
                      className={`mb-4 text-sm ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      <i className="fa-solid fa-arrow-left mr-2"></i>返回列表
                    </button>
                    <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {selectedPost.title}
                    </h2>
                    <div className="flex items-center gap-4 text-sm">
                      <span className={`${getCategory(selectedPost.categoryId).color === 'green' ? 'text-green-500' : getCategory(selectedPost.categoryId).color === 'red' ? 'text-red-500' : getCategory(selectedPost.categoryId).color === 'orange' ? 'text-orange-500' : 'text-blue-500'}`}>
                        <i className={`fa-solid ${getCategory(selectedPost.categoryId).icon} mr-1`}></i>
                        {getCategory(selectedPost.categoryId).name}
                      </span>
                      <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                        <i className="fa-solid fa-user mr-1"></i>{selectedPost.author.username}
                      </span>
                      <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                        <i className="fa-solid fa-clock mr-1"></i>{formatTime(selectedPost.createdAt)}
                      </span>
                      <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                        <i className="fa-solid fa-eye mr-1"></i>{selectedPost.views}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`p-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} whitespace-pre-wrap`}>
                    {selectedPost.content}
                  </div>

                  <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-4">
                    <button
                      onClick={() => handleLikePost(selectedPost.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      <i className="fa-solid fa-heart"></i>
                      <span>{selectedPost.likes}</span>
                    </button>
                  </div>

                  {/* 评论区 */}
                  <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                    <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      评论 ({comments.length})
                    </h3>
                    
                    {/* 发表评论 */}
                    <div className="mb-6">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="写下你的评论..."
                        rows={3}
                        className={`w-full px-4 py-2 rounded-lg border ${
                          isDark 
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      />
                      <button
                        onClick={handleAddComment}
                        className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                      >
                        发表评论
                      </button>
                    </div>

                    {/* 评论列表 */}
                    <div className="space-y-4">
                      {comments.map(comment => (
                        <div
                          key={comment.id}
                          className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {comment.author.username}
                            </span>
                            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                              {formatTime(comment.createdAt)}
                            </span>
                          </div>
                          <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>{comment.content}</p>
                        </div>
                      ))}
                      {comments.length === 0 && (
                        <p className={`text-center py-8 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                          暂无评论，快来抢沙发吧~
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                // 帖子列表
                <div className="space-y-4">
                  {sortedPosts.slice(0, 5).map(post => (
                    <div
                      key={post.id}
                      onClick={() => {
                        setSelectedPost(post);
                        setPosts(posts.map(p => 
                          p.id === post.id ? { ...p, views: p.views + 1 } : p
                        ));
                      }}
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
                  
                  {/* 查看更多按钮 */}
                  {sortedPosts.length > 5 && (
                    <div className="text-center pt-4">
                      <button
                        onClick={() => navigate('/forum/list')}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                          isDark 
                            ? 'bg-gray-800 hover:bg-gray-700 text-blue-400' 
                            : 'bg-white hover:bg-gray-50 text-blue-600 shadow-sm border border-gray-200'
                        }`}
                      >
                        <i className="fa-solid fa-arrow-right mr-2"></i>
                        查看更多帖子 ({sortedPosts.length - 5}篇)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </main>

      {/* 发帖弹窗 */}
      {isCreatePostOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-2xl rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} p-6`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                发布新帖
              </h2>
              <button
                onClick={() => setIsCreatePostOpen(false)}
                className={isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  选择板块
                </label>
                <select
                  value={newPost.categoryId}
                  onChange={(e) => setNewPost({ ...newPost, categoryId: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-gray-50 border-gray-300 text-gray-900'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  帖子标题
                </label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="请输入帖子标题"
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  帖子内容
                </label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="请输入帖子内容"
                  rows={8}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setIsCreatePostOpen(false)}
                  className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  取消
                </button>
                <button
                  onClick={handleCreatePost}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  发布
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
