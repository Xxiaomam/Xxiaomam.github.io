import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { articles } from "@/mock/articles";
import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";

export default function ArticleDetail() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useContext(AuthContext);
  
  // 查找文章
  const article = articles.find(article => article.id === id);
  
  // 如果文章不存在，显示404
  if (!article) {
    return (
      <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-4">404</div>
            <h1 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              文章不存在
            </h1>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              您访问的文章不存在或已被删除
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.6
      }
    }
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
        <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 max-w-3xl mx-auto">
              {/* 文章主体 */}
              <motion.div 
                className="w-full"
                initial="hidden"
                animate="visible"
                variants={sectionVariants}
              >
                {/* 文章头部信息 */}
                <div className="mb-8">
                  <div className={`inline-block mb-4 text-xs font-medium px-2 py-1 rounded-full ${
                    isDark 
                      ? 'bg-blue-900/30 text-blue-400' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {article.category}
                  </div>
                  
                  <h1 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {article.title}
                  </h1>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full mr-2 ${
                        isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                      } flex items-center justify-center`}>
                        <i className={`fa-solid text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                          {article.author.charAt(0).toUpperCase()}
                        </i>
                      </div>
                      <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {article.author}
                      </span>
                    </div>
                    <div className="flex items-center text-sm space-x-4">
                      <span className={`flex items-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        <i className="fa-solid fa-calendar-alt mr-1"></i>
                        {article.publishDate}
                      </span>
                      <span className={`flex items-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        <i className="fa-solid fa-clock mr-1"></i>
                        {article.readTime}
                      </span>
                      <span className={`flex items-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        <i className="fa-solid fa-eye mr-1"></i>
                        {article.views}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* 文章图片 */}
                <div className="mb-8 rounded-xl overflow-hidden shadow-md">
                  <img 
                    src={article.imageUrl} 
                    alt={article.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                {/* 文章内容 */}
                <div className={`prose max-w-none mb-8 ${isDark ? 'prose-invert' : ''}`}>
                  {article.isVIP && (!isAuthenticated || !user?.isVIP) ? (
                    <div>
                      {renderMarkdown(getPreviewContent(article.content))}
                      <div className={`mt-6 p-6 rounded-lg border ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-blue-50 border-blue-100'} text-center`}>
                        <div className="text-xl mb-4">
                          <i className="fa-solid fa-crown text-yellow-500"></i>
                        </div>
                        <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          这是VIP专属内容
                        </h3>
                        <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          开通VIP即可阅读完整文章内容
                        </p>
                        <div className="space-y-2 mb-4">
                          <div className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm flex justify-between items-center`}>
                            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>月度会员</span>
                            <span className="text-blue-600 dark:text-blue-400 font-bold">¥19</span>
                          </div>
                          <div className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm flex justify-between items-center`}>
                            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>季度会员</span>
                            <span className="text-blue-600 dark:text-blue-400 font-bold">¥49</span>
                          </div>
                          <div className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm flex justify-between items-center`}>
                            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>年度会员</span>
                            <span className="text-blue-600 dark:text-blue-400 font-bold">¥99</span>
                          </div>
                        </div>
                        <Link to="/profile">
                          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                            <i className="fa-solid fa-crown mr-2"></i>开通VIP
                          </button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    renderMarkdown(article.content)
                  )}
                </div>
                
                {/* 点赞/收藏/分享按钮 */}
                <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        if (!isAuthenticated) {
                          toast.info('请先登录或注册以使用此功能', {
                            action: {
                              label: '去登录',
                              onClick: () => {
                                window.location.href = '/login';
                              }
                            },
                            duration: 5000
                          });
                          return;
                        }
                        // 模拟点赞功能
                        const userId = user?.id || 'test';
                        const savedLikes = localStorage.getItem(`likes_${userId}`);
                        const likes = savedLikes ? JSON.parse(savedLikes) : [];
                        
                        const isAlreadyLiked = likes.includes(article.id);
                        
                        if (isAlreadyLiked) {
                          // 取消点赞
                          const updatedLikes = likes.filter((id: string) => id !== article.id);
                          localStorage.setItem(`likes_${userId}`, JSON.stringify(updatedLikes));
                          toast.success('已取消点赞');
                        } else {
                          // 添加点赞
                          likes.push(article.id);
                          localStorage.setItem(`likes_${userId}`, JSON.stringify(likes));
                          toast.success('已点赞');
                        }
                      }}
                      className={`px-4 py-2 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-750 text-white' 
                          : 'bg-red-100 hover:bg-red-200 text-red-800'
                      } shadow-sm transition-all duration-300 flex items-center`}
                    >
                      <i className="fa-solid fa-thumbs-up mr-2"></i>
                      点赞
                    </button>
                    
                    <button 
                      onClick={() => {
                        if (!isAuthenticated) {
                          toast.info('请先登录或注册以使用此功能', {
                            action: {
                              label: '去登录',
                              onClick: () => {
                                window.location.href = '/login';
                              }
                            },
                            duration: 5000
                          });
                          return;
                        }
                        // 保存收藏信息到本地存储
                        const now = new Date();
                        const formattedDate = now.toLocaleDateString('zh-CN', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit'
                        });
                        
                        const favoriteData = {
                          articleId: article.id,
                          addedAt: formattedDate
                        };
                        
                        // 获取现有收藏
                        const userId = user?.id || 'test';
                        const savedFavorites = localStorage.getItem(`favorites_${userId}`);
                        const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
                        
                        // 检查是否已经收藏
                        const isAlreadyFavorited = favorites.some((fav: any) => fav.articleId === article.id);
                        
                        if (isAlreadyFavorited) {
                          toast.info('文章已在收藏列表中');
                          return;
                        }
                        
                        // 添加新收藏
                        favorites.push(favoriteData);
                        localStorage.setItem(`favorites_${userId}`, JSON.stringify(favorites));
                        
                        // 更新阅读计数
                        const savedReadCount = localStorage.getItem(`readCount_${userId}`);
                        const readCount = savedReadCount ? parseInt(savedReadCount) + 1 : 1;
                        localStorage.setItem(`readCount_${userId}`, readCount.toString());
                        
                        toast.success('文章已收藏');
                      }}
                      className={`px-4 py-2 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-750 text-white' 
                          : 'bg-blue-100 hover:bg-blue-200 text-blue-800'
                      } shadow-sm transition-all duration-300 flex items-center`}
                    >
                      <i className="fa-solid fa-bookmark mr-2"></i>
                      收藏
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>分享：</span>
                    <div className="flex space-x-2">
                      <button className={`p-2 rounded-full ${
                        isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
                      } shadow-md transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400`}
                      onClick={() => window.open(`https://service.weibo.com/share/share.php?url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(article.title)}`)}>
                        <i className="fa-brands fa-weibo"></i>
                      </button>
                      <button className={`p-2 rounded-full ${
                        isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
                      } shadow-md transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400`}
                      onClick={() => {
                        // 创建一个临时文本区域来复制链接
                        const textArea = document.createElement('textarea');
                        textArea.value = window.location.href;
                        document.body.appendChild(textArea);
                        textArea.select();
                        document.execCommand('copy');
                        document.body.removeChild(textArea);
                        toast.success('链接已复制到剪贴板，请在微信中粘贴分享');
                      }}>
                        <i className="fa-brands fa-weixin"></i>
                      </button>
                      <button className={`p-2 rounded-full ${
                        isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
                      } shadow-md transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400`}
                      onClick={() => window.open(`https://www.zhihu.com/share?url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(article.title)}`)}>
                        <i className="fa-brands fa-zhihu"></i>
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* 文章标签 */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {article.tags.map((tag, index) => (
                    <Link 
                      key={index}
                      to={`/tag/${encodeURIComponent(tag)}`}
                      className={`text-xs px-3 py-1 rounded-full ${
                        isDark 
                          ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      } transition-colors duration-200`}
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
                
                {/* 作者信息 */}
                <div className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full mr-4 overflow-hidden">
                      <img 
                        src={`https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Security%20expert%20${article.author === 'Lee' ? 'male' : 'female'}%2C%20professional%20portrait&sign=7a4d3e8b9c2f1e5d789f4a2c3b1d0e9f`} 
                        alt={article.author} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {article.author}
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        网络安全专家
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* 广告区域 - 只有非VIP用户可见 */}
                {!user?.isVIP && (
                  <div className={`mb-8 p-6 rounded-lg ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-gray-50 border border-gray-200'}`}>
                    <div className="flex flex-col md:flex-row items-center">
                      <div className="w-full md:w-1/3 mb-4 md:mb-0 md:mr-6">
                        <img 
                          src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cybersecurity%20training%20course%2C%20security%20certification%20ad%2C%20professional%20education&sign=8e3698a909358694330d15b2838f0057" 
                          alt="安全培训课程" 
                          className="w-full h-auto rounded-lg"
                        />
                      </div>
                      <div className="w-full md:w-2/3">
                        <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">广告</div>
                        <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          考取网络安全认证，提升职业竞争力
                        </h3>
                        <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          2026年最受欢迎的网络安全认证培训，帮助您快速掌握实用技能，获得行业认可，开启高薪职业生涯。
                        </p>
                        <a 
                          href="#" 
                          className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          了解详情
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </main>
      
      <Footer />
    </div>
  );
}

// 简单的Markdown渲染函数（实际项目中应使用专门的Markdown渲染库）
function renderMarkdown(content: string) {
  // 将标题转换为h2标签
  content = content.replace(/#\s+(.*?)\n/g, '<h2 className="text-2xl font-bold mb-4 mt-8">$1</h2>');
  
  // 将二级标题转换为h3标签
  content = content.replace(/##\s+(.*?)\n/g, '<h3 className="text-xl font-bold mb-3 mt-6">$1</h3>');
  
  // 将段落转换为p标签
  content = content.replace(/^(?!<h[23]>)(.*?)\n\n/g, '<p className="mb-4">$1</p>');
  
  // 将代码块转换为代码标签
  content = content.replace(/```([\s\S]*?)```/g, '<pre className="bg-gray-800 text-gray-100 p-4 rounded-lg mb-4 overflow-x-auto"><code>$1</code></pre>');
  
  // 标记漏洞/渗透内容
  content = content.replace(/(漏洞|渗透|攻击|exploit|exploiting|hacking|hacked|hack)/gi, '<span class="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 px-1 rounded">($1)</span>');
  
  // 添加免责声明
  content += '<div class="mt-8 p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 dark:border-amber-600 rounded-r-md"><p class="text-sm text-amber-800 dark:text-amber-400"><i class="fa-solid fa-exclamation-triangle mr-2"></i><strong>免责声明：</strong>本文中提到的所有漏洞和渗透技术仅用于学习和研究目的。请在获得明确授权的系统上进行测试，禁止用于任何非法活动。</p></div>';
  
   return <div dangerouslySetInnerHTML={{ __html: content }} />;
}

// 获取文章预览内容（前20%）
function getPreviewContent(content: string): string {
  // 简单计算前20%的内容
  const previewLength = Math.floor(content.length * 0.2);
  let previewContent = content.substring(0, previewLength);
  
  // 确保在段落结束处截断
  const lastNewLineIndex = previewContent.lastIndexOf('\n');
  if (lastNewLineIndex > 0) {
    previewContent = previewContent.substring(0, lastNewLineIndex);
  }
  
  return previewContent;
}