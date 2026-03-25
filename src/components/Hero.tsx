import React from 'react';
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Hero() {
  const { isDark } = useTheme();
  
  return (
    <section className={`relative overflow-hidden py-14 md:py-20 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
              保护您的<span className="text-blue-600 dark:text-blue-400">数字安全</span>，
              <br />从这里开始
            </h1>
            <p className={`text-base md:text-lg mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              lee信安提供专业、全面的网络安全知识，帮助您了解威胁、学习防御、保护隐私。
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/articles">
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2.5 rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5 hover:scale-[1.02] flex items-center justify-center">
                  <i className="fa-solid fa-book-open mr-2 text-xs"></i>
                  浏览文章
                </button>
              </Link>
              <Link to="/about">
                <button className={`text-sm px-5 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 hover:border-blue-500/30 text-gray-300 border border-gray-700 hover:shadow-blue-500/10' 
                    : 'bg-white hover:bg-gray-50 hover:border-blue-300 text-gray-700 border border-gray-200 hover:shadow-blue-500/10'
                }`}>
                  <i className="fa-solid fa-circle-info mr-2 text-xs"></i>
                  了解更多
                </button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className={`p-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 ${isDark ? 'bg-gray-900 hover:bg-gray-800 hover:border-blue-500/30 border border-gray-800' : 'bg-white hover:bg-gray-50 hover:border-blue-300 border border-gray-100'} text-center`}>
              <div className="text-blue-600 dark:text-blue-400 text-xl font-bold mb-0.5">100+</div>
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>安全文章</div>
            </div>
            <div className={`p-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 ${isDark ? 'bg-gray-900 hover:bg-gray-800 hover:border-blue-500/30 border border-gray-800' : 'bg-white hover:bg-gray-50 hover:border-blue-300 border border-gray-100'} text-center`}>
              <div className="text-blue-600 dark:text-blue-400 text-xl font-bold mb-0.5">5k+</div>
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>用户访问</div>
            </div>
            <div className={`p-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 ${isDark ? 'bg-gray-900 hover:bg-gray-800 hover:border-blue-500/30 border border-gray-800' : 'bg-white hover:bg-gray-50 hover:border-blue-300 border border-gray-100'} text-center`}>
              <div className="text-blue-600 dark:text-blue-400 text-xl font-bold mb-0.5">20+</div>
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>安全分类</div>
            </div>
            <div className={`p-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 ${isDark ? 'bg-gray-900 hover:bg-gray-800 hover:border-blue-500/30 border border-gray-800' : 'bg-white hover:bg-gray-50 hover:border-blue-300 border border-gray-100'} text-center`}>
              <div className="text-blue-600 dark:text-blue-400 text-xl font-bold mb-0.5">10+</div>
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>安全专家</div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* 装饰性背景元素 */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 right-20 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl"
        />
        <div 
          className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
        />
      </div>
    </section>
  );
}