import React from 'react';
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";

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

interface JobCardProps {
  job: JobPosting;
  isVIPUser: boolean;
}

export const JobCard = ({ job, isVIPUser }: JobCardProps) => {
  const { isDark } = useTheme();
  // 控制是否展开详情
  const [isExpanded, setIsExpanded] = useState(false);
  
  // 检查岗位是否需要VIP
  const isVIPJob = job.isVIP || false;
  
  // 打开公众号二维码弹窗
  const openQRCodeModal = () => {
    // 创建弹窗元素
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
      <div class="bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden max-w-md w-full">
        <div class="flex justify-between items-center p-4 border-b dark:border-gray-800">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">
            <i class="fa-solid fa-qrcode mr-2 text-green-600 dark:text-green-400"></i>
            关注公众号获取最新岗位
          </h3>
          <button class="close-modal text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <i class="fa-solid fa-times text-xl"></i>
          </button>
        </div>
        <div class="p-6 flex justify-center">
          <img 
            src="https://lf-code-agent.coze.cn/obj/x-ai-cn/289812848642/attachment/qrcode_for_gh_d3fea3643ee7_258_20260323223420.jpg" 
            alt="lee信安公众号二维码" 
            class="w-64 h-64 object-contain"
          />
        </div>
        <div class="p-4 bg-gray-50 dark:bg-gray-800 text-center">
          <p class="font-medium text-gray-900 dark:text-white">lee信安</p>
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">获取更多网络安全招聘信息</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // 添加关闭事件
    modal.querySelector('.close-modal')?.addEventListener('click', () => {
      document.body.removeChild(modal);
    });
    
    // 点击空白处关闭
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  };
  
  return (
    <div 
      className={`p-6 rounded-xl shadow-md transition-all duration-300 relative overflow-hidden
        ${isDark 
          ? 'bg-gray-900 hover:bg-gray-850 border border-gray-800' 
          : 'bg-white hover:bg-gray-50 border border-gray-200'
        }`}>
      {/* 金黄色装饰元素 - 顶部线条 */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-yellow-600"></div>
      
      {/* VIP标签 */}
      {isVIPJob && (
        <div className="absolute top-4 right-4 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
          <i className="fa-solid fa-crown mr-1"></i> VIP
        </div>
      )}
      
      <div className="flex flex-col md:flex-row md:justify-between relative z-10">
        <div className="mb-4 md:mb-0">
          <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {job.title}
          </h2>
          <div className="flex items-center text-sm mb-2">
            <i className={`fa-solid fa-building ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-1`}></i>
            <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{job.company}</span>
          </div>
        </div>
       
        {/* 普通用户只能看到岗位名、地址、薪资、日期和职位描述，其他内容需要VIP权限 */}
        {(!isVIPJob || isVIPUser) && (
          <div className="flex flex-wrap gap-3">
            {/* 使用金黄色系样式 */}
            <span className={`text-sm px-3 py-1 rounded-full flex items-center justify-center h-8 min-w-[60px]
              ${isDark 
                ? 'bg-amber-900/30 text-amber-400' 
                : 'bg-amber-50 text-amber-700'
              }`}>
              {job.type}
            </span>
            <span className={`text-sm px-3 py-1 rounded-full flex items-center justify-center h-8 min-w-[60px]
              ${isDark 
                ? 'bg-amber-900/30 text-amber-400' 
                : 'bg-amber-50 text-amber-700'
              }`}>
              {job.experience}
            </span>
            <span className={`text-sm px-3 py-1 rounded-full flex items-center justify-center h-8
              ${isDark 
                ? 'bg-amber-900/30 text-amber-400' 
                : 'bg-amber-50 text-amber-700'
              }`}>
              {job.education}
            </span>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 relative z-10">
        <div className="flex items-center">
          <i className={`fa-solid fa-map-marker-alt ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
         <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{job.location}</span>
        </div>
        <div className="flex items-center">
          <i className={`fa-solid fa-yuan-sign ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
          <span className="text-blue-600 dark:text-blue-400 font-medium">{job.salary}</span>
        </div>
        <div className="flex items-center">
          <i className={`fa-solid fa-calendar-alt ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
         <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{job.postDate}</span>
        </div>
      </div>
      
      <div className="mt-6 relative z-10">
        <h3 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
          <i className={`fa-solid fa-circle-info ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
         职位描述
        </h3>
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} mb-6`}>
          {job.description}
        </p>
      
        {/* 展开/收起按钮 */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-full py-2 rounded-lg ${
            isDark 
              ? 'bg-gray-800 hover:bg-gray-750 text-gray-300' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          } transition-colors flex items-center justify-center mb-4`}
        >
          <i className={`fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'} mr-2`}></i>
          {isExpanded ? '收起详情' : '查看更多详情'}
        </button>
      
        {/* 展开的详情内容 */}
        {isExpanded && ((!isVIPJob || isVIPUser) ? (
          <div>
            <h3 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className={`fa-solid fa-list-check ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
             任职要求
            </h3>
            <ul className={`list-disc pl-5 mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} space-y-1`}>
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
            
            {/* 联系方式区域 - 合并到一个框里 */}
           <div className={`p-5 rounded-lg border mb-4
             ${isDark 
               ? 'bg-gray-800 border-amber-900/30' 
               : 'bg-amber-50 border-amber-100'
             }`}>
             <h3 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
               <i className={`fa-solid fa-envelope ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-2`}></i>
               联系方式
             </h3>
             
             {/* 简历投递邮箱 - 不可点击 */}
             <div className="flex items-center mb-4">
               <i className={`fa-solid fa-envelope ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-3 text-xl`}></i>
               <div>
                 <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>简历投递邮箱</p>
                 <p className={`font-medium ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>{job.email}</p>
               </div>
             </div>
             
               {/* 岗位详情链接 */}
               <div className="flex items-center mb-4">
                 <i className={`fa-solid fa-link ${isDark ? 'text-amber-400' : 'text-amber-600'} mr-3 text-xl`}></i>
                 <div>
                   <p className="text-sm font-medium">
                     岗位详情：
                     <a 
                       href="http://boss.com/dadsd/dad" 
                       className={`ml-1 ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'} underline`}
                       target="_blank"
                       rel="noopener noreferrer"
                     >
                       http://boss.com/dadsd/dad
                     </a>
                   </p>
                 </div>
               </div>
             
             {/* 关注公众号按钮 - 可点击 */}
             <button 
               onClick={openQRCodeModal}
               className={`flex items-center px-3 py-2 rounded-lg
                 ${isDark 
                   ? 'bg-amber-900/50 text-amber-400 hover:bg-amber-800/50' 
                   : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                 } shadow-md border ${isDark ? 'border-amber-800/50' : 'border-amber-200'} transition-all duration-300 hover:scale-105`}
             >
               <i className="fa-solid fa-qrcode mr-2"></i>
               关注公众号获取更多职位
             </button>
           </div>
         </div>
        ) : (
          <div className={`mt-6 p-6 rounded-lg border ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-blue-50 border-blue-100'} text-center`}>
            <div className="text-xl mb-4">
              <i className="fa-solid fa-crown text-yellow-500"></i>
            </div>
            <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              这是VIP专属内容
            </h3>
            <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              开通VIP即可查看完整岗位信息和投递方式
            </p>
            <Link to="/profile">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                开通VIP
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};