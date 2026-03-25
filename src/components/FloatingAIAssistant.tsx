import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

const BUBBLE_INTERVAL = 20 * 60 * 1000; // 20分钟
const BUBBLE_DURATION = 8000; // 气泡显示8秒后自动关闭
const STORAGE_KEY = 'aiAssistantBubbleTime';

export function FloatingAIAssistant() {
  const { isDark } = useTheme();
  const [showBubble, setShowBubble] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const autoCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const checkIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 检查是否需要显示气泡
  const checkAndShowBubble = () => {
    const now = Date.now();
    const lastShowTime = localStorage.getItem(STORAGE_KEY);

    if (!lastShowTime) {
      // 首次访问，显示气泡
      setShowBubble(true);
      localStorage.setItem(STORAGE_KEY, now.toString());
      startAutoCloseTimer();
    } else {
      const timeDiff = now - parseInt(lastShowTime, 10);
      if (timeDiff >= BUBBLE_INTERVAL) {
        // 超过20分钟，显示气泡
        setShowBubble(true);
        localStorage.setItem(STORAGE_KEY, now.toString());
        startAutoCloseTimer();
      }
    }
  };

  // 自动关闭计时器
  const startAutoCloseTimer = () => {
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
    }
    autoCloseTimerRef.current = setTimeout(() => {
      setShowBubble(false);
    }, BUBBLE_DURATION);
  };

  // 关闭气泡
  const handleCloseBubble = () => {
    setShowBubble(false);
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
    }
  };

  useEffect(() => {
    // 页面加载时检查一次
    checkAndShowBubble();

    // 定期检查（每30秒检查一次是否需要显示）
    checkIntervalRef.current = setInterval(() => {
      checkAndShowBubble();
    }, 30000);

    return () => {
      if (autoCloseTimerRef.current) {
        clearTimeout(autoCloseTimerRef.current);
      }
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

  // 悬浮时关闭气泡
  useEffect(() => {
    if (isHovered && showBubble) {
      setShowBubble(false);
      if (autoCloseTimerRef.current) {
        clearTimeout(autoCloseTimerRef.current);
      }
    }
  }, [isHovered, showBubble]);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* 气泡提示 */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className={`absolute bottom-20 right-0 w-56 p-3 rounded-xl shadow-lg ${
              isDark ? 'bg-gray-800' : 'bg-white'
            } border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
          >
            {/* 小箭头 */}
            <div 
              className={`absolute -bottom-2 right-6 w-4 h-4 ${
                isDark ? 'bg-gray-800' : 'bg-white'
              } border-r ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              } border-b transform rotate-45`}
            />
            
            <div className="flex items-center space-x-2.5">
              <div className={`w-8 h-8 rounded-full flex-shrink-0 ${
                isDark ? 'bg-blue-900/50' : 'bg-blue-100'
              } flex items-center justify-center`}>
                <i className="fa-solid fa-robot text-blue-500 text-sm"></i>
              </div>
              <p className={`text-xs leading-relaxed ${
                isDark ? 'text-gray-200' : 'text-gray-700'
              }`}>
                我是你的AI透透，有任何网络安全问题都可以问我哦~
              </p>
            </div>
            
            <button
              onClick={handleCloseBubble}
              className={`absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center ${
                isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              } transition-colors`}
            >
              <i className={`fa-solid fa-times text-xs ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}></i>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 悬浮按钮 */}
      <Link to="/ai-assistant">
        <motion.div
          className={`w-14 h-14 rounded-full ${
            isDark ? 'bg-gradient-to-br from-blue-600 to-blue-800' : 'bg-gradient-to-br from-blue-500 to-blue-700'
          } text-white flex items-center justify-center shadow-lg cursor-pointer relative`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {/* 脉冲动画 */}
          <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20"></div>
          
          {/* 图标 */}
          <i className="fa-solid fa-robot text-xl relative z-10"></i>
          
          {/* 在线状态指示器 */}
          <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-900">
            <div className="absolute inset-0 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </motion.div>
      </Link>

      {/* 悬浮提示文字 */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            className={`absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg whitespace-nowrap ${
              isDark ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-800 shadow-md'
            } text-sm font-medium pointer-events-none`}
          >
            AI透透
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
