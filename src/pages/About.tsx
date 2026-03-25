import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";

export default function About() {
  const { isDark } = useTheme();
  
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        duration: 0.6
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
        {/* 关于我们头部 */}
        <section className={`relative overflow-hidden py-16 ${isDark ? 'bg-gradient-to-br from-gray-900 to-blue-950' : 'bg-gradient-to-br from-blue-50 to-white'}`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="bg-blue-600 text-white w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-shield-halved text-2xl"></i>
              </div>
              <h1 className={`text-3xl md:text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                关于 lee信安
              </h1>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                我们致力于提供专业、全面的网络安全知识，帮助个人和企业提升网络安全意识和防护能力。
              </p>
            </motion.div>
          </div>
          
          {/* 装饰性背景元素 */}
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
            <motion.div 
              className="absolute top-10 right-10 w-40 h-40 rounded-full bg-blue-500/10 blur-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute bottom-10 left-20 w-60 h-60 rounded-full bg-purple-500/10 blur-3xl"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </div>
        </section>
        
        {/* 关于我们内容 */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants}>
                <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <i className="fa-solid fa-lightbulb text-yellow-500 mr-2"></i>我们的使命
                </h2>
                <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  在数字化时代，网络安全威胁日益复杂，个人和企业面临着前所未有的安全挑战。
                  我们的使命是通过提供专业、易懂的网络安全知识，帮助更多人了解网络威胁、掌握防护技能，
                  共同构建更安全的网络空间。
                </p>
                <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <i className="fa-solid fa-eye text-blue-500 mr-2"></i>我们的愿景
                </h2>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  成为最受信赖的网络安全知识分享平台，让网络安全不再神秘，让每个人都能轻松掌握基本的安全技能，
                  为数字世界创造更安全的环境。
                </p>
              </motion.div>
              
              <motion.div 
                variants={itemVariants}
                className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}
              >
                <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <i className="fa-solid fa-chart-line text-green-500 mr-2"></i>我们的成就
                </h2>
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>安全文章</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">100+</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-blue-600 dark:bg-blue-400" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>用户访问</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">5k+</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-blue-600 dark:bg-blue-400" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>安全分类</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">20+</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-blue-600 dark:bg-blue-400" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>安全专家</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">10+</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-blue-600 dark:bg-blue-400" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* 团队介绍 */}
        <section className={`py-12 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <i className="fa-solid fa-users text-blue-500 mr-2"></i>我们的团队
              </h2>
              <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                我们拥有一支由网络安全专家、技术顾问和内容创作者组成的专业团队，致力于提供高质量的安全知识内容。
              </p>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div 
                variants={itemVariants}
                className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-md text-center`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Security%20expert%20male%2C%20professional%20portrait%2C%20cybersecurity%20specialist&sign=4b7003d3116d45c8c5fbe866597b31cb" 
                    alt="Lee" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Lee</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">创始人 & 首席安全专家</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  拥有10年网络安全经验，曾在知名安全公司担任高级安全顾问，专注于企业安全防护和漏洞研究。
                </p>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                variants={itemVariants}
                className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-md text-center`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Female%20security%20researcher%2C%20professional%20portrait%2C%20cybersecurity%20specialist&sign=34733ebbef8f6cb2e8745902b57a735a" 
                    alt="张安全" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>张安全</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">安全研究员</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  专注于漏洞挖掘和安全研究，曾发现多个影响广泛的安全漏洞，对Web应用安全有深入研究。
                </p>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                variants={itemVariants}
                className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-md text-center`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Male%20security%20trainer%2C%20professional%20portrait%2C%20cybersecurity%20specialist&sign=a82f78c67f0e1a5ebe3526958cd37f3f" 
                    alt="王防御" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>王防御</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">安全培训师</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  拥有丰富的安全培训经验，擅长将复杂的安全概念转化为通俗易懂的内容，帮助学员快速掌握安全技能。
                </p>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                variants={itemVariants}
                className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-md text-center`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Female%20security%20writer%2C%20professional%20portrait%2C%20cybersecurity%20content%20creator&sign=b9698bbdd5fe9d878131c37aecfb7394" 
                    alt="刘编辑" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>刘编辑</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">内容编辑</p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  负责安全内容的策划和编辑，拥有多年科技媒体从业经验，擅长将专业的安全知识转化为可读性强的文章。
                </p>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
         {/* 团队成就 */}
         <section className="py-12">
           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div 
               className="text-center mb-12"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5 }}
             >
               <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                 <i className="fa-solid fa-trophy text-yellow-500 mr-2"></i>我们的成就
               </h2>
               <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                 这些年来，我们在网络安全领域取得的一些重要成就
               </p>
             </motion.div>
             
             <motion.div 
               className="grid grid-cols-1 md:grid-cols-3 gap-6"
               variants={sectionVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
             >
               <motion.div 
                 variants={itemVariants}
                 className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}
               >
                 <div className="text-blue-600 dark:text-blue-400 text-3xl font-bold mb-3">100+</div>
                 <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>专业文章</h3>
                 <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                   我们撰写了100多篇关于各种网络安全主题的专业文章，涵盖从基础到高级的各种安全知识。
                 </p>
               </motion.div>
               
               <motion.div 
                 variants={itemVariants}
                 className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}
               >
                 <div className="text-blue-600 dark:text-blue-400 text-3xl font-bold mb-3">5K+</div>
                 <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>活跃用户</h3>
                 <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                   我们的平台拥有超过5000名活跃用户，包括网络安全专业人士、开发者和对安全感兴趣的个人。
                 </p>
               </motion.div>
               
               <motion.div 
                 variants={itemVariants}
                 className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}
               >
                 <div className="text-blue-600 dark:text-blue-400 text-3xl font-bold mb-3">10+</div>
                 <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>安全专家</h3>
                 <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                   我们的团队由10多位经验丰富的网络安全专家组成，他们在各自领域拥有深厚的专业知识。
                 </p>
               </motion.div>
             </motion.div>
           </div>
         </section>
      </main>
      
      <Footer />
    </div>
  );
}