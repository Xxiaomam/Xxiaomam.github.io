import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { AuthContext } from "@/contexts/authContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function VipSubscribe() {
  const { isDark } = useTheme();
  const { user, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'pay' | 'points' | 'invite'>('pay');
  
  // 积分兑换比例：100积分 = 1天VIP
  const POINTS_PER_DAY = 100;
  const [pointsToExchange, setPointsToExchange] = useState(100);
  
  // 邀请码相关状态
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  
  // 验证邀请码是否有效
  const validateInviteCode = (code: string): { valid: boolean; inviterId?: string } => {
    if (!code || code.trim() === '') {
      return { valid: false };
    }
    
    // 格式验证：xxxx-xxxx-xxxx-xxxx
    const codePattern = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    if (!codePattern.test(code.toUpperCase())) {
      return { valid: false };
    }
    
    // 检查是否是用户自己的邀请码
    if (user && code.toUpperCase() === user.inviteCode?.toUpperCase()) {
      return { valid: false };
    }
    
    // 从localStorage中查找是否有这个邀请码对应的用户
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const mockUsers = [
      { id: '1', username: 'test', inviteCode: 'A1B2-C3D4-E5F6-G7H8' }
    ];
    
    const allUsers = [...mockUsers, ...registeredUsers];
    const inviter = allUsers.find((u: any) => u.inviteCode?.toUpperCase() === code.toUpperCase());
    
    if (inviter) {
      return { valid: true, inviterId: inviter.id };
    }
    
    return { valid: false };
  };
  
  // 处理邀请码领取VIP
  const handleInviteCodeClaim = () => {
    if (!user) {
      toast.error('请先登录');
      navigate('/login');
      return;
    }
    
    // 检查是否已经使用过邀请码
    const usedInviteCodes = JSON.parse(localStorage.getItem('usedInviteCodes') || '[]');
    if (usedInviteCodes.includes(user.id)) {
      toast.error('您已经使用过邀请码了');
      return;
    }
    
    // 验证邀请码
    const validation = validateInviteCode(inviteCodeInput);
    
    if (!validation.valid) {
      toast.error('请输入有效的邀请码');
      return;
    }
    
    // 邀请码有效，发放7天VIP
    const vipDays = 7;
    const now = new Date();
    const currentExpiry = user.vipExpiry ? new Date(user.vipExpiry) : now;
    const newExpiry = currentExpiry > now 
      ? new Date(currentExpiry.getTime() + vipDays * 24 * 60 * 60 * 1000)
      : new Date(now.getTime() + vipDays * 24 * 60 * 60 * 1000);
    
    const vipExpiryDate = newExpiry.toISOString().split('T')[0];
    
    // 更新用户VIP状态
    updateUser({
      isVIP: true,
      vipExpiry: newExpiry.toISOString(),
      vipExpiryDate,
      invitedBy: validation.inviterId
    });
    
    // 记录已使用邀请码
    usedInviteCodes.push(user.id);
    localStorage.setItem('usedInviteCodes', JSON.stringify(usedInviteCodes));
    
    // 给邀请者增加积分（如果邀请者存在）
    if (validation.inviterId) {
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const inviterIndex = registeredUsers.findIndex((u: any) => u.id === validation.inviterId);
      if (inviterIndex !== -1) {
        registeredUsers[inviterIndex].points = (registeredUsers[inviterIndex].points || 0) + 50;
        registeredUsers[inviterIndex].inviteCount = (registeredUsers[inviterIndex].inviteCount || 0) + 1;
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      }
    }
    
    toast.success('恭喜您成功领取7天VIP会员！');
    setInviteCodeInput('');
  };
  
  // 会员计划信息
  const plans = {
    monthly: {
      name: '月度会员',
      price: 19,
      period: '1个月',
      description: '体验VIP特权，畅享全部付费内容',
      recommended: false
    },
    quarterly: {
      name: '季度会员',
      price: 49,
      period: '3个月',
      description: '超值选择，比月付省8元',
      recommended: true
    },
    yearly: {
      name: '年度会员',
      price: 99,
      period: '12个月',
      description: '最划算选择，比月付省129元',
      recommended: false
    }
  };
  
  // 处理选择计划
  const handlePlanSelect = (planType: string) => {
    setSelectedPlan(planType);
  };
  
  // 打开支付弹窗
  const openPaymentModal = () => {
    if (!user) {
      toast.error('请先登录');
      navigate('/login');
      return;
    }
    setShowPaymentModal(true);
  };
  
  // 关闭支付弹窗
  const closePaymentModal = () => {
    setShowPaymentModal(false);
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
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* 页面标题 */}
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-crown text-2xl"></i>
            </div>
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              开通VIP会员
            </h1>
            <p className={`mt-2 max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              解锁全部付费内容，获取专属学习工具和优先参与活动的特权
            </p>
          </motion.div>
          
          {/* 选择套餐 */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
          >
            {Object.entries(plans).map(([key, plan]) => (
              <motion.div 
                key={key}
                variants={itemVariants}
                className={`p-6 rounded-xl border-2 transition-all duration-300 relative overflow-hidden
                  ${isDark 
                    ? selectedPlan === key ? 'border-yellow-500 bg-gray-900' : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                    : selectedPlan === key ? 'border-yellow-500 bg-white' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                onClick={() => handlePlanSelect(key)}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-yellow-500 text-white text-xs font-bold px-3 py-1 transform translate-x-6 -translate-y-1 rotate-45">
                    推荐
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">¥{plan.price}</span>
                  <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>/{plan.period}</span>
                </div>
                <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedPlan === key 
                    ? 'border-yellow-500 bg-yellow-500 text-white' 
                    : isDark ? 'border-gray-700 bg-transparent text-gray-700' : 'border-gray-300 bg-transparent text-gray-300'
                }`}>
                  {selectedPlan === key && <i className="fa-solid fa-check text-xs"></i>}
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* 底部操作按钮 */}
          <div className="flex justify-center mb-12">
            <button 
              onClick={openPaymentModal}
              className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors inline-flex items-center"
            >
              <i className="fa-solid fa-arrow-right mr-2"></i>
              立即开通
            </button>
          </div>
          
          {/* 其他开通方式 */}
          <motion.div 
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-12`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* 填写邀请码领取VIP */}
            <div className={`p-6 rounded-xl border-2 ${isDark ? 'border-purple-500/50 bg-gray-900' : 'border-purple-200 bg-white'} shadow-md`}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mr-4">
                  <i className="fa-solid fa-gift text-xl"></i>
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    填写好友邀请码
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    领取7天VIP会员
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inviteCodeInput}
                  onChange={(e) => setInviteCodeInput(e.target.value.toUpperCase())}
                  placeholder="请输入好友邀请码（如：A1B2-C3D4-E5F6-G7H8）"
                  className={`flex-1 px-4 py-2 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                      : 'bg-white border-gray-300 text-gray-700 placeholder-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
                <button
                  onClick={handleInviteCodeClaim}
                  disabled={!inviteCodeInput.trim()}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !inviteCodeInput.trim()
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      : isDark ? 'bg-purple-600 hover:bg-purple-700' : 'bg-purple-500 hover:bg-purple-600'
                  } text-white`}
                >
                  领取
                </button>
              </div>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                * 每个用户仅限使用一次，不可使用自己的邀请码
              </p>
            </div>
            
            {/* 积分兑换VIP */}
            <div className={`p-6 rounded-xl border-2 ${isDark ? 'border-blue-500/50 bg-gray-900' : 'border-blue-200 bg-white'} shadow-md`}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-4">
                  <i className="fa-solid fa-coins text-xl"></i>
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    积分兑换VIP
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    100积分 = 1天VIP
                  </p>
                </div>
              </div>
              <div className={`p-3 rounded-lg mb-3 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-center">
                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>当前积分</span>
                  <span className={`text-xl font-bold text-yellow-500`}>
                    <i className="fa-solid fa-coins mr-1"></i>{user?.points || 0}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  if (!user) {
                    toast.error('请先登录');
                    navigate('/login');
                    return;
                  }
                  setShowPaymentModal(true);
                  setActiveTab('points');
                }}
                className={`w-full py-2 rounded-lg font-medium transition-colors ${
                  isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                } text-white`}
              >
                立即兑换
              </button>
            </div>
          </motion.div>
          
          {/* VIP特权说明 */}
          <motion.div 
            className={`mt-16 p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-blue-50'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
              <i className="fa-solid fa-star text-yellow-500 mr-2"></i>
              VIP会员特权
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                  <i className="fa-solid fa-book"></i>
                </div>
                <div>
                  <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>解锁全部付费文章</h4>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    访问所有VIP专享文章，包括最新的安全研究和实战指南
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                  <i className="fa-solid fa-tools"></i>
                </div>
                <div>
                  <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>专属工具下载</h4>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    获取VIP专享的安全工具包和资源，提升工作效率
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                  <i className="fa-solid fa-users"></i>
                </div>
                <div>
                  <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>VIP社群准入</h4>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    加入VIP专属微信群，与安全专家和同行交流学习
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mr-4">
                  <i className="fa-solid fa-ban"></i>
                </div>
                <div>
                  <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>无广告体验</h4>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    全站无广告干扰，提供纯净的阅读和学习环境
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* 支付弹窗 - 显示关注公众号获取VIP、积分兑换和邀请功能 */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <i className="fa-solid fa-crown text-yellow-500 mr-2"></i>
                开通VIP会员
              </h3>
              <button 
                onClick={closePaymentModal}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {/* 选项卡 */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab('pay')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'pay'
                    ? 'bg-yellow-500 text-white'
                    : isDark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-qrcode mr-1"></i>关注获取
              </button>
              <button
                onClick={() => setActiveTab('points')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'points'
                    ? 'bg-yellow-500 text-white'
                    : isDark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-coins mr-1"></i>积分兑换
              </button>
              <button
                onClick={() => setActiveTab('invite')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'invite'
                    ? 'bg-yellow-500 text-white'
                    : isDark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="fa-solid fa-user-plus mr-1"></i>邀请好友
              </button>
            </div>
            
            {/* 关注获取VIP */}
            {activeTab === 'pay' && (
              <div className="text-center mb-6">
                <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  支付功能暂时不能使用，请关注下方公众号获取VIP
                </p>
                
                {/* 公众号二维码 */}
                <div className="flex justify-center mb-4">
                  <img 
                    src="https://lf-code-agent.coze.cn/obj/x-ai-cn/289812848642/attachment/qrcode_for_gh_d3fea3643ee7_258_20260324133717.jpg" 
                    alt="lee信安公众号二维码" 
                    className="w-48 h-48 object-contain"
                  />
                </div>
                
                <p className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  lee信安
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  网络安全知识分享平台
                </p>
              </div>
            )}
            
            {/* 积分兑换VIP */}
            {activeTab === 'points' && (
              <div className="mb-6">
                <div className={`p-4 rounded-lg mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>当前积分</span>
                    <span className={`text-2xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
                      <i className="fa-solid fa-coins mr-1"></i>{user?.points || 0}
                    </span>
                  </div>
                  <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    100积分 = 1天VIP会员
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    兑换天数
                  </label>
                  <div className="flex gap-2">
                    {[1, 3, 7, 30].map(days => (
                      <button
                        key={days}
                        onClick={() => setPointsToExchange(days * POINTS_PER_DAY)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                          pointsToExchange === days * POINTS_PER_DAY
                            ? 'bg-yellow-500 text-white'
                            : isDark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {days}天
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>消耗积分</span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{pointsToExchange}积分</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>获得VIP</span>
                    <span className={`font-bold text-yellow-500`}>{pointsToExchange / POINTS_PER_DAY}天</span>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    if (!user) {
                      toast.error('请先登录');
                      return;
                    }
                    const currentPoints = user.points || 0;
                    if (currentPoints < pointsToExchange) {
                      toast.error('积分不足');
                      return;
                    }
                    // 扣除积分，添加VIP时间
                    const newPoints = currentPoints - pointsToExchange;
                    const vipDays = pointsToExchange / POINTS_PER_DAY;
                    const vipExpiry = user.vipExpiry 
                      ? new Date(Math.max(new Date(user.vipExpiry).getTime(), Date.now()) + vipDays * 24 * 60 * 60 * 1000).toISOString()
                      : new Date(Date.now() + vipDays * 24 * 60 * 60 * 1000).toISOString();
                    
                    updateUser({ 
                      points: newPoints, 
                      isVIP: true, 
                      vipExpiry 
                    });
                    toast.success(`成功兑换${vipDays}天VIP会员！`);
                    closePaymentModal();
                  }}
                  disabled={!user || (user.points || 0) < pointsToExchange}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    !user || (user.points || 0) < pointsToExchange
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                  }`}
                >
                  {(user?.points || 0) < pointsToExchange ? '积分不足' : '立即兑换'}
                </button>
              </div>
            )}
            
            {/* 邀请好友 */}
            {activeTab === 'invite' && (
              <div className="mb-6">
                <div className={`p-4 rounded-lg mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <h4 className={`font-medium mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <i className="fa-solid fa-gift text-pink-500 mr-2"></i>邀请奖励
                  </h4>
                  <ul className={`text-sm space-y-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    <li>• 每邀请1位好友注册，双方各得 <span className="text-yellow-500 font-bold">50积分</span></li>
                    <li>• 好友首次开通VIP，邀请者额外获得 <span className="text-yellow-500 font-bold">3天VIP</span></li>
                    <li>• 邀请人数无上限，多邀多得</li>
                  </ul>
                </div>
                
                <div className="mb-4">
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    我的邀请码
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={user?.inviteCode || 'LOGIN_TO_GET'}
                      readOnly
                      className={`flex-1 px-4 py-3 rounded-lg font-mono text-lg font-bold ${
                        isDark ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-yellow-600'
                      }`}
                    />
                    <button
                      onClick={() => {
                        if (!user) {
                          toast.error('请先登录');
                          return;
                        }
                        navigator.clipboard.writeText(user.inviteCode || '');
                        toast.success('邀请码已复制');
                      }}
                      className={`px-4 py-2 rounded-lg ${isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
                    >
                      <i className="fa-solid fa-copy"></i>
                    </button>
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>已邀请人数</span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{user?.inviteCount || 0}人</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>累计获得积分</span>
                    <span className={`font-bold text-yellow-500`}>{(user?.inviteCount || 0) * 50}积分</span>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    if (!user) {
                      toast.error('请先登录');
                      return;
                    }
                    const shareUrl = `${window.location.origin}/register?invite=${user.inviteCode}`;
                    navigator.clipboard.writeText(shareUrl);
                    toast.success('邀请链接已复制，快去分享给好友吧！');
                  }}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    isDark ? 'bg-pink-600 hover:bg-pink-700' : 'bg-pink-500 hover:bg-pink-600'
                  } text-white`}
                >
                  <i className="fa-solid fa-share-nodes mr-2"></i>复制邀请链接
                </button>
              </div>
            )}
            
            <button 
              onClick={closePaymentModal}
              className={`w-full py-2 rounded-lg font-medium transition-colors mt-2 ${
                isDark ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              关闭
            </button>
          </motion.div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}