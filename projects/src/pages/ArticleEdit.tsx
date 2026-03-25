import React from 'react';
import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { articles, Article } from "@/mock/articles";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";

export default function ArticleEdit() {
  const { isDark } = useTheme();
  const { user } = useContext(AuthContext);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [article, setArticle] = useState<Partial<Article>>({ 
    title: "", 
    excerpt: "", 
    content: "", 
    category: "", 
    author: "", 
    tags: [],
    isVIP: false,
    isHot: false
  });
  
  const [loading, setLoading] = useState(true);
  
  // 初始化文章数据
  useEffect(() => {
    // 检查用户是否为管理员
    if (!user?.isAdmin) {
      toast.error("只有管理员才能编辑文章");
      navigate("/admin");
      return;
    }
    
    // 加载文章数据
    if (id) {
      // 从本地存储加载文章
      const mockArticles = JSON.parse(localStorage.getItem('mockArticles') || JSON.stringify(articles));
      const foundArticle = mockArticles.find((a: Article) => a.id === id);
      
      if (foundArticle) {
        setArticle(foundArticle);
      } else {
        toast.error("文章不存在");
        navigate("/admin");
      }
    }
    
    setLoading(false);
  }, [id, user, navigate]);
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setArticle(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 处理标签输入变化
  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
    setArticle(prev => ({
      ...prev,
      tags
    }));
  };
  
  // 处理复选框变化
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setArticle(prev => ({
      ...prev,
      [name]: checked
    }));
  };
  
  // 保存文章
  const handleSave = () => {
    // 表单验证
    if (!article.title || !article.excerpt || !article.content || !article.category) {
      toast.error("请填写所有必填字段");
      return;
    }
    
    try {
      // 获取当前文章列表
      const mockArticles = JSON.parse(localStorage.getItem('mockArticles') || JSON.stringify(articles));
      
      if (id) {
        // 编辑现有文章
        const updatedArticles = mockArticles.map((a: Article) => 
          a.id === id ? { ...article, id, publishDate: a.publishDate || new Date().toISOString().split('T')[0] } : a
        );
        localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
        toast.success("文章更新成功");
      } else {
        // 创建新文章
        const newArticle: Article = {
          id: Date.now().toString(),
          title: article.title || "",
          excerpt: article.excerpt || "",
          content: article.content || "",
          category: article.category || "",
          author: article.author || "管理员",
          publishDate: new Date().toISOString().split('T')[0],
          readTime: `${Math.ceil((article.content?.length || 0) / 1000)} 分钟`,
          imageUrl: article.imageUrl || "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cyber%20security%20article%2C%20digital%20protection%2C%20technology%20news&sign=fc2ff684a841c7c930c4d65cb4d98b3d",
          tags: article.tags || [],
          views: 0,
          isHot: article.isHot || false,
          isVIP: article.isVIP || false
        };
        
        const updatedArticles = [...mockArticles, newArticle];
        localStorage.setItem('mockArticles', JSON.stringify(updatedArticles));
        toast.success("文章创建成功");
      }
      
      // 返回管理员页面
      navigate("/admin?tab=articles");
    } catch (error) {
      toast.error("保存文章失败，请稍后重试");
    }
  };
  
  // 取消编辑
  const handleCancel = () => {
    navigate("/admin?tab=articles");
  };
  
  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-600 dark:text-blue-400 mb-4"></i>
          <p className={`text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>加载中...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-sm transition-all duration-300`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleCancel}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 mr-4"
                aria-label="Back to admin"
              >
                <i className="fa-solid fa-arrow-left text-xl"></i>
              </button>
              <div className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">lee信安 - 管理员</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
              >
                <i className="fa-solid fa-check mr-2"></i>
                保存文章
              </button>
              <button 
                onClick={handleCancel}
                className={`px-4 py-2 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                } transition-colors flex items-center`}
              >
                <i className="fa-solid fa-times mr-2"></i>
                取消
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}>
            <h1 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {id ? '编辑文章' : '创建新文章'}
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                {/* 文章标题 */}
                <div>
                  <label htmlFor="title" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    标题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={article.title || ''}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      isDark 
                        ? 'bg-gray-800 border-gray-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-700'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg`}
                    placeholder="请输入文章标题"
                    required
                  />
                </div>
                
                 {/* 文章摘要 */}
                 <div>
                   <label htmlFor="excerpt" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     摘要 <span className="text-red-500">*</span>
                   </label>
                   <div className={`w-full ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700' 
                         : 'bg-white border-gray-300'
                     } rounded-lg overflow-hidden border`}>
                     <textarea
                       id="excerpt"
                       name="excerpt"
                       value={article.excerpt || ''}
                       onChange={handleInputChange}
                       className={`w-full px-4 py-3 min-h-[120px] ${
                         isDark 
                           ? 'bg-transparent text-white' 
                           : 'bg-transparent text-gray-700'
                       } focus:outline-none resize-y`}
                       placeholder="请输入文章摘要"
                       required
                     ></textarea>
                   </div>
                 </div>
                
                 {/* 文章内容 */}
                 <div>
                   <label htmlFor="content" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                     内容 <span className="text-red-500">*</span>
                   </label>
                   <div className={`w-full ${
                       isDark 
                         ? 'bg-gray-800 border-gray-700' 
                         : 'bg-white border-gray-300'
                     } rounded-lg overflow-hidden border`}>
                     <textarea
                       id="content"
                       name="content"
                       value={article.content || ''}
                       onChange={handleInputChange}
                       className={`w-full px-4 py-3 min-h-[500px] ${
                         isDark 
                           ? 'bg-transparent text-white' 
                           : 'bg-transparent text-gray-700'
                       } focus:outline-none resize-y`}
                       placeholder="请输入文章内容（支持简单的Markdown语法）"
                       required
                     ></textarea>
                   </div>
                   <p className={`mt-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                     提示：支持使用 # 标题、## 副标题、```代码块``` 等简单Markdown语法
                   </p>
                 </div>
              </div>
              
              <div className="space-y-6">
                {/* 文章分类 */}
                <div>
                  <label htmlFor="category" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    分类 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={article.category || ''}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      isDark 
                        ? 'bg-gray-800 border-gray-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-700'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                    required
                  >
                    <option value="">请选择分类</option>
                    <option value="行业动态">行业动态</option>
                    <option value="开发安全">开发安全</option>
                    <option value="企业安全">企业安全</option>
                    <option value="个人安全">个人安全</option>
                    <option value="安全工具">安全工具</option>
                    <option value="技术前沿">技术前沿</option>
                  </select>
                </div>
                
                {/* 文章作者 */}
                <div>
                  <label htmlFor="author" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    作者
                  </label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    value={article.author || '管理员'}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      isDark 
                        ? 'bg-gray-800 border-gray-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-700'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                    placeholder="请输入作者姓名"
                  />
                </div>
                
                {/* 文章标签 */}
                <div>
                  <label htmlFor="tagsInput" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    标签
                  </label>
                  <input
                    type="text"
                    id="tagsInput"
                    value={(article.tags as string[] || []).join(', ')}
                    onChange={handleTagsChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      isDark 
                        ? 'bg-gray-800 border-gray-700 text-white' 
                        : 'bg-white border-gray-300 text-gray-700'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                    placeholder="请输入标签，用逗号分隔"
                  />
                  {article.tags && article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {article.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className={`text-xs px-3 py-1 rounded-full ${
                            isDark 
                              ? 'bg-gray-800 text-gray-300' 
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* 文章图片 */}
                <div>
                  <label className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    文章图片
                  </label>
                  <div className={`border-2 border-dashed rounded-lg p-4 ${
                    isDark ? 'border-gray-700' : 'border-gray-300'
                  }`}>
                    {article.imageUrl && (
                      <div className="relative mb-4">
                        <img 
                          src={article.imageUrl} 
                          alt={article.title}
                          className="w-full h-auto rounded-lg"
                        />
                        <button 
                          onClick={() => setArticle(prev => ({ ...prev, imageUrl: undefined }))}
                          className="absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                        >
                          <i className="fa-solid fa-times"></i>
                        </button>
                      </div>
                    )}
                    <div className="text-center">
                      <i className={`fa-solid fa-cloud-arrow-up text-2xl mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}></i>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        点击上传或拖放图片（留空使用默认图片）
                      </p>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        id="imageUpload"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            // 在实际应用中，这里应该上传图片到服务器
                            // 这里我们使用一个临时的base64 URL
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              if (event.target?.result) {
                                setArticle(prev => ({ ...prev, imageUrl: event.target.result as string }));
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <label htmlFor="imageUpload" className={`mt-2 inline-block px-4 py-2 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                      } cursor-pointer transition-colors`}>
                        选择图片
                      </label>
                    </div>
                  </div>
                </div>
                
                {/* 特殊标记 */}
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <h3 className={`text-lg font-medium mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    特殊标记
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isVIP"
                        name="isVIP"
                        checked={article.isVIP || false}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="isVIP" className={`ml-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        VIP内容 <i className="fa-solid fa-crown text-yellow-500 ml-1"></i>
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isHot"
                        name="isHot"
                        checked={article.isHot || false}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="isHot" className={`ml-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        热门文章 <i className="fa-solid fa-fire text-red-500 ml-1"></i>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className={`py-4 ${isDark ? 'bg-gray-900 text-gray-300' : 'bg-gray-50 text-gray-700'}`}>
        <div className="container mx-auto px-4 text-center text-sm">
          <p>© {new Date().getFullYear()} lee信安 - 管理员后台</p>
        </div>
      </footer>
    </div>
  );
}