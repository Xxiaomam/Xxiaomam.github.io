import React from 'react';
// 定义招聘岗位接口
export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  requirements: string[];
  description: string;
  postDate: string;
  type: string;
  experience: string;
  education: string;
  email: string;
  isVIP?: boolean;
}

// 模拟招聘数据
export const jobPostings: JobPosting[] = [
  {
    id: "1",
    title: "高级网络安全工程师",
    company: "安全科技有限公司",
    location: "北京 · 朝阳区",
    salary: "25K-40K·14薪",
    type: "全职",
    experience: "3-5年",
    education: "本科及以上",
    email: "hr@securitytech.com",
    requirements: [
      "计算机相关专业本科及以上学历，3年以上网络安全相关工作经验",
      "熟悉常见的网络安全技术，如渗透测试、漏洞挖掘、安全加固等",
      "具备较强的安全分析和解决问题的能力",
      "良好的沟通能力和团队协作精神"
    ],
    description: "负责公司网络安全体系的建设和维护，进行安全漏洞扫描和渗透测试，提供安全解决方案和技术支持。",
    postDate: "2026-03-23",
    isVIP: false
  },
  {
    id: "2",
    title: "安全研究员",
    company: "网络安全研究院",
    location: "上海 · 浦东新区",
    salary: "20K-35K·15薪",
    type: "全职",
    experience: "1-3年",
    education: "硕士及以上",
    email: "recruit@cybersecurityinstitute.com",
    requirements: [
      "计算机、网络安全相关专业硕士及以上学历",
      "熟悉常见的网络攻击技术和防御方法",
      "具备安全研究能力，有漏洞挖掘经验者优先",
      "良好的英文阅读能力和文档撰写能力"
    ],
    description: "开展网络安全前沿技术研究，挖掘安全漏洞并提供修复方案，参与安全标准制定和安全产品设计。",
    postDate: "2026-03-21",
    isVIP: true
  },
  {
    id: "3",
    title: "安全产品经理",
    company: "科技防护有限公司",
    location: "深圳 · 南山区",
    salary: "20K-30K·13薪",
    type: "全职",
    experience: "2-4年",
    education: "本科及以上",
    email: "jobs@techdefense.com",
    requirements: [
      "计算机、信息安全相关专业本科及以上学历",
      "2年以上安全产品或安全服务相关工作经验",
      "具备良好的产品规划和需求分析能力",
      "优秀的沟通协调能力和项目管理能力"
    ],
    description: "负责安全产品的规划和设计，制定产品路线图，协调研发、测试等团队完成产品开发和上线。",
    postDate: "2026-03-19",
    isVIP: false
  },
  {
    id: "4",
    title: "渗透测试工程师",
    company: "信息安全服务有限公司",
    location: "广州 · 天河区",
    salary: "18K-28K·13薪",
    type: "全职",
    experience: "2-5年",
    education: "本科及以上",
    email: "careers@infosecservice.com",
    requirements: [
      "熟悉常见的Web安全漏洞和渗透测试方法",
      "具备独立进行渗透测试的能力，有相关证书者优先",
      "了解主流的安全工具和渗透测试平台",
      "良好的报告撰写和表达能力"
    ],
    description: "为客户提供专业的渗透测试服务，发现系统安全漏洞并提供修复建议，编写详细的测试报告。",
    postDate: "2026-03-18",
    isVIP: false
  },
  {
    id: "5",
    title: "安全运维工程师",
    company: "互联网科技有限公司",
    location: "杭州 · 西湖区",
    salary: "15K-25K·14薪",
    type: "全职",
    experience: "2-4年",
    education: "本科及以上",
    email: "hr@internettech.com",
    requirements: [
      "熟悉Linux系统和网络基础，了解常见的安全协议和技术",
      "有安全运维或安全监控经验，熟悉常见的安全工具",
      "具备一定的应急响应能力，能够处理常见的安全事件",
      "良好的沟通能力和团队合作精神"
    ],
    description: "负责公司网络和系统的安全运维，监控网络安全状况，处理安全事件，进行安全加固和优化。",
    postDate: "2026-03-17",
    isVIP: false
  }
];