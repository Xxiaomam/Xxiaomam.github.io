import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { categories } from "@/mock/articles";
import { Link } from "react-router-dom";

export default function Categories() {
  const { isDark } = useTheme();
  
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
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* 页面标题 */}
          <div className="mb-12 text-center">
            <motion.h1 
              className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              网络安全文章分类
            </motion.h1>
            <motion.p 
              className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              探索我们的安全知识分类，找到您感兴趣的内容
            </motion.p>
          </div>
          
          {/* 分类列表 */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
          >
            {categories.map((category) => (
              <motion.div 
                key={category.id} 
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link 
                  to={category.id === "all" ? "/articles" : `/category/${category.id}`}
                  className={`block p-6 rounded-xl h-full ${
                    isDark 
                      ? 'bg-gray-800 hover:bg-gray-750' 
                      : 'bg-white hover:bg-gray-50'
                  } shadow-md transition-all duration-300 hover:shadow-lg text-center`}
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl ${
                    isDark 
                      ? 'bg-blue-900/30 text-blue-400' 
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    <i className={`fa-solid ${category.icon}`}></i>
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {category.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          {/* 分类说明 */}
          <motion.div 
            className={`mt-16 p-6 rounded-xl ${
              isDark ? 'bg-gray-900' : 'bg-blue-50'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              <i className="fa-solid fa-circle-info mr-2 text-blue-500"></i>关于我们的分类
            </h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              我们根据网络安全领域的不同方向和应用场景，将文章分为多个分类，以便您快速找到相关内容。
              每个分类包含该领域的最新研究、实用指南、工具评测等内容。如果您是初学者，
              建议从"个人安全"开始，了解基本的网络安全知识和防护措施。
            </p>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}