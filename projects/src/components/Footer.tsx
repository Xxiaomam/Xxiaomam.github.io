import React from 'react';
import { useTheme } from "@/hooks/useTheme";
import { Link, useLocation } from "react-router-dom";

export function Footer() {
  const { isDark } = useTheme();
  const location = useLocation();
  
  return (
    <footer className={`py-10 border-t ${isDark ? 'bg-gray-950 border-gray-800/50' : 'bg-gray-50 border-gray-100'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* 关于我们 */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2.5 mb-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center shadow-sm">
                <i className="fa-solid fa-shield-halved text-sm"></i>
              </div>
              <span className="text-base font-semibold text-gray-900 dark:text-white">lee信安</span>
            </div>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              致力于提供高质量的网络安全知识分享，帮助个人和企业提升网络安全意识和防护能力。
            </p>
            <div className="flex space-x-3">
              <a href="#" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}>
                <i className="fa-brands fa-weibo text-sm"></i>
              </a>
              <a href="#" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}>
                <i className="fa-brands fa-weixin text-sm"></i>
              </a>
              <a href="#" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}>
                <i className="fa-brands fa-github text-sm"></i>
              </a>
            </div>
          </div>
          
          {/* 快速链接 */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>快速链接</h3>
            <ul className="space-y-2">
              <li><Link to="/" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>首页</Link></li>
              <li><Link to="/articles" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>文章列表</Link></li>
              <li><Link to="/categories" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>文章分类</Link></li>
              <li><Link to="/about" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>关于我们</Link></li>
            </ul>
          </div>
          
          {/* 热门分类 */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>热门分类</h3>
            <ul className="space-y-2">
              <li><Link to="/categories/industry" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>行业动态</Link></li>
              <li><Link to="/categories/development" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>开发安全</Link></li>
              <li><Link to="/categories/enterprise" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>企业安全</Link></li>
              <li><Link to="/categories/personal" className={`text-sm ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>个人安全</Link></li>
            </ul>
          </div>
          
           {/* 订阅更新 */}
           <div>
             <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>订阅更新</h3>
             <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>订阅我们的安全通讯，获取最新资讯。</p>
             <form className="space-y-2" onSubmit={(e) => {
               e.preventDefault();
               const emailInput = e.target as HTMLFormElement;
               const email = emailInput.querySelector('input[type="email"]') as HTMLInputElement;
               
               if (email && email.value) {
                 const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
                 if (!subscribers.includes(email.value)) {
                   subscribers.push(email.value);
                   localStorage.setItem('subscribers', JSON.stringify(subscribers));
                   alert('订阅成功！感谢您的关注。');
                   email.value = '';
                 } else {
                   alert('您已经订阅过了。');
                 }
               }
             }}>
               <div className="flex">
                 <input
                   type="email"
                   placeholder="您的邮箱"
                   className={`flex-1 px-3 py-2 rounded-l-lg text-sm ${
                     isDark 
                       ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                       : 'bg-white border-gray-200 text-gray-700 placeholder-gray-400'
                   } border focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
                   required
                 />
                 <button
                   type="submit"
                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg text-sm font-medium transition-colors"
                 >
                   订阅
                 </button>
               </div>
             </form>
           </div>
        </div>
        
        <div className={`pt-6 flex flex-col md:flex-row justify-between items-center ${isDark ? 'border-t border-gray-800/50' : 'border-t border-gray-100'}`}>
          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            © 2026 lee信安. 保留所有权利.
          </p>
          <div className="flex space-x-5 mt-3 md:mt-0">
            <Link to="/privacy" className={`text-xs ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
              隐私政策
            </Link>
            <Link to="/terms" className={`text-xs ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
              服务条款
            </Link>
            <Link to="/sitemap" className={`text-xs ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
              网站地图
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}