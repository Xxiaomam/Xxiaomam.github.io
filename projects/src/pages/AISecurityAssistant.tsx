import React from 'react';
import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";

// 定义消息类型
interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  isCode?: boolean;
}

// 定义快捷问题类型
interface QuickQuestion {
  id: string;
  text: string;
  category: string;
}

// 模拟每日安全题目
const securityQuestions = [
  {
    id: "1",
    question: "以下哪种不是常见的Web安全漏洞？",
    options: ["SQL注入", "XSS", "DDoS", "CSRF"],
    answer: "DDoS",
    explanation: "DDoS是一种攻击方式而非漏洞，其他选项均为常见的Web安全漏洞。"
  },
  {
    id: "2",
    question: "什么是零信任安全模型的核心原则？",
    options: ["信任但验证", "永不信任，始终验证", "内部网络可信", "边界防护第一"],
    answer: "永不信任，始终验证",
    explanation: "零信任安全模型的核心原则是\"永不信任，始终验证\"，默认不相信任何用户或设备。"
  },
  {
    id: "3",
    question: "以下哪种密码策略最安全？",
    options: ["使用生日作为密码", "所有账户使用相同密码", "定期更换复杂密码", "使用简单易记的密码"],
    answer: "定期更换复杂密码",
    explanation: "定期更换复杂密码（包含大小写字母、数字和特殊字符）是最安全的密码策略。"
  },
];

// 快捷问题列表
const quickQuestions: QuickQuestion[] = [
  { id: "1", text: "常见的Web安全漏洞有哪些？", category: "基础安全" },
  { id: "2", text: "如何使用Nmap进行端口扫描？", category: "工具使用" },
  { id: "3", text: "如何创建强密码策略？", category: "安全实践" },
  { id: "4", text: "什么是零信任安全架构？", category: "安全架构" },
  { id: "5", text: "如何检测和防御DDoS攻击？", category: "威胁防御" },
  { id: "6", text: "如何进行应急响应？", category: "应急响应" },
  { id: "7", text: "等保合规要求有哪些？", category: "合规" },
  { id: "8", text: "如何保护个人隐私？", category: "个人安全" },
  { id: "9", text: "企业安全防御策略有哪些？", category: "企业安全" },
  { id: "10", text: "如何进行安全代码审计？", category: "开发安全" },
];

// 模拟安全场景列表
const securityScenarios = [
  { id: "1", name: "Web应用渗透测试模拟", description: "模拟真实的Web应用渗透测试过程" },
  { id: "2", name: "企业网络安全演练", description: "针对企业网络的安全防护演练" },
  { id: "3", name: "应急响应模拟训练", description: "安全事件应急响应流程模拟" },
];

// 智谱AI API配置
const ZHIPU_API_KEY = "0f738193253345feaec4b07a9cdf0a94.50iWEtQW8JlIJTKB";
const ZHIPU_API_URL = "https://open.bigmodel.cn/api/paas/v4/chat/completions";
const ZHIPU_MODEL = "glm-4-flash";

// 系统提示词
const SYSTEM_PROMPT = `我是Lee信安的AI透透，回答精准、干练、专业，只提供合法合规的网络安全学习与防御知识，不提供任何入侵、攻击、恶意渗透内容。回答优先给出可复制的命令、代码、修复方案，结构清晰，重点突出，语气沉稳可靠，像资深安全工程师。遇到漏洞问题给出原理+修复方案；遇到工具使用给出实操命令；遇到学习问题给出清晰路线。`;

// 调用智谱AI API的函数
const callZhipuAPI = async (message: string, conversationHistory: {role: string, content: string}[]): Promise<string> => {
  try {
    const response = await fetch(ZHIPU_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ZHIPU_API_KEY}`
      },
      body: JSON.stringify({
        model: ZHIPU_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...conversationHistory,
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        top_p: 0.9,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error("调用智谱AI API失败:", error);
    // 如果API调用失败，返回备用响应
    return getFallbackResponse(message);
  }
};

// 备用响应函数（当API不可用时使用）
const getFallbackResponse = (message: string): string => {
  let response = "";
  
  // 处理"Nmap怎么使用"相关问题
  if (message.includes("Nmap") && message.includes("使用")) {
    response = `nmap 基础扫描命令：
nmap -sV 192.168.1.1
参数解释：
-sV：探测端口对应服务版本
192.168.1.1：目标 IP
常用扩展：
全端口扫描：nmap -p- 192.168.1.1
操作系统识别：nmap -O 192.168.1.1`;
  }
  // SQL注入相关问题 - 简洁直接带代码
  else if (message.includes("SQL注入")) {
    response = `SQL注入原理：攻击者通过在输入中插入SQL语句，绕过应用程序验证，直接操作数据库。

防御方法：
1. 使用参数化查询
2. 输入验证和过滤
3. 实施最小权限原则
4. 错误信息控制

修复代码示例：
\`\`\`python
# Python参数化查询示例
import sqlite3

def get_user(username):
  conn = sqlite3.connect('example.db')
  cursor = conn.cursor()
  # 参数化查询防止SQL注入
  cursor.execute("SELECT * FROM users WHERE username = ?", (username,))
  result = cursor.fetchone()
  conn.close()
  return result
\`\`\`

使用时直接传入用户输入，不要拼接SQL语句。`;
  } 
  // XSS相关问题
  else if (message.includes("XSS") || message.includes("跨站脚本")) {
    response = `XSS（跨站脚本攻击）原理：攻击者将恶意脚本注入到网页中，当其他用户访问时执行。

主要类型：
1. 存储型XSS：恶意脚本存储在服务器上
2. 反射型XSS：通过URL参数传递恶意脚本
3. DOM型XSS：基于DOM操作的客户端漏洞

防御方法：
1. 输入验证和过滤所有用户输入
2. 对所有输出进行适当的HTML编码
3. 使用内容安全策略(CSP)
4. 设置HttpOnly Cookie防止Cookie被盗取

修复代码示例：
\`\`\`javascript
// 前端输出编码示例
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 输出用户输入时使用
document.getElementById('userInput').textContent = escapeHTML(userInput);
\`\`\``;
  } 
  // 什么是漏洞
  else if (message.includes("漏洞") && (message.includes("什么") || message.includes("定义"))) {
    response = `漏洞是计算机系统、网络或应用程序中存在的弱点或缺陷，攻击者可利用这些弱点：
- 获取未授权访问权限
- 执行恶意代码
- 窃取敏感数据
- 干扰系统正常运行

常见漏洞类型：
1. SQL注入
2. 跨站脚本(XSS)
3. 命令注入
4. 不安全的直接对象引用
5. 安全配置错误
6. 敏感数据泄露

漏洞管理四步：识别 -> 评估 -> 修补 -> 监控`;
  }
  // 应急响应相关问题
  else if (message.includes("应急响应")) {
    response = `网络安全应急响应步骤：

1. **准备阶段**
   - 制定应急响应计划
   - 建立专业响应团队
   - 准备必要工具和资源

2. **检测与分析**
   - 确认安全事件发生
   - 收集相关日志和证据
   - 确定攻击路径和影响范围

3. **遏制、根除与恢复**
   - 隔离受影响系统，防止进一步扩散
   - 清除恶意软件和后门
   - 恢复服务到安全状态

4. **事后总结**
   - 分析事件原因和漏洞
   - 制定并实施改进措施
   - 编写详细的事件报告

应急响应工具推荐：
- 日志分析：ELK Stack、Splunk
- 恶意软件分析：Cuckoo Sandbox、REMnux
- 网络流量分析：Wireshark、tcpdump`;
  }
  // 等保2.0相关问题
  else if (message.includes("等保") || message.includes("等级保护")) {
    response = `等保2.0（信息安全等级保护）是我国网络安全领域的基本制度：

核心内容框架（一个中心，三重防护）：
1. 安全管理中心
2. 安全通信网络
3. 安全区域边界
4. 安全计算环境

五个保护等级：
1. 第一级：用户自主保护级（一般系统）
2. 第二级：系统审计保护级（一般重要系统）
3. 第三级：安全标记保护级（重要系统）
4. 第四级：结构化保护级（特别重要系统）
5. 第五级：访问验证保护级（极端重要系统）

等保实施流程：
1. 系统定级
2. 备案
3. 建设整改
4. 等级测评
5. 监督检查`;
  }
  // CTF相关问题
  else if (message.includes("CTF")) {
    response = `CTF（Capture The Flag）竞赛入门指南：

常见题型分类：
1. Web安全：SQL注入、XSS、CSRF等Web漏洞利用
2. 逆向工程：分析二进制程序、破解加密算法
3. 密码学：破解各种加密算法、密钥分析
4. 杂项：信息隐藏、隐写术、取证分析
5. 网络攻防：网络协议分析、流量分析
6. 移动安全：Android/iOS应用安全分析

入门学习资源：
- 编程基础：Python、C/C++
- 网络基础：TCP/IP协议、网络原理
- 安全工具：Burp Suite、Nmap、Wireshark
- 学习平台：CTFtime、攻防世界、i春秋

推荐训练方法：
1. 从基础题目开始，逐步提高难度
2. 分析Writeup，学习解题思路
3. 组队参赛，积累实战经验`;
  }
  // Burp Suite相关问题
  else if (message.includes("Burp Suite")) {
    response = `Burp Suite基础使用指南：

核心功能模块：
1. Proxy：拦截和修改HTTP/HTTPS请求
2. Scanner：自动扫描Web应用漏洞
3. Intruder：自动化攻击工具，用于暴力破解等
4. Repeater：手动修改和重放请求
5. Sequencer：密码随机性测试工具
6. Decoder：编码/解码工具
7. Comparer：对比数据差异

基本使用流程：
1. 配置浏览器代理（默认127.0.0.1:8080）
2. 拦截请求（Proxy -> Intercept -> Intercept is on）
3. 分析请求和响应
4. 使用Scanner进行漏洞扫描
5. 使用Intruder进行暴力破解测试

常用快捷键：
- Ctrl+I：拦截请求
- Ctrl+R：转发请求到Repeater
- Ctrl+U：转发请求到Intruder

安全使用提示：只用于授权测试，未经许可使用可能违法。`;
  }
  // 密码安全相关问题
  else if (message.includes("密码") || message.includes("password")) {
    response = `密码安全最佳实践：

1. 创建强密码：
   - 长度至少12个字符
   - 组合大小写字母、数字和特殊符号
   - 避免使用常见词汇、生日、姓名等个人信息

2. 密码管理策略：
   - 为每个账户使用不同密码
   - 每3-6个月更换一次重要账户密码
   - 使用密码管理器存储复杂密码
   - 启用两步验证增强安全性

3. 密码示例：
   - 强密码：C0mp!3xP@ssw0rd!2023
   - 弱密码：123456、password、qwerty

密码生成工具推荐：
- LastPass Password Generator
- 1Password Strong Password Generator
- KeePass Password Generator`;
  }
  // 服务器防护相关问题
  else if (message.includes("服务器") && (message.includes("防护") || message.includes("安全"))) {
    response = `Linux服务器安全加固指南：

1. 系统更新与补丁管理：
   \`\`\`bash
   # Ubuntu/Debian系统更新
   apt update && apt upgrade -y
   
   # CentOS/RHEL系统更新
   yum update -y
   \`\`\`

2. 用户与权限管理：
   \`\`\`bash
   # 禁用root远程登录
   sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
   
   # 添加sudo用户
   adduser secureuser
   usermod -aG sudo secureuser
   \`\`\`

3. 防火墙配置：
   \`\`\`bash
   # 使用UFW防火墙
   ufw default deny incoming
   ufw default allow outgoing
   ufw allow 22/tcp  # SSH
   ufw allow 80/tcp  # HTTP
   ufw allow 443/tcp # HTTPS
   ufw enable
   \`\`\`

4. 安全审计与监控：
   - 安装并配置Fail2ban防止暴力破解
   - 定期检查系统日志
   - 启用SELinux/AppArmor增强安全`;
  }
  // Wireshark相关问题
  else if (message.includes("Wireshark")) {
    response = `Wireshark网络分析工具使用指南：

基本捕获过滤器：
\`\`\`
// 过滤特定IP
host 192.168.1.1

// 过滤特定端口
port 80

// 组合过滤
host 192.168.1.1 and port 80
\`\`\`

显示过滤器：
\`\`\`
// HTTP请求
http.request

// DNS查询
dns.flags.response == 0

// 包含特定字符串的数据包
frame contains "password"
\`\`\`

常用快捷键：
- Ctrl+K：设置捕获过滤器
- Ctrl+F：查找数据包
- Ctrl+Shift+F：设置显示过滤器
- Ctrl+D：继续捕获
- Ctrl+E：停止捕获

使用场景：
1. 网络故障排查
2. 协议分析与学习
3. 安全监控与攻击检测
4. 应用程序调试`;
  }
  // 隐私安全相关问题
  else if (message.includes("隐私") || message.includes("数据安全")) {
    response = `个人数据隐私保护指南：

1. 在线账户安全：
   - 使用强密码并定期更换
   - 为所有账户启用两步验证
   - 定期审查授权的第三方应用
   - 避免使用公共WiFi进行敏感操作

2. 设备安全设置：
   - 启用设备锁屏密码或生物识别
   - 定期更新操作系统和应用程序
   - 关闭不必要的位置跟踪和数据收集
   - 安装可靠的安全软件

3. 数据加密与备份：
   \`\`\`bash
   # Linux文件加密
   gpg -c sensitive_file.txt
   
   # 备份命令示例
   rsync -avz /home/user/documents /backup/drive/
   \`\`\`

4. 隐私保护工具：
   - VPN服务：保护网络通信隐私
   - 密码管理器：安全存储账户信息
   - 加密聊天应用：Signal、Telegram
   - 隐私浏览器：Brave、Firefox`;
  }
  // 默认回复
  else {
    response = `抱歉，您的问题不在我当前知识库范围内。我是Lee信安专业AI安全助手，只回答网络安全、Web安全、渗透测试学习、服务器防护、隐私安全、等保2.0、CTF竞赛、安全工具（Nmap/Burp Suite/Wireshark等）使用相关问题。

您可以尝试提问以下类型的问题：
- Nmap怎么使用？
- 如何防御SQL注入攻击？
- 什么是XSS漏洞？
- Linux服务器如何进行安全加固？
- 如何入门CTF竞赛？

请注意：我拒绝回答任何非法入侵、攻击教程、恶意使用、未授权渗透相关内容。`;
  }
  
  return response;
};

export default function AISecurityAssistant() {
  const { isDark } = useTheme();
  const { user, isAuthenticated, updateUser } = useContext(AuthContext);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [todayQuestion, setTodayQuestion] = useState<any>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [questionSubmitted, setQuestionSubmitted] = useState(false);
  const [questionResult, setQuestionResult] = useState<{correct: boolean, explanation: string} | null>(null);
  const [dailyUsage, setDailyUsage] = useState({ questions: 0, max: 10 });
  const [showAdvertisement, setShowAdvertisement] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showScenarioModal, setShowScenarioModal] = useState(false);
  const [showMoreQuickQuestions, setShowMoreQuickQuestions] = useState(false);
  const [dailyQuizAnswered, setDailyQuizAnswered] = useState(false);
  const [showPointsReward, setShowPointsReward] = useState(false);
  
  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // 初始化欢迎消息
  useEffect(() => {
    // 获取今天的日期，用于确定是否显示每日问题
    const today = new Date().toDateString();
    const lastQuizDate = localStorage.getItem('dailyQuizDate');
    const lastQuizUserId = localStorage.getItem('dailyQuizUserId');
    
    // 设置今天的安全题目（首次进入时触发）
    if (today !== lastQuizDate || lastQuizUserId !== user?.id) {
      const randomIndex = Math.floor(Math.random() * securityQuestions.length);
      setTodayQuestion(securityQuestions[randomIndex]);
      setShowQuestionModal(true);
      setDailyQuizAnswered(false);
    } else {
      setDailyQuizAnswered(true);
    }
    
    // 加载用户的每日使用情况
    if (user) {
      const userId = user.id;
      const savedUsage = localStorage.getItem(`aiAssistantUsage_${userId}_${today}`);
        if (savedUsage) {
          const usageData = JSON.parse(savedUsage);
          setDailyUsage({
            questions: usageData.questions || 0,
            max: user.isVIP ? Infinity : 10
          });
        } else {
        // 如果没有保存的使用记录，设置初始值
          setDailyUsage({
            questions: 0,
            max: user.isVIP ? Infinity : 10
          });
        }
      
      // 加载聊天历史
      const savedMessages = localStorage.getItem(`aiAssistantMessages_${userId}`);
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      }
      
      // VIP用户无广告
      if (user.isVIP) {
        setShowAdvertisement(false);
      }
    }
    
    // 添加欢迎消息
    setTimeout(() => {
      addMessage({
        text: "👋 你好！我是Lee，信安专业AI安全助手，很高兴为你提供安全知识解答。请问有什么安全问题需要帮助？",
        isUser: false
      });
    }, 500);
  }, [user]);
  
  // 监听消息变化，自动滚动到底部，但不改变页面位置
  useEffect(() => {
    // 保存聊天历史
    if (user) {
      const userId = user.id;
      localStorage.setItem(`aiAssistantMessages_${userId}`, JSON.stringify(messages));
    }
    
    // 滚动到新消息，但不改变页面位置
    if (messages.length > 0) {
      // 只滚动消息容器内部，不影响整个页面
      const chatContainer = document.getElementById('chat-messages');
      if (chatContainer) {
        // 检查是否接近底部，如果是则滚动到底部
        const isNearBottom = chatContainer.scrollHeight - chatContainer.scrollTop - chatContainer.clientHeight < 100;
        if (isNearBottom) {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  }, [messages, user]);
  
  // 添加消息到聊天记录
  const addMessage = (messageData: { text: string; isUser: boolean; isCode?: boolean }) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageData.text,
      isUser: messageData.isUser,
      timestamp: new Date(),
      isCode: messageData.isCode
    };
    
    setMessages(prev => [...prev, newMessage]);
  };
  
  // 处理用户发送消息
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    // 检查每日使用次数
    if (!user?.isVIP && dailyUsage.questions >= dailyUsage.max) {
      toast.warning(`今日提问次数已达上限（${dailyUsage.max}次），请升级VIP获取无限提问权限`);
      return;
    }
    
    // 添加用户消息
    addMessage({ text: inputMessage, isUser: true });
    
    // 更新使用次数
    if (user) {
      const today = new Date().toDateString();
      const newUsage = { questions: dailyUsage.questions + 1 };
      setDailyUsage(prev => ({ ...prev, questions: prev.questions + 1 }));
      localStorage.setItem(`aiAssistantUsage_${user.id}_${today}`, JSON.stringify(newUsage));
    }
    
    // 清空输入框
    const userInput = inputMessage;
    setInputMessage("");
    
    // 模拟AI思考中
    setIsTyping(true);
    
    try {
      // 构建对话历史
      const conversationHistory = messages.slice(-10).map(msg => ({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.text
      }));
      
      // 调用智谱AI API获取回复
      const aiResponse = await callZhipuAPI(userInput, conversationHistory);
      
      // 添加AI回复
      addMessage({ 
        text: aiResponse, 
        isUser: false,
        isCode: aiResponse.includes("```")
      });
    } catch (error) {
      // 如果API调用失败，显示错误消息
      addMessage({ 
        text: "很抱歉，AI服务暂时不可用，请稍后再试。", 
        isUser: false
      });
      toast.error("AI服务请求失败，请稍后再试");
    } finally {
      // 无论成功失败，都需要设置isTyping为false
      setIsTyping(false);
    }
  };
  
  // 处理快捷问题点击
  const handleQuickQuestionClick = async (questionText: string) => {
    // 直接调用handleSendMessage处理快捷问题
    // 由于handleSendMessage已经包含了使用次数检查和API调用等逻辑，我们可以直接重用它
    setInputMessage(questionText);
    // 使用setTimeout确保inputMessage更新后再调用handleSendMessage
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };
  
  // 处理每日问题提交
  const handleQuestionSubmit = () => {
    if (!userAnswer) return;
    
    const isCorrect = userAnswer === todayQuestion.answer;
    setQuestionResult({
      correct: isCorrect,
      explanation: todayQuestion.explanation
    });
    setQuestionSubmitted(true);
    setDailyQuizAnswered(true);
    
    // 保存用户已回答今日问题
    localStorage.setItem('dailyQuizDate', new Date().toDateString());
    if (user) {
      localStorage.setItem('dailyQuizUserId', user.id);
    }
    
    // 如果答对，奖励2积分（一天限一次）
    if (isCorrect && user) {
      const today = new Date().toDateString();
      const lastPointsRewardDate = localStorage.getItem(`dailyQuizPointsReward_${user.id}`);
      
      // 检查今天是否已经获得过积分奖励
      if (lastPointsRewardDate !== today) {
        // 记录今天已获得奖励
        localStorage.setItem(`dailyQuizPointsReward_${user.id}`, today);
        
        // 更新用户积分
        const currentPoints = user.points || 0;
        updateUser({ points: currentPoints + 2 });
        
        // 显示积分奖励弹窗
        setShowPointsReward(true);
      } else {
        toast.info('今天已经获得过答题奖励了，明天再来吧！');
      }
    }
  };
  
  // 复制代码
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('代码已复制到剪贴板');
  };
  
  // 处理分享功能
  const handleShare = () => {
    // 模拟分享操作
    if (user) {
      // 增加2次提问次数
      const today = new Date().toDateString();
      setDailyUsage(prev => ({ 
        ...prev, 
        questions: prev.questions > 0 ? prev.questions - 2 : 0 
      }));
      
      // 更新本地存储
      localStorage.setItem(`aiAssistantUsage_${user.id}_${today}`, JSON.stringify({
        questions: dailyUsage.questions > 0 ? dailyUsage.questions - 2 : 0
      }));
      
      toast.success('分享成功！获得2次额外提问机会');
      setShowShareModal(false);
    }
  };
  
  // 渲染消息内容（支持代码高亮）
  const renderMessageContent = (message: Message) => {
    if (!message.isCode) {return <div className="whitespace-pre-wrap">{message.text}</div>;
    }
    
    // 简单的代码块处理
    const parts = message.text.split(/```([\s\S]*?)```/g);
    
    return (
      <div className="whitespace-pre-wrap">
        {parts.map((part, index) => {
          // 检查是否是代码块内容（奇数索引是代码）
          if (index % 2 === 1) {
            return (
              <div key={index} className="relative">
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg my-2 overflow-x-auto">
                  <code>{part}</code>
                </pre>
                <button 
                  onClick={() => copyToClipboard(part)}
                  className="absolute top-2 right-2 bg-gray-700 text-white p-1 rounded-md text-xs hover:bg-gray-600 transition-colors"
                >
                  <i className="fa-solid fa-copy"></i>
                </button>
              </div>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* 页面标题 */}
          <motion.div 
            className="mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-blue-900/30 dark:bg-blue-900/50 text-blue-400 dark:text-blue-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-robot text-2xl"></i>
            </div>
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              AI透透
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              专业的网络安全知识问答和代码生成助手
            </p>
          </motion.div>
          
          {/* 使用统计 */}
          {!user?.isVIP && (
            <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-gray-900' : 'bg-blue-50'} flex justify-between items-center`}>
              <div className="flex items-center">
                <i className="fa-solid fa-chart-line text-blue-500 mr-2"></i>
                <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                  今日已使用：{dailyUsage.questions}/{dailyUsage.max}次
                </span>
              </div>
              <Link to="/vip-subscribe">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors">
                  升级VIP
                </button>
              </Link>
            </div>
          )}
          
           <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
            {/* 聊天区域 */}
            <div className="lg:col-span-7">
              <div className={`p-1 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg h-[calc(100vh-400px)] flex flex-col`}>
                 {/* 聊天记录 */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-messages">
                  {messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] ${
                        message.isUser 
                          ? isDark ? 'bg-blue-900/50 text-blue-100' : 'bg-blue-500 text-white' 
                          : isDark ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-800'
                      } p-4 rounded-lg shadow-sm`}>
                        {renderMessageContent(message)}
                      </div>
                    </div>
                  ))}
                  
                  {/* 打字中提示 */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className={`max-w-[80%] ${isDark ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-800'} p-4 rounded-lg shadow-sm flex items-center`}>
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                        </div>
                        <span className="ml-2">AI正在思考...</span>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                
                  {/* 输入区域 - 在聊天框内部的底部 */}
                  <div className={`p-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'} w-full`}>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="请输入您的安全问题..."
                        disabled={(!user?.isVIP && dailyUsage.questions >= dailyUsage.max) || isTyping}
                        className={`flex-1 px-4 py-2 rounded-lg border ${
                          isDark 
                            ? 'bg-gray-800 border-gray-700 text-white' 
                            : 'bg-white border-gray-300 text-gray-700'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={(!inputMessage.trim()) || (!user?.isVIP && dailyUsage.questions >= dailyUsage.max) || isTyping}
                        className={`px-4 py-2 rounded-lg ${
                          isDark 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-700' 
                            : 'bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400'
                        } transition-colors`}
                      >
                        <i className="fa-solid fa-paper-plane"></i>
                      </button>
                    </div>
                  </div>
                  

              </div>
            </div>
            
             {/* 右侧快捷问题和广告 */}
            <div className="lg:col-span-3 space-y-6">
              {/* 快捷问题 */}
              <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}>
                <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                  <i className="fa-solid fa-question-circle text-blue-500 mr-2"></i>
                  快捷问题
                </h3>
                <div className="space-y-2">
                  {quickQuestions.slice(0, showMoreQuickQuestions ? quickQuestions.length : 5).map((question) => (
                    <button
                      key={question.id}
                      onClick={() => handleQuickQuestionClick(question.text)}
                      className={`w-full text-left p-3 rounded-lg ${
                        isDark 
                          ? 'bg-gray-800 hover:bg-gray-750 text-gray-300' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      } transition-colors flex flex-col`}
                    >
                      <span>{question.text}</span>
                      <span className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{question.category}</span>
                    </button>
                  ))}
                  
                  {/* 显示更多按钮 */}
                  {quickQuestions.length > 5 && (
                    <button
                      onClick={() => setShowMoreQuickQuestions(!showMoreQuickQuestions)}
                      className={`w-full p-2 rounded-lg text-center text-sm ${
                        isDark 
                          ? 'text-blue-400 hover:bg-blue-900/20' 
                          : 'text-blue-600 hover:bg-blue-50'
                      } transition-colors`}
                    >
                      {showMoreQuickQuestions ? '收起' : '显示更多'}
                    </button>
                  )}
                </div>
              </div>
              
              {/* 功能按钮 */}
              <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setShowScenarioModal(true)}
                    disabled={!user?.isVIP}
                    className={`p-3 rounded-lg ${
                      isDark 
                        ? user?.isVIP 
                          ? 'bg-purple-900/50 hover:bg-purple-900/70 text-purple-300' 
                          : 'bg-gray-800 text-gray-500' 
                        : user?.isVIP 
                          ? 'bg-purple-100 hover:bg-purple-200 text-purple-800' 
                          : 'bg-gray-100 text-gray-400'
                    } transition-colors flex flex-col items-center justify-center`}
                  >
                    <i className="fa-solid fa-vr-cardboard text-xl mb-2"></i>
                    <span className="text-sm">高级场景</span>
                  </button>
                  
                  <button
                    onClick={() => setShowHistoryModal(true)}
                    disabled={!user}
                    className={`p-3 rounded-lg ${
                      isDark 
                        ? user 
                          ? 'bg-blue-900/50 hover:bg-blue-900/70 text-blue-300' 
                          : 'bg-gray-800 text-gray-500' 
                        : user 
                          ? 'bg-blue-100 hover:bg-blue-200 text-blue-800' 
                          : 'bg-gray-100 text-gray-400'
                    } transition-colors flex flex-col items-center justify-center`}
                  >
                    <i className="fa-solid fa-history text-xl mb-2"></i>
                    <span className="text-sm">历史记录</span>
                  </button>
                  
                  <button
                    onClick={() => setShowShareModal(true)}
                    className={`p-3 rounded-lg ${
                      isDark 
                        ? 'bg-green-900/50 hover:bg-green-900/70 text-green-300' 
                        : 'bg-green-100 hover:bg-green-200 text-green-800'
                    } transition-colors flex flex-col items-center justify-center`}
                  >
                    <i className="fa-solid fa-share-alt text-xl mb-2"></i>
                    <span className="text-sm">分享领次数</span>
                  </button>
                  
                  <Link to="/vip-subscribe">
                    <button
                      className={`p-3 rounded-lg ${
                        isDark 
                          ? 'bg-yellow-900/50 hover:bg-yellow-900/70 text-yellow-300' 
                          : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800'
                      } transition-colors flex flex-col items-center justify-center`}
                    >
                      <i className="fa-solid fa-crown text-xl mb-2"></i>
                      <span className="text-sm">升级VIP</span>
                    </button>
                  </Link>
                </div>
              </div>
              
              {/* 广告 */}
              {showAdvertisement && (
                <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg border border-blue-500/20`}>
                  <div className="text-xs text-gray-500 mb-1 flex justify-between items-center">
                    <span>广告</span>
                    <button 
                      onClick={() => setShowAdvertisement(false)}
                      className="text-gray-400 hover:text-gray-500"
                    >
                      <i className="fa-solid fa-times"></i>
                    </button>
                  </div>
                  <div className="relative rounded-lg overflow-hidden h-44 mb-3">
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Cybersecurity%20training%20course%20ad%2C%20security%20certification%20program%2C%20professional%20education&sign=d2d33f9d97116f2a835a3bacbcbe6a81" 
                      alt="网络安全培训课程" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>网络安全认证培训</h4>
                  <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    考取行业认可的安全认证，提升职业竞争力
                  </p>
                  <a 
                    href="#" 
                    className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 flex items-center justify-center py-1.5 px-3 rounded-lg border border-blue-500/30 hover:bg-blue-500/10 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    了解详情
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      {/* 每日安全题目弹窗 */}
      {showQuestionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-graduation-cap text-blue-500 mr-2"></i>
                每日安全知识问答
              </h3>
              <button 
                onClick={() => setShowQuestionModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {todayQuestion && (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-blue-50'}`}>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {todayQuestion.question}
                  </p>
                </div>
                
                {!questionSubmitted ? (
                  <div className="space-y-2">
                    {todayQuestion.options.map((option: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setUserAnswer(option)}
                        className={`w-full text-left p-3 rounded-lg transition-colors flex items-center ${
                          userAnswer === option
                            ? isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-800'
                            : isDark ? 'bg-gray-800 hover:bg-gray-750 text-gray-300' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center border ${
                          userAnswer === option
                            ? isDark ? 'border-blue-400 bg-blue-900/50' : 'border-blue-500 bg-blue-500'
                            : isDark ? 'border-gray-700' : 'border-gray-300'
                        }`}>
                          {userAnswer === option && (
                            <div className={`w-2.5 h-2.5 rounded-full ${isDark ? 'bg-blue-400' : 'bg-white'}`}></div>
                          )}
                        </div>
                        {option}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className={`p-4 rounded-lg ${
                    questionResult?.correct 
                      ? isDark ? 'bg-green-900/30' : 'bg-green-50' 
                      : isDark ? 'bg-red-900/30' : 'bg-red-50'
                  } border ${
                    questionResult?.correct 
                      ? isDark ? 'border-green-900/50' : 'border-green-200' 
                      : isDark ? 'border-red-900/50' : 'border-red-200'
                  }`}>
                    <div className="flex items-center mb-2">
                      {questionResult?.correct ? (
                        <i className="fa-solid fa-check-circle text-green-500 mr-2"></i>
                      ) : (
                        <i className="fa-solid fa-times-circle text-red-500 mr-2"></i>
                      )}
                      <span className={`font-medium ${
                        questionResult?.correct 
                          ? isDark ? 'text-green-400' : 'text-green-700' 
                          : isDark ? 'text-red-400' : 'text-red-700'
                      }`}>
                        {questionResult?.correct ? '回答正确！' : '回答错误'}
                      </span>
                    </div>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {questionResult?.explanation}
                    </p>
                    {questionResult?.correct && !user?.isVIP && (
                      <div className="mt-3 p-3 rounded-lg bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/40 dark:to-yellow-900/40 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 text-sm flex items-start shadow-sm">
                        <i className="fa-solid fa-crown mt-0.5 mr-2 text-amber-500"></i>
                        <span className="font-medium">恭喜获得3小时VIP体验会员！每天仅限一次。</span>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="flex justify-end">
                  {!questionSubmitted ? (
                    <button
                      onClick={handleQuestionSubmit}
                      disabled={!userAnswer}
                      className={`px-4 py-2 rounded-lg ${
                        userAnswer
                          ? isDark 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                          : isDark 
                            ? 'bg-gray-700 text-gray-400' 
                            : 'bg-blue-200 text-blue-500 cursor-not-allowed'
                      } transition-colors`}
                    >
                      提交答案
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowQuestionModal(false)}
                      className={`px-4 py-2 rounded-lg ${
                        isDark 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      } transition-colors`}
                    >
                      关闭
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
      
      {/* 积分奖励弹窗 */}
      {showPointsReward && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <motion.div 
            className={`w-full max-w-sm p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg text-center`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-coins text-3xl text-white"></i>
              </div>
            </div>
            <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              🎉 恭喜回答正确！
            </h3>
            <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              获得 <span className="text-2xl font-bold text-yellow-500">2</span> 积分奖励
            </p>
            <button
              onClick={() => setShowPointsReward(false)}
              className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-medium"
            >
              太棒了！
            </button>
          </motion.div>
        </div>
      )}
      
      {/* 历史记录弹窗 */}
      {showHistoryModal && user && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg max-h-[80vh] flex flex-col`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-history text-blue-500 mr-2"></i>
                聊天历史记录
              </h3>
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-4">
              {messages.length > 0 ? (
                messages.map((message, index) => (
                  <div key={index} className={`p-3 rounded-lg ${
                    message.isUser 
                      ? isDark ? 'bg-blue-900/30 text-blue-200' : 'bg-blue-50 text-blue-800' 
                      : isDark ? 'bg-gray-800 text-gray-200' : 'bg-gray-50 text-gray-800'
                  }`}>
                    <div className="text-xs mb-1 opacity-70">
                      {message.isUser ? '我' : 'AI透透'} · {message.timestamp.toLocaleString()}
                    </div>
                    <div className="whitespace-pre-wrap">{message.text}</div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray-500">
                  暂无聊天记录
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  setMessages([]);
                  localStorage.removeItem(`aiAssistantMessages_${user.id}`);
                }}
                className={`px-4 py-2 rounded-lg ${
                  isDark 
                    ? 'bg-red-900/50 hover:bg-red-900/70 text-red-400' 
                    : 'bg-red-50 hover:bg-red-100 text-red-700'
                } transition-colors`}
              >
                <i className="fa-solid fa-trash-alt mr-2"></i>
                清空历史记录
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* 分享弹窗 */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-md p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-share-alt text-blue-500 mr-2"></i>
                分享获取额外提问次数
              </h3>
              <button 
                onClick={() => setShowShareModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <img 
                  src="https://lf-code-agent.coze.cn/obj/x-ai-cn/289812848642/attachment/qrcode_for_gh_d3fea3643ee7_258_20260324133717.jpg" 
                  alt="lee信安公众号二维码" 
                  className="w-48 h-48 object-contain"
                />
              </div>
              
              <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                扫描上方二维码，关注公众号并分享此页面到朋友圈，获得2次额外提问机会！
              </p>
              
              <div className="flex justify-center space-x-4 mb-6">
                <button 
                  className={`p-3 rounded-lg ${isDark ? 'bg-green-900/50 hover:bg-green-900/70 text-green-300' : 'bg-green-100 hover:bg-green-200 text-green-800'} transition-colors flex flex-col items-center justify-center w-20`}
                >
                  <i className="fa-brands fa-weixin text-xl mb-1"></i>
                  <span className="text-xs">微信</span>
                </button>
                
                <button 
                  className={`p-3 rounded-lg ${isDark ? 'bg-red-900/50 hover:bg-red-900/70 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-800'} transition-colors flex flex-col items-center justify-center w-20`}
                >
                  <i className="fa-brands fa-weibo text-xl mb-1"></i>
                  <span className="text-xs">微博</span>
                </button>
              </div>
              
              <button
                onClick={handleShare}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
              >
                已分享，领取奖励
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* 高级场景弹窗 */}
      {showScenarioModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className={`w-full max-w-2xl p-6 rounded-xl ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-lg`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}>
                <i className="fa-solid fa-vr-cardboard text-purple-500 mr-2"></i>
                高级安全场景
              </h3>
              <button 
                onClick={() => setShowScenarioModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
            {user?.isVIP ? (
              <div className="space-y-4">
                {securityScenarios.map((scenario) => (
                  <div key={scenario.id} className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-gray-50 hover:bg-gray-100'
                  } transition-colors cursor-pointer`}>
                    <h4 className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {scenario.name}
                    </h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {scenario.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mb-4">
                  <i className="fa-solid fa-crown text-yellow-500 text-4xl"></i>
                </div>
                <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  高级场景仅对VIP会员开放
                </h4>
                <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  升级VIP会员，解锁所有高级安全场景模拟训练
                </p>
                <Link to="/vip-subscribe">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    立即升级
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}