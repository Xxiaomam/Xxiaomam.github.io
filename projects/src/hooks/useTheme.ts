import React from 'react';
import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // 从本地存储获取主题设置，如果没有则使用系统主题
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // 当主题变化时，应用到文档
  useEffect(() => {
    // 移除旧的主题类
    document.documentElement.classList.remove('light', 'dark');
    // 添加新的主题类
    document.documentElement.classList.add(theme);
    // 保存主题设置到本地存储
    localStorage.setItem('theme', theme);
  }, [theme]);

  // 切换主题的函数
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };
}