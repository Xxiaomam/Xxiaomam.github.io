import React from 'react';
import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";

// 定义工具分类接口
interface ToolCategory {
  id: string;
  name: string;
  icon: string;
}

// 定义工具接口
interface Tool {
  id: string;
  name: string;
  category: string;
  type: string;
  icon: string;
  description: string;
  price: string;
  priceType: 'free' | 'paid' | 'freemium';
  downloadUrl: string;
  colorClass: string;
}

export default function Tools() {
    const { isDark } = useTheme();
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    const sectionVariants = {
        hidden: {
            opacity: 0
        },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                duration: 0.5
            }
        }
    };

    const itemVariants = {
        hidden: {opacity: 0,
            y: 20
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    // 工具分类数据
    const categories: ToolCategory[] = [
        { id: "all", name: "所有工具", icon: "fa-tools" },
        { id: "network", name: "网络安全工具", icon: "fa-network-wired" },
        { id: "development", name: "开发安全工具", icon: "fa-code" },
        { id: "enterprise", name: "企业安全工具", icon: "fa-building" },
        { id: "personal", name: "个人安全工具", icon: "fa-user-shield" }
    ];

    // 工具数据 - 包含分类信息
    const tools: Tool[] = [
        {
            id: "1",
            name: "Nmap",
            category: "network",
            type: "网络扫描",
            icon: "fa-network-wired",
            description: "功能强大的网络扫描工具，用于发现网络上的主机和服务，进行端口扫描和操作系统识别。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://nmap.org/download.html",
            colorClass: "blue"
        },
        {
            id: "2",
            name: "Burp Suite",
            category: "network",
            type: "Web安全测试",
            icon: "fa-search",
            description: "专业的Web应用安全测试工具，集成了代理服务器、扫描器和其他工具，用于发现和利用Web应用漏洞。",
            price: "社区版免费",
            priceType: "freemium",
            downloadUrl: "https://portswigger.net/burp/communitydownload",
            colorClass: "purple"
        },
        {
            id: "3",
            name: "Metasploit",
            category: "network",
            type: "渗透测试",
            icon: "fa-virus",
            description: "流行的渗透测试框架，包含大量漏洞利用模块、负载生成器和辅助工具，用于安全评估和漏洞验证。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://www.metasploit.com/download",
            colorClass: "green"
        },
        {
            id: "4",
            name: "Wireshark",
            category: "network",
            type: "网络分析",
            icon: "fa-network-wired",
            description: "强大的网络协议分析器，用于捕获和分析网络数据包，帮助网络故障排除和安全分析。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://www.wireshark.org/download.html",
            colorClass: "orange"
        },
        {
            id: "5",
            name: "Hashcat",
            category: "development",
            type: "密码破解",
            icon: "fa-key",
            description: "高性能密码恢复工具，支持多种哈希算法和攻击模式，用于安全测试和密码强度评估。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://hashcat.net/hashcat/",
            colorClass: "red"
        },
        {
            id: "6",
            name: "OWASP ZAP",
            category: "development",
            type: "Web安全扫描",
            icon: "fa-shield-alt",
            description: "开源的Web应用安全扫描工具，用于自动检测Web应用程序中的安全漏洞，适合开发人员和测试人员使用。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://www.zaproxy.org/download/",
            colorClass: "indigo"
        },
        {
            id: "7",
            name: "Snort",
            category: "enterprise",
            type: "入侵检测",
            icon: "fa-shield-alt",
            description: "开源的网络入侵检测系统，能够实时监控网络流量并检测潜在的威胁和攻击。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://www.snort.org/downloads",
            colorClass: "yellow"
        },
        {
            id: "8",
            name: "GnuPG",
            category: "personal",
            type: "加密工具",
            icon: "fa-key",
            description: "开源的加密软件，用于加密和签名数据，提供安全的通信和数据存储解决方案。",
            price: "免费",
            priceType: "free",
            downloadUrl: "https://gnupg.org/download/index.html",
            colorClass: "teal"
        },
        {
            id: "9",
            name: "1Password",
            category: "personal",
            type: "密码管理",
            icon: "fa-lock",
            description: "强大的密码管理器，帮助用户安全存储和管理各种密码和敏感信息。",
            price: "付费",
            priceType: "paid",
            downloadUrl: "https://1password.com/downloads/",
            colorClass: "blue"
        }
    ];

    // 过滤工具列表
    const filteredTools = useMemo(() => {
        if (selectedCategory === "all") {
            return tools;
        }
        return tools.filter(tool => tool.category === selectedCategory);
    }, [selectedCategory, tools]);

    // 获取颜色类
    const getColorClass = (color: string, isBackground: boolean = false): string => {
        const baseClasses = isDark 
            ? {
                blue: 'bg-blue-900/30 text-blue-400',
                purple: 'bg-purple-900/30 text-purple-400',
                green: 'bg-green-900/30 text-green-400',
                orange: 'bg-orange-900/30 text-orange-400',
                red: 'bg-red-900/30 text-red-400',
                indigo: 'bg-indigo-900/30 text-indigo-400',
                yellow: 'bg-yellow-900/30 text-yellow-400',
                teal: 'bg-teal-900/30 text-teal-400'
            }
            : {
                blue: 'bg-blue-100 text-blue-600',
                purple: 'bg-purple-100 text-purple-600',
                green: 'bg-green-100 text-green-600',
                orange: 'bg-orange-100 text-orange-600',
                red: 'bg-red-100 text-red-600',
                indigo: 'bg-indigo-100 text-indigo-600',
                yellow: 'bg-yellow-100 text-yellow-600',
                teal: 'bg-teal-100 text-teal-600'
            };

        const textClasses = {
            blue: 'text-blue-600 dark:text-blue-400',
            purple: 'text-purple-600 dark:text-purple-400',
            green: 'text-green-600 dark:text-green-400',
            orange: 'text-orange-600 dark:text-orange-400',
            red: 'text-red-600 dark:text-red-400',
            indigo: 'text-indigo-600 dark:text-indigo-400',
            yellow: 'text-yellow-600 dark:text-yellow-400',
            teal: 'text-teal-600 dark:text-teal-400'
        };

        return isBackground ? baseClasses[color as keyof typeof baseClasses] : textClasses[color as keyof typeof textClasses];
    };

    // 获取价格图标和样式
    const getPriceInfo = (priceType: string) => {
        switch(priceType) {
            case 'free':
                return { 
                    icon: 'fa-download', 
                    text: '开源免费',
                    className: 'text-green-600 dark:text-green-400'
                };
            case 'freemium':
                return { 
                    icon: 'fa-dollar-sign', 
                    text: '社区版免费',
                    className: 'text-blue-600 dark:text-blue-400'
                };
            case 'paid':
                return { 
                    icon: 'fa-dollar-sign', 
                    text: '付费软件',
                    className: 'text-purple-600 dark:text-purple-400'
                };
            default:
                return { 
                    icon: 'fa-info', 
                    text: '了解更多',
                    className: 'text-gray-600 dark:text-gray-400'
                };
        }
    };

    return (
        <div className={`min-h-screen flex flex-col ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
            <Header />
            <main className="flex-1 py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mb-12 text-center"
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}>
                        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                            <i className="fa-solid fa-tools text-blue-600 dark:text-blue-400 mr-2"></i>工具库
                        </h1>
                        <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                            探索我们精选的网络安全工具，包括漏洞扫描器、渗透测试框架和安全监控软件
                        </p>
                    </motion.div>

                    {/* 分类筛选 */}
                    <div className="mb-8 flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center ${
                                    selectedCategory === category.id
                                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                                        : isDark
                                        ? "bg-gray-800 hover:bg-gray-750 text-white"
                                        : "bg-white hover:bg-gray-50 text-gray-800 shadow-sm"
                                }`}
                            >
                                <i className={`fa-solid ${category.icon} mr-2`}></i>
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* 工具列表 */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        variants={sectionVariants}
                        initial="hidden"
                        animate="visible">
                        {filteredTools.map((tool) => (
                            <motion.div
                                key={tool.id}
                                variants={itemVariants}
                                className={`p-6 rounded-xl ${isDark ? "bg-gray-900 hover:bg-gray-850" : "bg-white hover:bg-gray-50"} shadow-md transition-all duration-300 hover:shadow-lg`}
                                whileHover={{
                                    y: -5
                                }}>
                                <div
                                    className={`w-12 h-12 rounded-lg ${getColorClass(tool.colorClass, true)} flex items-center justify-center mb-4`}>
                                    <i className={`fa-solid ${tool.icon} text-xl`}></i>
                                </div>
                                <h3
                                    className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                                    {tool.name}
                                </h3>
                                <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                    {tool.description}
                                </p>
                                <div
                                    className={`text-xs mb-3 px-2 py-1 rounded inline-block ${getColorClass(tool.colorClass, true)}`}>
                                    {tool.type}
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                        <i className={`fa-solid ${getPriceInfo(tool.priceType).icon} mr-1`}></i>
                                        {tool.price}
                                    </span>
                                    <a
                                        href={tool.downloadUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`inline-flex items-center ${getColorClass(tool.colorClass)} font-medium hover:underline`}>
                                        获取
                                        <i className="fa-solid fa-arrow-right ml-2"></i>
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* 空状态提示 */}
                    {filteredTools.length === 0 && (
                        <div className="text-center py-16">
                            <div className={`inline-block p-6 rounded-full ${isDark ? "bg-gray-800" : "bg-gray-100"} mb-4`}>
                                <i className="fa-solid fa-tools text-3xl text-gray-500"></i>
                            </div>
                            <h3 className={`text-xl font-medium mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                                暂无工具
                            </h3>
                            <p className={`${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                当前分类下暂无工具，请尝试选择其他分类
                            </p>
                            <button
                                onClick={() => setSelectedCategory("all")}
                                className={`mt-4 px-4 py-2 rounded-lg font-medium transition-colors ${
                                    isDark
                                        ? "bg-gray-800 hover:bg-gray-750 text-white"
                                        : "bg-blue-100 hover:bg-blue-200 text-blue-800 shadow-sm"
                                }`}
                            >
                                查看所有工具
                            </button>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}