import React from 'react';
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "@/contexts/authContext";
import { toast } from "sonner";

// 智谱AI API配置
const ZHIPU_API_KEY = "0f738193253345feaec4b07a9cdf0a94.50iWEtQW8JlIJTKB";
const ZHIPU_API_URL = "https://open.bigmodel.cn/api/paas/v4/chat/completions";
const ZHIPU_MODEL = "glm-4-flash";

// 书籍摘要结果
interface BookSummaryResult {
  title: string;
  author: string;
  coreConcepts: string[];
  keyPoints: string[];
  practicalTips: string[];
  quotes: string[];
  conclusion: string;
}

export default function BookSummary() {
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useContext(AuthContext);
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [summaryResult, setSummaryResult] = useState<BookSummaryResult | null>(null);
  const [dailyUsage, setDailyUsage] = useState({ usage: 0, max: 5 });
  const [history, setHistory] = useState<{ bookName: string; date: string }[]>([]);

  // 加载用户的每日使用情况
  useEffect(() => {
    if (user) {
      const userId = user.id;
      const today = new Date().toDateString();
      const savedUsage = localStorage.getItem(`bookSummaryUsage_${userId}_${today}`);
      
      if (savedUsage) {
        const usageData = JSON.parse(savedUsage);
        setDailyUsage({
          usage: usageData.usage || 0,
          max: user.isVIP ? Infinity : 5
        });
      } else {
        setDailyUsage({
          usage: 0,
          max: user.isVIP ? Infinity : 5
        });
      }

      // 加载历史记录
      const savedHistory = localStorage.getItem(`bookSummaryHistory_${userId}`);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    }
  }, [user]);

  // 生成书籍摘要
  const generateSummary = async () => {
    if (!isAuthenticated) {
      toast.warning("请先登录后使用书籍提炼功能");
      return;
    }

    if (!bookName.trim()) {
      toast.warning("请输入书籍名称");
      return;
    }

    // 检查每日使用次数
    if (!user?.isVIP && dailyUsage.usage >= dailyUsage.max) {
      toast.warning(`今日使用次数已达上限（${dailyUsage.max}次），请升级VIP获取无限次使用权限`);
      return;
    }

    setIsGenerating(true);
    setSummaryResult(null);

    try {
      const prompt = `请为以下书籍生成一份详细的知识提炼和读书笔记，包括核心概念、关键要点、实践建议和经典语录。

书籍名称：${bookName}
${author ? `作者：${author}` : ''}

请严格按照以下JSON格式输出：
{
  "title": "书籍名称",
  "author": "作者名",
  "coreConcepts": ["核心概念1", "核心概念2", "核心概念3"],
  "keyPoints": ["关键要点1", "关键要点2", "关键要点3", "关键要点4", "关键要点5"],
  "practicalTips": ["实践建议1", "实践建议2", "实践建议3"],
  "quotes": ["经典语录1", "经典语录2", "经典语录3"],
  "conclusion": "总结与感悟"
}`;

      const response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ZHIPU_API_KEY}`
        },
        body: JSON.stringify({
          model: ZHIPU_MODEL,
          messages: [
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          top_p: 0.9,
          max_tokens: 4000
        })
      });

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // 解析JSON
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        const result: BookSummaryResult = {
          title: parsed.title || bookName,
          author: parsed.author || author || "未知",
          coreConcepts: parsed.coreConcepts || [],
          keyPoints: parsed.keyPoints || [],
          practicalTips: parsed.practicalTips || [],
          quotes: parsed.quotes || [],
          conclusion: parsed.conclusion || ""
        };
        setSummaryResult(result);

        // 更新使用次数
        if (user) {
          const today = new Date().toDateString();
          const newUsage = { usage: dailyUsage.usage + 1 };
          setDailyUsage(prev => ({ ...prev, usage: prev.usage + 1 }));
          localStorage.setItem(`bookSummaryUsage_${user.id}_${today}`, JSON.stringify(newUsage));

          // 更新历史记录
          const newHistory = [
            { bookName, date: new Date().toLocaleString() },
            ...history.slice(0, 9)
          ];
          setHistory(newHistory);
          localStorage.setItem(`bookSummaryHistory_${user.id}`, JSON.stringify(newHistory));
        }

        toast.success("书籍提炼完成");
      } else {
        throw new Error("解析结果失败");
      }
    } catch (error) {
      console.error("生成书籍摘要失败:", error);
      toast.error("生成失败，请稍后重试");
    } finally {
      setIsGenerating(false);
    }
  };

  // 复制内容
  const copySummary = () => {
    if (!summaryResult) return;

    const text = `
《${summaryResult.title}》知识提炼
作者：${summaryResult.author}

【核心概念】
${summaryResult.coreConcepts.map((c, i) => `${i + 1}. ${c}`).join('\n')}

【关键要点】
${summaryResult.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

【实践建议】
${summaryResult.practicalTips.map((t, i) => `${i + 1}. ${t}`).join('\n')}

【经典语录】
${summaryResult.quotes.map((q, i) => `${i + 1}. ${q}`).join('\n')}

【总结与感悟】
${summaryResult.conclusion}
    `.trim();

    navigator.clipboard.writeText(text)
      .then(() => toast.success("内容已复制到剪贴板"))
      .catch(() => toast.error("复制失败"));
  };

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* 页面标题 */}
          <div className="text-center mb-8">
            <h1 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              📚 书籍提炼
            </h1>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              输入书籍名称，AI帮你提炼核心知识，快速掌握书籍精髓
            </p>
            {user && (
              <div className={`mt-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                今日已使用 {dailyUsage.usage} 次
                {!user.isVIP && ` / 限额 ${dailyUsage.max} 次`}
                {user.isVIP && <span className="text-yellow-500 ml-2">VIP无限次</span>}
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <div className={`rounded-xl p-6 mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  书籍名称 *
                </label>
                <input
                  type="text"
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                  placeholder="请输入书籍名称，如：深入理解计算机系统"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  作者（选填）
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="请输入作者名称"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>

            <button
              onClick={generateSummary}
              disabled={isGenerating || !bookName.trim()}
              className={`w-full py-3 rounded-lg font-medium transition-all ${
                isGenerating || !bookName.trim()
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  正在提炼中...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                  开始提炼
                </span>
              )}
            </button>
          </div>

          {/* 结果展示区域 */}
          {summaryResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl p-6 mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  《{summaryResult.title}》知识提炼
                </h2>
                <button
                  onClick={copySummary}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors"
                >
                  <i className="fa-solid fa-copy mr-2"></i>复制
                </button>
              </div>

              <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                作者：{summaryResult.author}
              </p>

              {/* 核心概念 */}
              {summaryResult.coreConcepts.length > 0 && (
                <div className="mb-6">
                  <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    💡 核心概念
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {summaryResult.coreConcepts.map((concept, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg ${isDark ? 'bg-blue-900/30 border border-blue-700' : 'bg-blue-50 border border-blue-200'}`}
                      >
                        <span className={isDark ? 'text-blue-300' : 'text-blue-700'}>{concept}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 关键要点 */}
              {summaryResult.keyPoints.length > 0 && (
                <div className="mb-6">
                  <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                    📌 关键要点
                  </h3>
                  <ul className="space-y-2">
                    {summaryResult.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className={`flex items-start ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        <span className="text-green-500 mr-2">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 实践建议 */}
              {summaryResult.practicalTips.length > 0 && (
                <div className="mb-6">
                  <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>
                    🛠️ 实践建议
                  </h3>
                  <ul className="space-y-2">
                    {summaryResult.practicalTips.map((tip, index) => (
                      <li
                        key={index}
                        className={`flex items-start ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        <span className="text-orange-500 mr-2">→</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 经典语录 */}
              {summaryResult.quotes.length > 0 && (
                <div className="mb-6">
                  <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                    ✨ 经典语录
                  </h3>
                  <div className="space-y-3">
                    {summaryResult.quotes.map((quote, index) => (
                      <blockquote
                        key={index}
                        className={`pl-4 border-l-4 ${isDark ? 'border-purple-500 bg-purple-900/20' : 'border-purple-400 bg-purple-50'} py-2 pr-4 rounded-r`}
                      >
                        <p className={`italic ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>"{quote}"</p>
                      </blockquote>
                    ))}
                  </div>
                </div>
              )}

              {/* 总结与感悟 */}
              {summaryResult.conclusion && (
                <div>
                  <h3 className={`text-lg font-semibold mb-3 ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                    📝 总结与感悟
                  </h3>
                  <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {summaryResult.conclusion}
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* 历史记录 */}
          {history.length > 0 && (
            <div className={`rounded-xl p-6 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                📋 最近提炼记录
              </h3>
              <div className="space-y-2">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center p-3 rounded-lg ${
                      isDark ? 'bg-gray-700' : 'bg-gray-50'
                    }`}
                  >
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                      《{item.bookName}》
                    </span>
                    <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
