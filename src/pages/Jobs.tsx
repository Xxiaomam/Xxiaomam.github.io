import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JobCard } from "@/components/JobCard";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";

// 定义招聘岗位接口
interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  requirements: string[];
  description: string;
  postDate: string;
  type: string;
  experience: string;
  education: string;
  isVIP?: boolean;
  email: string;
}

// 模拟招聘数据
const jobPostings: JobPosting[] = [];

export default function Jobs() {
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredJobs, setFilteredJobs] = useState<JobPosting[]>(jobPostings);
  const [jobsWithVIPStatus, setJobsWithVIPStatus] = useState<JobPosting[]>([]);
  
  // 从本地存储加载带有VIP状态的岗位数据
  useEffect(() => {
    const mockJobs = JSON.parse(localStorage.getItem('mockJobs') || '[]');
    // 如果本地存储中没有数据，使用默认数据
    if (mockJobs.length === 0) {
      const defaultJobs = [
        {
          id: "1",
          title: "高级网络安全工程师",
          company: "安全科技有限公司",
          location: "北京 · 朝阳区",
          salary: "25K-40K·14薪",
          type: "全职",
          experience: "3-5年",
          education: "本科及以上",
          email: "hr@securitytech.com",
          requirements: [
            "计算机相关专业本科及以上学历，3年以上网络安全相关工作经验",
            "熟悉常见的网络安全技术，如渗透测试、漏洞挖掘、安全加固等",
            "具备较强的安全分析和解决问题的能力",
            "良好的沟通能力和团队协作精神"
          ],
          description: "负责公司网络安全体系的建设和维护，进行安全漏洞扫描和渗透测试，提供安全解决方案和技术支持。",
          postDate: "2026-03-23",
          isVIP: false
        },
        {
          id: "2",
          title: "安全研究员",
          company: "网络安全研究院",
          location: "上海 · 浦东新区",
          salary: "20K-35K·15薪",
          type: "全职",
          experience: "1-3年",
          education: "硕士及以上",
          email: "recruit@cybersecurityinstitute.com",
          requirements: [
            "计算机、网络安全相关专业硕士及以上学历",
            "熟悉常见的网络攻击技术和防御方法",
            "具备安全研究能力，有漏洞挖掘经验者优先",
            "良好的英文阅读能力和文档撰写能力"
          ],
          description: "开展网络安全前沿技术研究，挖掘安全漏洞并提供修复方案，参与安全标准制定和安全产品设计。",
          postDate: "2026-03-21",
          isVIP: true
        }
      ];
      setJobsWithVIPStatus(defaultJobs);
      setFilteredJobs(defaultJobs);
      localStorage.setItem('mockJobs', JSON.stringify(defaultJobs));
    } else {
      setJobsWithVIPStatus(mockJobs);
      setFilteredJobs(mockJobs); // 确保页面初始化时显示所有岗位
    }
  }, []);
  
  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setFilteredJobs(jobsWithVIPStatus);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const filtered = jobsWithVIPStatus.filter(job => 
      job.title.toLowerCase().includes(query) || 
      job.company.toLowerCase().includes(query) || 
      job.description.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query) ||
      job.type.toLowerCase().includes(query) ||
      job.experience.toLowerCase().includes(query) ||
      job.education.toLowerCase().includes(query) ||
      job.requirements.some(req => req.toLowerCase().includes(query))
    );
    
    setFilteredJobs(filtered);
  };
  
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
  
  // 检查用户是否有VIP权限
  const isVIPUser = user?.isVIP || false;
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* 页面标题 */}
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center justify-center`}>
               <i className="fa-solid fa-briefcase text-blue-600 dark:text-blue-400 mr-2"></i>
               安全行业招聘
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              发现最新的网络安全职位，开启您的安全职业生涯
            </p>
          </motion.div>
          
          {/* 搜索框 */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索职位、公司、地点或技能..."
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                    : 'bg-white border-gray-300 text-gray-700 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                <i className="fa-solid fa-search"></i>
              </div>
              <button 
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg transition-colors"
              >
                搜索
              </button>
            </form>
            {searchQuery && (
              <p className={`text-center mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                找到 {filteredJobs.length} 个符合条件的职位
              </p>
            )}
          </motion.div>
          
           {/* 招聘列表 */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
            >
            {filteredJobs.map((job) => (
              <motion.div 
                key={job.id} 
                variants={itemVariants}
              >
                <JobCard job={job} isVIPUser={isVIPUser} />
              </motion.div>
            ))}
            
            {filteredJobs.length === 0 && (
              <motion.div 
                className="py-16 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <i className="fa-solid fa-search text-4xl mb-4 text-gray-400 dark:text-gray-600"></i>
                <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>没有找到相关职位</p>
                <button 
                  onClick={() => setSearchQuery("")}
                  className={`mt-4 px-4 py-2 rounded-lg ${
                    isDark 
                      ? 'bg-gray-800 hover:bg-gray-700 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  } transition-colors`}
                >
                  查看全部职位
                </button>
              </motion.div>
            )}
          </motion.div>
          
          {/* 职位统计 */}
          <motion.div 
             className={`mt-12 p-6 rounded-xl border
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.5, delay: 0.6 }}
           >
             <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className="fa-solid fa-chart-bar text-amber-600 dark:text-amber-400 mr-2"></i>职位市场统计
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} text-center`}>
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                   {jobPostings.length}
                 </div>
                 <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                   活跃职位
                 </div>
               </div>
               <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} text-center`}>
                   <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                   5
                 </div>
                 <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                   招聘企业
                 </div>
               </div>
               <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} text-center`}>
                   <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                   5
                 </div>
                 <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                   城市覆盖
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}