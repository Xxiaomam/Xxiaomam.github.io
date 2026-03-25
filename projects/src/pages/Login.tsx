import React from 'react';
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Login() {
  const { isDark } = useTheme();
  const { login, loginAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      toast.error("请输入用户名和密码");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // 检查是否是管理员账号
      if (formData.username === 'mahaiwuqie' && formData.password === 'mahaiwuqie') {
        // 使用管理员登录方法
        const success = await loginAdmin(formData.username, formData.password);
        if (success) {
          toast.success("管理员登录成功");
          navigate("/admin");
        } else {
          toast.error("管理员用户名或密码错误");
        }
      } else {
        // 使用普通用户登录方法
        const success = await login(formData.username, formData.password);
        if (success) {
          toast.success("登录成功");
          navigate("/");
        } else {
          toast.error("用户名或密码错误");
        }
      }
    } catch (error) {
      toast.error("登录失败，请稍后重试");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex items-center justify-center">
        <div className={`w-full max-w-md p-8 rounded-xl shadow-lg ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="text-center mb-8">
            <div className="bg-blue-600 text-white w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              用户登录
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              登录您的账户以访问更多功能
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                用户名
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 text-white' 
                    : 'bg-white border-gray-300 text-gray-700'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                placeholder="请输入用户名"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className={`block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                密码
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 text-white' 
                    : 'bg-white border-gray-300 text-gray-700'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                placeholder="请输入密码"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  登录中...
                </div>
              ) : (
                "登录"
              )}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              还没有账号？{" "}
              <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline">
                立即注册
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}