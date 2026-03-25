import React from 'react';
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useState } from "react";

// 模拟照片数据
const photoData = [
  {
    id: "1",
    title: "网络安全会议现场",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cyber%20security%20conference%20scene%2C%20attendees%2C%20speakers%2C%20digital%20security%20event&sign=8aba6b04479d28c703bfc0917c1ddc34",
    date: "2026-03-20"
  },
  {
    id: "2",
    title: "安全实验室环境",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Security%20lab%20environment%2C%20computers%2C%20servers%2C%20cybersecurity%20tools&sign=ddf51231868a426117d9735719f37317",
    date: "2026-03-18"
  },
  {
    id: "3",
    title: "网络攻防演练",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cybersecurity%20attack%20and%20defense%20drill%2C%20security%20experts%20working%20on%20computers&sign=38f72f4e62c456cbc538714ea5988cf2",
    date: "2026-03-15"
  }
];

export function LatestPhotos() {
  const { isDark } = useTheme();
  const [isPhotosOpen, setIsPhotosOpen] = useState(false);
  
  const togglePhotos = () => {
    setIsPhotosOpen(!isPhotosOpen);
  };
  
  return (
    <div className="relative">
      <button 
        onClick={togglePhotos}
        className={`font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
      >
        最新照片
        <i className={`fa-solid ml-1 transition-transform duration-300 ${isPhotosOpen ? 'fa-chevron-down' : 'fa-chevron-right'}`}></i>
      </button>
      
      {isPhotosOpen && (
        <motion.div 
          className={`absolute left-0 mt-2 w-80 rounded-xl shadow-lg overflow-hidden z-50 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`px-4 py-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
            <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              <i className="fa-solid fa-images mr-2 text-blue-600 dark:text-blue-400"></i>
              最新安全活动照片
            </h3>
          </div>
          
          <div className="divide-y divide-gray-800 dark:divide-gray-800">
            {photoData.map((photo) => (
              <div key={photo.id} className="p-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                <div className="rounded-lg overflow-hidden mb-3">
                  <img 
                    src={photo.imageUrl} 
                    alt={photo.title}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {photo.title}
                </h4>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {photo.date}
                </p>
              </div>
            ))}
          </div>
          
          <div className={`px-4 py-3 text-center ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <button className={`text-sm font-medium ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}>
              查看全部照片
              <i className="fa-solid fa-arrow-right ml-1"></i>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}