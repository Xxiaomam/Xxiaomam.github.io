import React from 'react';
import { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';

// 定义高阶组件的属性类型
interface WithAuthProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  exceptPaths?: string[];
}

// 强制认证高阶组件
export function withAuth({ children, requireAuth = true, exceptPaths = ['/login', '/register'] }: WithAuthProps) {
  // 创建一个React函数组件来使用Hooks
  const AuthComponent: React.FC = () => {
    const { isAuthenticated } = useContext(AuthContext);
    const location = useLocation();
    
    // 检查当前路径是否在例外路径中
    const isExceptPath = exceptPaths.some(path => location.pathname === path);
    
    useEffect(() => {
      // 如果需要认证且当前路径不是例外路径且用户未认证
      if (requireAuth && !isExceptPath && !isAuthenticated) {
        // 为页面上的所有按钮添加点击事件监听器
        const handleClick = (e: MouseEvent) => {
          const target = e.target as HTMLElement;
          
          // 检查点击目标是否是按钮或链接
          if (
            target.tagName === 'BUTTON' || 
            target.tagName === 'A' || 
            target.closest('button') || 
            target.closest('a')
          ) {
            // 阻止默认行为
            e.preventDefault();
            e.stopPropagation();
            
            // 显示登录提示
            toast.info('请先登录或注册以使用此功能', {
              action: {
                label: '去登录',
                onClick: () => {
                  window.location.href = '/login';
                }
              },
              duration: 5000
            });
          }
        };
        
        // 添加点击事件监听器
        document.addEventListener('click', handleClick, true);
        
        // 清理函数
        return () => {
          document.removeEventListener('click', handleClick, true);
        };
      }
    }, [isAuthenticated, requireAuth, isExceptPath, location.pathname]);
    
    return <>{children}</>;
  };
  
  return <AuthComponent />;
}