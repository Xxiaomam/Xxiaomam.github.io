import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryNav } from "@/components/CategoryNav";
import { articles, Article } from "@/mock/articles";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { Link } from "react-router-dom";

export default function Home() {
  const { isDark } = useTheme();
  
  // 从localStorage获取最新的文章数据（包含置顶信息）
  const storedArticles = localStorage.getItem('mockArticles');
  const allArticles: Article[] = storedArticles ? JSON.parse(storedArticles) : articles;
  
  // 获取置顶文章
  const pinnedArticles = allArticles.filter((article) => article.isPinned);
  
  // 获取热门文章
  const hotArticles = allArticles.filter((article) => article.isHot);
  
  // 获取最新文章（按发布日期排序，置顶文章已经在前面显示了）
  const latestArticles = [...allArticles]
    .filter((article) => !article.isPinned)
    .sort((a, b) => 
      new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    );
  
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        duration: 0.5
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1">
        <Hero />
        
        <section className="py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <CategoryNav />
            
            {/* 置顶文章 */}
            {pinnedArticles.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-thumbtack text-orange-500 mr-2 text-sm"></i>置顶文章
                  </h2>
                </div>
                
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  variants={sectionVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {pinnedArticles.map((article: typeof articles[0]) => (
                    <motion.div key={article.id} variants={itemVariants}>
                      <div className="relative">
                        <ArticleCard article={article} />
                        <span className="absolute top-3 left-3 bg-orange-500/90 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full z-10">
                          <i className="fa-solid fa-thumbtack mr-1 text-[10px]"></i>置顶
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            )}
            
            {/* 热门文章 */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <i className="fa-solid fa-fire text-red-500 mr-2 text-sm"></i>热门文章
                </h2>
              </div>
              
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {hotArticles.map((article) => (
                  <motion.div key={article.id} variants={itemVariants}>
                    <ArticleCard article={article} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            {/* 最新文章 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <i className="fa-solid fa-clock-rotate-left text-blue-500 mr-2 text-sm"></i>最新文章
                </h2>
              </div>
              
              <motion.div 
                className="grid grid-cols-1 gap-4"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
               {latestArticles.slice(0, 6).map((article, index) => (
                  <motion.div key={article.id} variants={itemVariants}>
                    <ArticleCard 
                      article={article} 
                      featured={index === 0} // 第一篇文章作为特色文章
                    />
                  </motion.div>
                ))}
             </motion.div>
             
             {/* 显示更多按钮 */}
             <div className="text-center mt-8">
               <Link to="/articles">
                 <button className={`text-sm px-5 py-2.5 rounded-lg font-medium transition-all duration-300 inline-flex items-center hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10
                   ${isDark ? 'bg-gray-800 hover:bg-gray-700 hover:border-blue-500/30 text-gray-300 border border-gray-700' : 'bg-white hover:bg-gray-50 hover:border-blue-300 text-gray-700 border border-gray-200'}`}>
                   显示更多文章
                   <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                 </button>
               </Link>
             </div>
           </div>
         </div>
       </section>
     </main>
     
     <Footer />
   </div>
 );
}