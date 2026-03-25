// 网安资质考试题库
// 每个等级各50道题目

export interface ExamQuestion {
  id: string;
  levelId: number;
  question: string;
  options: string[];
  correctAnswers: number[]; // 正确答案的索引数组（多选题有多个）
  explanation: string;
  isMultipleChoice: boolean;
}

export const examQuestions: ExamQuestion[] = [
  // ==================== 等级1：安全小白 (50题) ====================
  {
    id: "l1q1",
    levelId: 1,
    question: "以下哪种密码最安全？",
    options: ["password123", "admin@2023", "C0mp!3xP@ssw0rd!2023", "12345678"],
    correctAnswers: [2],
    explanation: "强密码应包含大小写字母、数字和特殊字符，长度至少8位",
    isMultipleChoice: false
  },
  {
    id: "l1q2",
    levelId: 1,
    question: "什么是钓鱼攻击？",
    options: [
      "通过电子邮件欺骗用户提供敏感信息",
      "使用钓鱼竿捕获网络数据",
      "一种物理攻击方式",
      "通过伪造网站诱导用户输入敏感信息"
    ],
    correctAnswers: [0, 3],
    explanation: "钓鱼攻击通常通过欺骗性的电子邮件或伪造网站诱导用户泄露敏感信息",
    isMultipleChoice: true
  },
  {
    id: "l1q3",
    levelId: 1,
    question: "以下哪项是恶意软件的常见类型？",
    options: ["病毒", "木马", "蠕虫", "以上都是"],
    correctAnswers: [3],
    explanation: "病毒、木马、蠕虫都是常见的恶意软件类型",
    isMultipleChoice: false
  },
  {
    id: "l1q4",
    levelId: 1,
    question: "什么是社会工程学攻击？",
    options: [
      "利用技术漏洞攻击系统",
      "通过欺骗手段获取信息",
      "攻击社会网络平台",
      "编写恶意程序"
    ],
    correctAnswers: [1],
    explanation: "社会工程学攻击是通过心理操纵和欺骗手段获取敏感信息",
    isMultipleChoice: false
  },
  {
    id: "l1q5",
    levelId: 1,
    question: "以下哪些是强密码的特征？",
    options: ["长度超过8位", "包含大小写字母", "包含数字和特殊字符", "使用生日或姓名"],
    correctAnswers: [0, 1, 2],
    explanation: "强密码应足够长，包含多种字符类型，不应包含个人信息",
    isMultipleChoice: true
  },
  {
    id: "l1q6",
    levelId: 1,
    question: "收到可疑邮件时，正确的做法是？",
    options: [
      "立即点击链接查看内容",
      "回复邮件询问发送者",
      "不点击链接，直接删除或报告",
      "转发给同事查看"
    ],
    correctAnswers: [2],
    explanation: "可疑邮件可能包含钓鱼链接或恶意附件，不应点击或转发",
    isMultipleChoice: false
  },
  {
    id: "l1q7",
    levelId: 1,
    question: "什么是双因素认证(2FA)？",
    options: [
      "使用两个不同的密码",
      "同时使用密码和手机验证码登录",
      "使用两台设备登录",
      "登录两次"
    ],
    correctAnswers: [1],
    explanation: "双因素认证需要同时使用密码和另一种验证方式（如手机验证码）",
    isMultipleChoice: false
  },
  {
    id: "l1q8",
    levelId: 1,
    question: "以下哪些是保护个人信息的好习惯？",
    options: [
      "定期更换密码",
      "不在公共WiFi上进行敏感操作",
      "在社交媒体公开个人信息",
      "使用相同的密码注册所有网站"
    ],
    correctAnswers: [0, 1],
    explanation: "定期更换密码和避免在公共网络进行敏感操作是保护信息安全的好习惯",
    isMultipleChoice: true
  },
  {
    id: "l1q9",
    levelId: 1,
    question: "什么是勒索软件？",
    options: [
      "一种加密用户文件并索要赎金的恶意软件",
      "一种杀毒软件",
      "一种合法的商业软件",
      "一种操作系统"
    ],
    correctAnswers: [0],
    explanation: "勒索软件会加密用户的文件，要求支付赎金才能解密",
    isMultipleChoice: false
  },
  {
    id: "l1q10",
    levelId: 1,
    question: "公共WiFi存在的安全风险包括？",
    options: [
      "数据被窃听",
      "连接到虚假热点",
      "网络速度慢",
      "流量费用高"
    ],
    correctAnswers: [0, 1],
    explanation: "公共WiFi可能被攻击者监听或设置为钓鱼热点",
    isMultipleChoice: true
  },
  {
    id: "l1q11",
    levelId: 1,
    question: "什么是木马程序？",
    options: [
      "一种伪装成合法软件的恶意程序",
      "一种杀毒软件",
      "一种游戏程序",
      "一种操作系统"
    ],
    correctAnswers: [0],
    explanation: "木马程序伪装成正常软件，实际具有恶意功能",
    isMultipleChoice: false
  },
  {
    id: "l1q12",
    levelId: 1,
    question: "以下哪些是识别钓鱼网站的方法？",
    options: [
      "检查URL是否正确",
      "查看网站是否有HTTPS证书",
      "注意网站内容是否有错别字",
      "网站界面是否美观"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "钓鱼网站通常URL异常、证书有问题或内容有错误",
    isMultipleChoice: true
  },
  {
    id: "l1q13",
    levelId: 1,
    question: "什么是零日漏洞？",
    options: [
      "已经被修复的漏洞",
      "公开后立即被利用的漏洞",
      "没有危险的漏洞",
      "软件开发者故意留下的后门"
    ],
    correctAnswers: [1],
    explanation: "零日漏洞是指被发现后立即被利用，厂商还没有时间修复的漏洞",
    isMultipleChoice: false
  },
  {
    id: "l1q14",
    levelId: 1,
    question: "操作系统的安全更新应该？",
    options: [
      "忽略不管",
      "定期安装",
      "等别人安装后再说",
      "卸载系统"
    ],
    correctAnswers: [1],
    explanation: "安全更新通常修复已知漏洞，应及时安装",
    isMultipleChoice: false
  },
  {
    id: "l1q15",
    levelId: 1,
    question: "以下哪些行为可能导致信息泄露？",
    options: [
      "在公共场所大声讨论敏感信息",
      "将密码写在便签纸上",
      "使用复杂的密码",
      "定期更新软件"
    ],
    correctAnswers: [0, 1],
    explanation: "在公共场所讨论敏感信息和记录密码都可能导致信息泄露",
    isMultipleChoice: true
  },
  {
    id: "l1q16",
    levelId: 1,
    question: "什么是网络钓鱼？",
    options: [
      "使用鱼竿捕获数据",
      "通过伪造邮件或网站骗取信息",
      "攻击网络设备",
      "编写钓鱼软件"
    ],
    correctAnswers: [1],
    explanation: "网络钓鱼是通过伪造邮件或网站欺骗用户泄露敏感信息",
    isMultipleChoice: false
  },
  {
    id: "l1q17",
    levelId: 1,
    question: "什么是DDoS攻击？",
    options: [
      "单台计算机发起的攻击",
      "分布式拒绝服务攻击",
      "一种病毒",
      "一种防火墙"
    ],
    correctAnswers: [1],
    explanation: "DDoS是分布式拒绝服务攻击，通过大量请求使目标服务不可用",
    isMultipleChoice: false
  },
  {
    id: "l1q18",
    levelId: 1,
    question: "以下哪些是安全的上网习惯？",
    options: [
      "使用HTTPS网站",
      "定期清理浏览器缓存",
      "点击所有弹窗广告",
      "下载来源不明的软件"
    ],
    correctAnswers: [0, 1],
    explanation: "使用HTTPS和清理缓存是良好的安全习惯",
    isMultipleChoice: true
  },
  {
    id: "l1q19",
    levelId: 1,
    question: "什么是防火墙？",
    options: [
      "一种硬件设备",
      "一种网络安全系统",
      "一种杀毒软件",
      "一种浏览器"
    ],
    correctAnswers: [1],
    explanation: "防火墙是一种网络安全系统，用于控制进出网络的数据流",
    isMultipleChoice: false
  },
  {
    id: "l1q20",
    levelId: 1,
    question: "发现电脑中毒后应该怎么做？",
    options: [
      "立即断网",
      "运行杀毒软件扫描",
      "继续使用电脑",
      "格式化硬盘"
    ],
    correctAnswers: [0, 1],
    explanation: "发现中毒后应断网防止扩散，然后使用杀毒软件清理",
    isMultipleChoice: true
  },
  {
    id: "l1q21",
    levelId: 1,
    question: "什么是弱口令？",
    options: [
      "容易被猜测或破解的密码",
      "长度较短的密码",
      "不带特殊字符的密码",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "弱口令包括容易被猜测、长度短、字符单一等多种情况",
    isMultipleChoice: false
  },
  {
    id: "l1q22",
    levelId: 1,
    question: "以下哪些属于个人信息保护措施？",
    options: [
      "不在社交平台公开敏感信息",
      "设置隐私权限",
      "使用强密码",
      "随意授权APP权限"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "保护个人信息需要多方面注意，包括谨慎公开、设置隐私和使用强密码",
    isMultipleChoice: true
  },
  {
    id: "l1q23",
    levelId: 1,
    question: "什么是计算机病毒？",
    options: [
      "一种能够自我复制和传播的恶意程序",
      "一种硬件故障",
      "一种网络协议",
      "一种合法软件"
    ],
    correctAnswers: [0],
    explanation: "计算机病毒是一种能够自我复制并感染其他程序的恶意代码",
    isMultipleChoice: false
  },
  {
    id: "l1q24",
    levelId: 1,
    question: "使用手机时应该注意哪些安全问题？",
    options: [
      "不随意扫描二维码",
      "不下载来源不明的APP",
      "设置锁屏密码",
      "随意连接公共WiFi"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "手机安全需要注意二维码、APP来源、锁屏等多个方面",
    isMultipleChoice: true
  },
  {
    id: "l1q25",
    levelId: 1,
    question: "什么是密码管理器？",
    options: [
      "一种帮助管理和生成强密码的工具",
      "一种杀毒软件",
      "一种浏览器",
      "一种操作系统"
    ],
    correctAnswers: [0],
    explanation: "密码管理器可以帮助用户安全地存储和管理多个密码",
    isMultipleChoice: false
  },
  {
    id: "l1q26",
    levelId: 1,
    question: "什么是蠕虫病毒？",
    options: [
      "一种需要宿主程序的病毒",
      "一种能够自我传播的独立程序",
      "一种杀毒软件",
      "一种硬件设备"
    ],
    correctAnswers: [1],
    explanation: "蠕虫是能够自我复制和传播的独立恶意程序，不需要宿主",
    isMultipleChoice: false
  },
  {
    id: "l1q27",
    levelId: 1,
    question: "以下哪些是保护账户安全的好习惯？",
    options: [
      "启用双因素认证",
      "不同网站使用不同密码",
      "定期检查账户活动记录",
      "将密码告诉亲友"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "启用2FA、使用不同密码、检查账户活动都是保护账户的好习惯",
    isMultipleChoice: true
  },
  {
    id: "l1q28",
    levelId: 1,
    question: "什么是僵尸网络？",
    options: [
      "一种网络游戏",
      "被黑客控制的大量计算机集合",
      "一种杀毒软件",
      "一种网络协议"
    ],
    correctAnswers: [1],
    explanation: "僵尸网络是被恶意软件感染并受黑客远程控制的大量计算机",
    isMultipleChoice: false
  },
  {
    id: "l1q29",
    levelId: 1,
    question: "收到银行发来的短信要求点击链接验证账户，应该？",
    options: [
      "立即点击链接",
      "拨打银行官方电话核实",
      "回复短信询问",
      "转发给朋友"
    ],
    correctAnswers: [1],
    explanation: "收到此类短信应通过官方渠道核实，不要点击不明链接",
    isMultipleChoice: false
  },
  {
    id: "l1q30",
    levelId: 1,
    question: "以下哪些是常见的网络诈骗手段？",
    options: [
      "冒充公检法诈骗",
      "中奖诈骗",
      "刷单诈骗",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "这些都是常见的网络诈骗手段，需要提高警惕",
    isMultipleChoice: false
  },
  {
    id: "l1q31",
    levelId: 1,
    question: "什么是HTTPS？",
    options: [
      "一种加密的HTTP协议",
      "一种编程语言",
      "一种操作系统",
      "一种杀毒软件"
    ],
    correctAnswers: [0],
    explanation: "HTTPS是HTTP的安全版本，通过SSL/TLS加密传输数据",
    isMultipleChoice: false
  },
  {
    id: "l1q32",
    levelId: 1,
    question: "以下哪些是识别诈骗电话的方法？",
    options: [
      "对方要求转账汇款",
      "对方声称是官方但语气急促",
      "对方要求提供银行卡密码",
      "对方声音好听"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "要求转账、冒充官方急迫催促、索要密码都是诈骗电话特征",
    isMultipleChoice: true
  },
  {
    id: "l1q33",
    levelId: 1,
    question: "什么是恶意链接？",
    options: [
      "指向恶意网站的链接",
      "被缩短的链接",
      "图片链接",
      "视频链接"
    ],
    correctAnswers: [0],
    explanation: "恶意链接指向钓鱼网站或含有恶意代码的网站",
    isMultipleChoice: false
  },
  {
    id: "l1q34",
    levelId: 1,
    question: "如何安全地处理废弃的电子设备？",
    options: [
      "直接扔掉",
      "格式化或擦除数据后再处理",
      "卖给二手回收商",
      "送给陌生人"
    ],
    correctAnswers: [1],
    explanation: "废弃设备应彻底清除个人数据后再处理",
    isMultipleChoice: false
  },
  {
    id: "l1q35",
    levelId: 1,
    question: "以下哪些是安全的文件下载习惯？",
    options: [
      "只从官方网站下载",
      "下载前查看用户评价",
      "下载后扫描病毒",
      "下载破解版软件"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "安全下载需要选择可信来源、查看评价、扫描病毒",
    isMultipleChoice: true
  },
  {
    id: "l1q36",
    levelId: 1,
    question: "什么是键盘记录器？",
    options: [
      "一种输入法",
      "一种记录键盘输入的恶意软件或硬件",
      "一种键盘品牌",
      "一种游戏外设"
    ],
    correctAnswers: [1],
    explanation: "键盘记录器可以记录用户的键盘输入，用于窃取密码等信息",
    isMultipleChoice: false
  },
  {
    id: "l1q37",
    levelId: 1,
    question: "在网吧使用电脑时应该注意什么？",
    options: [
      "不登录重要账户",
      "使用后清除浏览记录",
      "不保存密码",
      "下载个人文件到桌面"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "在公共电脑上应避免登录重要账户，使用后清除痕迹",
    isMultipleChoice: true
  },
  {
    id: "l1q38",
    levelId: 1,
    question: "什么是垃圾邮件？",
    options: [
      "纸质邮件",
      "未经请求发送的大量电子邮件",
      "损坏的邮件",
      "重要邮件"
    ],
    correctAnswers: [1],
    explanation: "垃圾邮件是未经请求发送的、通常包含广告或欺诈内容的邮件",
    isMultipleChoice: false
  },
  {
    id: "l1q39",
    levelId: 1,
    question: "为什么不应该使用生日作为密码？",
    options: [
      "生日容易被猜到",
      "生日数字太少",
      "生日不吉利",
      "生日会过期"
    ],
    correctAnswers: [0],
    explanation: "生日是公开或容易获取的信息，作为密码容易被破解",
    isMultipleChoice: false
  },
  {
    id: "l1q40",
    levelId: 1,
    question: "以下哪些是保护移动设备安全的措施？",
    options: [
      "设置锁屏密码",
      "启用查找设备功能",
      "安装正规安全软件",
      "越狱或root设备"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "设置密码、启用查找功能和安装安全软件是保护设备的基本措施",
    isMultipleChoice: true
  },
  {
    id: "l1q41",
    levelId: 1,
    question: "什么是网络钓鱼邮件的常见特征？",
    options: [
      "发件人地址可疑",
      "邮件内容急迫",
      "包含可疑链接或附件",
      "邮件格式美观"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "钓鱼邮件通常有可疑的发件人、急迫的内容和可疑的链接/附件",
    isMultipleChoice: true
  },
  {
    id: "l1q42",
    levelId: 1,
    question: "什么是后门程序？",
    options: [
      "一种进入房间的门",
      "绕过正常认证访问系统的方式",
      "一种合法软件",
      "一种网络协议"
    ],
    correctAnswers: [1],
    explanation: "后门是绕过正常安全控制访问系统的方法或程序",
    isMultipleChoice: false
  },
  {
    id: "l1q43",
    levelId: 1,
    question: "如何判断一个APP是否安全？",
    options: [
      "查看开发者信息",
      "查看用户评价",
      "查看权限请求是否合理",
      "只看下载量"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "判断APP安全性需要综合查看开发者、评价和权限等多个方面",
    isMultipleChoice: true
  },
  {
    id: "l1q44",
    levelId: 1,
    question: "什么是间谍软件？",
    options: [
      "一种游戏软件",
      "秘密收集用户信息的恶意软件",
      "一种办公软件",
      "一种安全软件"
    ],
    correctAnswers: [1],
    explanation: "间谍软件秘密收集用户活动信息并发送给攻击者",
    isMultipleChoice: false
  },
  {
    id: "l1q45",
    levelId: 1,
    question: "以下哪些是保护家庭WiFi安全的措施？",
    options: [
      "修改默认管理员密码",
      "启用WPA3加密",
      "隐藏WiFi名称",
      "使用弱密码便于记忆"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "修改默认密码、使用强加密、隐藏SSID都是保护WiFi的措施",
    isMultipleChoice: true
  },
  {
    id: "l1q46",
    levelId: 1,
    question: "什么是广告软件？",
    options: [
      "一种广告设计工具",
      "自动显示广告的软件",
      "一种浏览器",
      "一种操作系统"
    ],
    correctAnswers: [1],
    explanation: "广告软件自动在用户设备上显示广告，可能影响使用体验",
    isMultipleChoice: false
  },
  {
    id: "l1q47",
    levelId: 1,
    question: "什么是身份盗窃？",
    options: [
      "盗窃别人的身份证",
      "冒用他人身份进行欺诈活动",
      "借用别人的账号",
      "修改个人资料"
    ],
    correctAnswers: [1],
    explanation: "身份盗窃是盗用他人个人信息进行欺诈等违法活动",
    isMultipleChoice: false
  },
  {
    id: "l1q48",
    levelId: 1,
    question: "哪些情况下应该更改密码？",
    options: [
      "账户出现异常活动",
      "网站发生数据泄露",
      "密码使用了很久",
      "天气变冷了"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "账户异常、数据泄露、密码过期都应及时更改密码",
    isMultipleChoice: true
  },
  {
    id: "l1q49",
    levelId: 1,
    question: "什么是网络安全意识？",
    options: [
      "知道如何编写代码",
      "识别和防范网络威胁的能力",
      "使用杀毒软件的能力",
      "上网的速度"
    ],
    correctAnswers: [1],
    explanation: "网络安全意识是识别风险、防范威胁的知识和能力",
    isMultipleChoice: false
  },
  {
    id: "l1q50",
    levelId: 1,
    question: "以下哪些是保护社交媒体账户安全的措施？",
    options: [
      "设置强密码",
      "启用双因素认证",
      "定期检查登录记录",
      "接受所有好友请求"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "强密码、双因素认证、检查登录记录都是保护社交媒体的措施",
    isMultipleChoice: true
  },

  // ==================== 等级2：隐私保护师 (50题) ====================
  {
    id: "l2q1",
    levelId: 2,
    question: "《个人信息保护法》于哪一年正式实施？",
    options: ["2020年", "2021年", "2022年", "2023年"],
    correctAnswers: [1],
    explanation: "《个人信息保护法》于2021年11月1日正式实施",
    isMultipleChoice: false
  },
  {
    id: "l2q2",
    levelId: 2,
    question: "以下哪些属于个人敏感信息？",
    options: [
      "生物识别信息",
      "宗教信仰信息",
      "医疗健康信息",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "生物识别、宗教信仰、医疗健康都属于个人敏感信息",
    isMultipleChoice: false
  },
  {
    id: "l2q3",
    levelId: 2,
    question: "什么是隐私政策？",
    options: [
      "一种广告条款",
      "企业说明如何收集使用个人信息的文件",
      "一种软件许可协议",
      "一种技术标准"
    ],
    correctAnswers: [1],
    explanation: "隐私政策是企业向用户说明个人信息处理规则的文件",
    isMultipleChoice: false
  },
  {
    id: "l2q4",
    levelId: 2,
    question: "处理个人信息应当遵循的原则包括？",
    options: [
      "合法、正当、必要",
      "诚信原则",
      "公开透明原则",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "处理个人信息应遵循合法、正当、必要、诚信、公开透明等原则",
    isMultipleChoice: false
  },
  {
    id: "l2q5",
    levelId: 2,
    question: "以下哪些行为可能侵犯个人隐私？",
    options: [
      "未经同意收集个人信息",
      "过度收集非必要信息",
      "非法买卖个人信息",
      "在用户授权范围内使用信息"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "未经同意收集、过度收集、非法买卖信息都是侵犯隐私的行为",
    isMultipleChoice: true
  },
  {
    id: "l2q6",
    levelId: 2,
    question: "什么是知情同意原则？",
    options: [
      "用户知情并同意后才能处理其信息",
      "企业自行决定如何使用信息",
      "政府决定信息用途",
      "用户无需了解信息用途"
    ],
    correctAnswers: [0],
    explanation: "知情同意要求用户充分了解信息用途并自愿同意",
    isMultipleChoice: false
  },
  {
    id: "l2q7",
    levelId: 2,
    question: "以下哪些是个人信息的主体权利？",
    options: [
      "知情权",
      "更正权",
      "删除权",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "个人信息主体享有知情、更正、删除等多项权利",
    isMultipleChoice: false
  },
  {
    id: "l2q8",
    levelId: 2,
    question: "APP申请通讯录权限时，用户应该？",
    options: [
      "一律拒绝",
      "一律同意",
      "根据APP功能需要决定是否授权",
      "无所谓"
    ],
    correctAnswers: [2],
    explanation: "应根据APP实际功能需要决定是否授权，非必要不授权",
    isMultipleChoice: false
  },
  {
    id: "l2q9",
    levelId: 2,
    question: "以下哪些是常见的隐私泄露途径？",
    options: [
      "手机APP过度收集",
      "公共场所监控",
      "社交网络信息泄露",
      "快递单据丢弃"
    ],
    correctAnswers: [0, 2, 3],
    explanation: "APP过度收集、社交网络泄露、快递单据都是常见泄露途径",
    isMultipleChoice: true
  },
  {
    id: "l2q10",
    levelId: 2,
    question: "什么是数据脱敏？",
    options: [
      "删除所有数据",
      "对敏感数据进行遮盖或变形处理",
      "加密数据",
      "备份数据"
    ],
    correctAnswers: [1],
    explanation: "数据脱敏是对敏感信息进行遮盖或变形，降低泄露风险",
    isMultipleChoice: false
  },
  {
    id: "l2q11",
    levelId: 2,
    question: "跨境传输个人信息需要满足什么条件？",
    options: [
      "无需条件",
      "通过安全评估或符合法定条件",
      "只需企业同意",
      "只需用户同意"
    ],
    correctAnswers: [1],
    explanation: "跨境传输个人信息需通过安全评估或符合法定条件",
    isMultipleChoice: false
  },
  {
    id: "l2q12",
    levelId: 2,
    question: "以下哪些是浏览器隐私保护功能？",
    options: [
      "无痕模式",
      "Do Not Track",
      "清除浏览数据",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "无痕模式、DNT、清除数据都是浏览器的隐私保护功能",
    isMultipleChoice: false
  },
  {
    id: "l2q13",
    levelId: 2,
    question: "什么是隐私计算？",
    options: [
      "计算个人资产",
      "在保护数据隐私的前提下进行数据分析",
      "计算网络速度",
      "一种编程语言"
    ],
    correctAnswers: [1],
    explanation: "隐私计算是在保护隐私的前提下对数据进行分析利用的技术",
    isMultipleChoice: false
  },
  {
    id: "l2q14",
    levelId: 2,
    question: "以下哪些是保护手机隐私的措施？",
    options: [
      "关闭不必要的定位服务",
      "定期检查APP权限",
      "使用应用锁",
      "安装更多APP"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "关闭定位、检查权限、使用应用锁都是保护手机隐私的措施",
    isMultipleChoice: true
  },
  {
    id: "l2q15",
    levelId: 2,
    question: "什么是cookie？",
    options: [
      "一种饼干",
      "网站存储在用户设备上的小型数据文件",
      "一种病毒",
      "一种浏览器"
    ],
    correctAnswers: [1],
    explanation: "Cookie是网站存储在用户设备上的小型文本文件",
    isMultipleChoice: false
  },
  {
    id: "l2q16",
    levelId: 2,
    question: "以下哪些行为有助于保护社交网络隐私？",
    options: [
      "设置好友可见范围",
      "不发布敏感个人信息",
      "定期检查隐私设置",
      "添加陌生人为好友"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "设置可见范围、不发布敏感信息、检查隐私设置都是保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q17",
    levelId: 2,
    question: "什么是追踪技术？",
    options: [
      "一种导航技术",
      "用于监控用户在线行为的技术",
      "一种游戏技术",
      "一种视频技术"
    ],
    correctAnswers: [1],
    explanation: "追踪技术用于监控和记录用户的在线行为和偏好",
    isMultipleChoice: false
  },
  {
    id: "l2q18",
    levelId: 2,
    question: "个人信息处理者应当采取哪些安全措施？",
    options: [
      "加密措施",
      "去标识化处理",
      "访问控制",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "处理者应采取加密、去标识化、访问控制等多种安全措施",
    isMultipleChoice: false
  },
  {
    id: "l2q19",
    levelId: 2,
    question: "以下哪些是面部识别的隐私风险？",
    options: [
      "生物特征不可更改",
      "可能被用于监控",
      "数据泄露风险",
      "使用更方便"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "面部识别存在生物特征不可更改、监控风险、数据泄露等隐私问题",
    isMultipleChoice: true
  },
  {
    id: "l2q20",
    levelId: 2,
    question: "什么是个人信息泄露通知？",
    options: [
      "一种广告推送",
      "信息泄露后通知用户的义务",
      "一种营销方式",
      "一种技术服务"
    ],
    correctAnswers: [1],
    explanation: "个人信息泄露后，处理者有义务及时通知用户和监管部门",
    isMultipleChoice: false
  },
  {
    id: "l2q21",
    levelId: 2,
    question: "以下哪些是电子邮件隐私保护措施？",
    options: [
      "使用加密邮件服务",
      "不在邮件中发送敏感信息",
      "使用临时邮箱注册非重要网站",
      "打开所有邮件附件"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "加密邮件、避免发送敏感信息、使用临时邮箱都是保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q22",
    levelId: 2,
    question: "什么是匿名化？",
    options: [
      "删除所有数据",
      "使个人信息无法识别特定自然人",
      "加密数据",
      "备份数据"
    ],
    correctAnswers: [1],
    explanation: "匿名化是使个人信息无法识别特定自然人的处理方式",
    isMultipleChoice: false
  },
  {
    id: "l2q23",
    levelId: 2,
    question: "个人信息包括哪些内容？",
    options: [
      "姓名、身份证号",
      "住址、电话号码",
      "指纹、面部特征",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "个人信息包括姓名、身份证号、住址、电话、生物特征等多种信息",
    isMultipleChoice: false
  },
  {
    id: "l2q24",
    levelId: 2,
    question: "以下哪些是智能设备的隐私风险？",
    options: [
      "收集用户行为数据",
      "可能被远程控制",
      "语音/视频记录可能泄露",
      "设备更加智能"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "智能设备存在数据收集、远程控制、记录泄露等隐私风险",
    isMultipleChoice: true
  },
  {
    id: "l2q25",
    levelId: 2,
    question: "什么是数据最小化原则？",
    options: [
      "删除所有数据",
      "只收集实现目的所必需的最少信息",
      "不收集任何数据",
      "收集尽可能多的数据"
    ],
    correctAnswers: [1],
    explanation: "数据最小化原则要求只收集实现目的所必需的最少个人信息",
    isMultipleChoice: false
  },
  {
    id: "l2q26",
    levelId: 2,
    question: "如何安全地处理快递包装？",
    options: [
      "直接丢弃",
      "涂抹或撕毁个人信息后再丢弃",
      "卖掉",
      "送给别人"
    ],
    correctAnswers: [1],
    explanation: "快递包装上的个人信息应涂抹或撕毁后再丢弃",
    isMultipleChoice: false
  },
  {
    id: "l2q27",
    levelId: 2,
    question: "以下哪些是位置信息的隐私风险？",
    options: [
      "暴露行踪轨迹",
      "推断个人习惯",
      "可能被不法分子利用",
      "导航更准确"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "位置信息可暴露行踪、推断习惯，存在被利用的风险",
    isMultipleChoice: true
  },
  {
    id: "l2q28",
    levelId: 2,
    question: "什么是目的限制原则？",
    options: [
      "可以任意使用收集的信息",
      "收集信息应有明确目的，不得超范围使用",
      "信息可以卖给第三方",
      "用户无权知道使用目的"
    ],
    correctAnswers: [1],
    explanation: "目的限制原则要求信息收集应有明确目的，不得超范围使用",
    isMultipleChoice: false
  },
  {
    id: "l2q29",
    levelId: 2,
    question: "以下哪些是保护智能家居隐私的措施？",
    options: [
      "修改默认密码",
      "定期更新固件",
      "关闭不必要的远程访问",
      "分享设备给更多人"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "修改密码、更新固件、关闭不必要的远程访问都是保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q30",
    levelId: 2,
    question: "什么是被遗忘权？",
    options: [
      "用户有权要求删除其个人信息",
      "用户忘记密码的权利",
      "企业删除数据的权利",
      "政府删除数据的权利"
    ],
    correctAnswers: [0],
    explanation: "被遗忘权是用户要求删除其个人信息的权利",
    isMultipleChoice: false
  },
  {
    id: "l2q31",
    levelId: 2,
    question: "儿童个人信息保护的特殊要求包括？",
    options: [
      "需要监护人同意",
      "更严格的处理限制",
      "更短的保存期限",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "儿童个人信息保护有监护人同意、严格限制、短保存期等特殊要求",
    isMultipleChoice: false
  },
  {
    id: "l2q32",
    levelId: 2,
    question: "以下哪些是网络购物的隐私保护措施？",
    options: [
      "选择正规平台",
      "不保存支付信息",
      "使用虚拟收货地址",
      "在评论区发布个人信息"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "选择正规平台、不保存支付信息、使用虚拟地址都是保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q33",
    levelId: 2,
    question: "什么是隐私设计？",
    options: [
      "设计漂亮的界面",
      "将隐私保护融入产品设计的全过程",
      "设计广告",
      "设计网页"
    ],
    correctAnswers: [1],
    explanation: "隐私设计是将隐私保护理念融入产品设计和开发的每个阶段",
    isMultipleChoice: false
  },
  {
    id: "l2q34",
    levelId: 2,
    question: "个人信息的保存期限应当？",
    options: [
      "无限期保存",
      "为实现目的所需的最短时间",
      "由企业随意决定",
      "一年"
    ],
    correctAnswers: [1],
    explanation: "个人信息保存期限应为实现处理目的所需的最短时间",
    isMultipleChoice: false
  },
  {
    id: "l2q35",
    levelId: 2,
    question: "以下哪些是VPN的隐私保护作用？",
    options: [
      "隐藏真实IP地址",
      "加密网络传输",
      "绕过地理限制",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "VPN可以隐藏IP、加密传输、绕过地理限制",
    isMultipleChoice: false
  },
  {
    id: "l2q36",
    levelId: 2,
    question: "什么是同态加密？",
    options: [
      "一种加密算法",
      "在加密状态下进行计算的技术",
      "一种压缩技术",
      "一种传输协议"
    ],
    correctAnswers: [1],
    explanation: "同态加密允许在加密数据上直接进行计算，无需解密",
    isMultipleChoice: false
  },
  {
    id: "l2q37",
    levelId: 2,
    question: "以下哪些是公共场合的隐私保护注意事项？",
    options: [
      "不在公共场合谈论敏感信息",
      "注意周边是否有摄像头",
      "使用屏幕防窥膜",
      "大声打电话讨论工作"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "不谈敏感信息、注意摄像头、使用防窥膜是公共场合保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q38",
    levelId: 2,
    question: "什么是差分隐私？",
    options: [
      "一种不同的隐私定义",
      "通过添加噪声保护隐私的技术",
      "一种法律条款",
      "一种加密算法"
    ],
    correctAnswers: [1],
    explanation: "差分隐私通过添加随机噪声来保护个体隐私",
    isMultipleChoice: false
  },
  {
    id: "l2q39",
    levelId: 2,
    question: "发现个人信息被滥用后应该？",
    options: [
      "置之不理",
      "向相关部门投诉举报",
      "要求删除或更正",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "发现信息被滥用可投诉举报、要求删除更正",
    isMultipleChoice: false
  },
  {
    id: "l2q40",
    levelId: 2,
    question: "以下哪些是浏览器的隐私追踪方式？",
    options: [
      "Cookie追踪",
      "浏览器指纹",
      "像素追踪",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Cookie、浏览器指纹、像素追踪都是常见的追踪方式",
    isMultipleChoice: false
  },
  {
    id: "l2q41",
    levelId: 2,
    question: "什么是安全多方计算？",
    options: [
      "多方参与的计算",
      "多个参与方在不泄露各自数据的情况下协同计算",
      "多方参与的会议",
      "多种计算方法"
    ],
    correctAnswers: [1],
    explanation: "安全多方计算允许多方在不泄露各自数据的情况下协同计算",
    isMultipleChoice: false
  },
  {
    id: "l2q42",
    levelId: 2,
    question: "以下哪些是正确处理废弃文件的做法？",
    options: [
      "使用碎纸机粉碎",
      "涂抹敏感信息后丢弃",
      "直接丢弃",
      "送给别人"
    ],
    correctAnswers: [0, 1],
    explanation: "废弃文件应粉碎或涂抹敏感信息后再丢弃",
    isMultipleChoice: true
  },
  {
    id: "l2q43",
    levelId: 2,
    question: "什么是数据可携带权？",
    options: [
      "携带数据存储设备",
      "用户有权获取并转移其数据",
      "数据备份权",
      "数据删除权"
    ],
    correctAnswers: [1],
    explanation: "数据可携带权是用户获取并转移其数据给其他服务提供者的权利",
    isMultipleChoice: false
  },
  {
    id: "l2q44",
    levelId: 2,
    question: "以下哪些是实名制的隐私风险？",
    options: [
      "信息泄露风险增加",
      "行为更易追踪",
      "身份冒用风险",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "实名制存在信息泄露、行为追踪、身份冒用等风险",
    isMultipleChoice: false
  },
  {
    id: "l2q45",
    levelId: 2,
    question: "什么是联邦学习？",
    options: [
      "联邦政府的学习计划",
      "数据不出本地的机器学习方法",
      "联邦网络技术",
      "一种加密技术"
    ],
    correctAnswers: [1],
    explanation: "联邦学习允许多方在不共享原始数据的情况下协同训练模型",
    isMultipleChoice: false
  },
  {
    id: "l2q46",
    levelId: 2,
    question: "以下哪些是APP隐私合规要求？",
    options: [
      "明示收集目的",
      "获得用户同意",
      "提供删除功能",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "APP需明示目的、获同意、提供删除功能等才能合规",
    isMultipleChoice: false
  },
  {
    id: "l2q47",
    levelId: 2,
    question: "什么是隐私风险评估？",
    options: [
      "评估隐私政策",
      "评估个人信息处理活动的隐私风险",
      "评估网络安全",
      "评估软件质量"
    ],
    correctAnswers: [1],
    explanation: "隐私风险评估是对个人信息处理活动可能产生的风险进行评估",
    isMultipleChoice: false
  },
  {
    id: "l2q48",
    levelId: 2,
    question: "以下哪些是云端数据的隐私保护措施？",
    options: [
      "使用端到端加密",
      "选择可信云服务商",
      "定期备份数据",
      "分享账户密码"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "加密、选择可信服务商、定期备份是云端数据保护措施",
    isMultipleChoice: true
  },
  {
    id: "l2q49",
    levelId: 2,
    question: "个人信息安全的责任主体是？",
    options: [
      "用户自己",
      "个人信息处理者",
      "政府部门",
      "网络运营商"
    ],
    correctAnswers: [1],
    explanation: "个人信息处理者是个人信息安全的第一责任人",
    isMultipleChoice: false
  },
  {
    id: "l2q50",
    levelId: 2,
    question: "以下哪些是保护身份证信息的正确做法？",
    options: [
      "不随意提供身份证复印件",
      "复印件注明用途",
      "妥善保管原件",
      "借给朋友使用"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "不随意提供、注明用途、妥善保管是保护身份证信息的正确做法",
    isMultipleChoice: true
  },

  // ==================== 等级3：Web安全工程师 (50题) ====================
  {
    id: "l3q1",
    levelId: 3,
    question: "SQL注入攻击的主要原因是？",
    options: [
      "服务器配置错误",
      "用户输入未经过滤直接拼接到SQL语句",
      "数据库版本过低",
      "网络连接问题"
    ],
    correctAnswers: [1],
    explanation: "SQL注入的根本原因是用户输入未经适当过滤就拼接到SQL语句中",
    isMultipleChoice: false
  },
  {
    id: "l3q2",
    levelId: 3,
    question: "以下哪些是防御SQL注入的措施？",
    options: [
      "使用参数化查询",
      "输入验证和过滤",
      "使用ORM框架",
      "在页面显示SQL语句"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "参数化查询、输入验证、ORM框架都是防御SQL注入的有效措施",
    isMultipleChoice: true
  },
  {
    id: "l3q3",
    levelId: 3,
    question: "XSS攻击的全称是？",
    options: [
      "Cross-Site Scripting",
      "Cross-Server Scripting",
      "Code-Site Scripting",
      "Client-Side Scripting"
    ],
    correctAnswers: [0],
    explanation: "XSS是Cross-Site Scripting（跨站脚本攻击）的缩写",
    isMultipleChoice: false
  },
  {
    id: "l3q4",
    levelId: 3,
    question: "以下哪些是XSS攻击的类型？",
    options: [
      "反射型XSS",
      "存储型XSS",
      "DOM型XSS",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "XSS攻击分为反射型、存储型和DOM型三种",
    isMultipleChoice: false
  },
  {
    id: "l3q5",
    levelId: 3,
    question: "防御XSS攻击的有效措施包括？",
    options: [
      "对输出进行HTML编码",
      "使用CSP（内容安全策略）",
      "设置HttpOnly Cookie",
      "允许所有HTML标签"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "HTML编码、CSP、HttpOnly Cookie都是防御XSS的有效措施",
    isMultipleChoice: true
  },
  {
    id: "l3q6",
    levelId: 3,
    question: "CSRF攻击的全称是？",
    options: [
      "Cross-Site Request Forgery",
      "Cross-Server Request Forgery",
      "Client-Side Request Forgery",
      "Code-Side Request Forgery"
    ],
    correctAnswers: [0],
    explanation: "CSRF是Cross-Site Request Forgery（跨站请求伪造）的缩写",
    isMultipleChoice: false
  },
  {
    id: "l3q7",
    levelId: 3,
    question: "以下哪些是防御CSRF攻击的措施？",
    options: [
      "使用CSRF Token",
      "验证Referer头",
      "设置SameSite Cookie属性",
      "允许所有跨域请求"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "CSRF Token、验证Referer、SameSite属性都是防御CSRF的措施",
    isMultipleChoice: true
  },
  {
    id: "l3q8",
    levelId: 3,
    question: "文件上传漏洞的主要风险是？",
    options: [
      "文件过大",
      "上传恶意文件被执行",
      "文件格式不对",
      "上传速度慢"
    ],
    correctAnswers: [1],
    explanation: "文件上传漏洞主要风险是攻击者上传恶意文件并在服务器执行",
    isMultipleChoice: false
  },
  {
    id: "l3q9",
    levelId: 3,
    question: "防御文件上传漏洞的措施包括？",
    options: [
      "限制文件类型",
      "重命名上传文件",
      "检查文件内容",
      "允许上传任意文件"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "限制类型、重命名文件、检查内容都是防御文件上传漏洞的措施",
    isMultipleChoice: true
  },
  {
    id: "l3q10",
    levelId: 3,
    question: "什么是命令注入漏洞？",
    options: [
      "服务器命令错误",
      "用户输入被执行为系统命令",
      "网络命令问题",
      "数据库命令错误"
    ],
    correctAnswers: [1],
    explanation: "命令注入是用户输入被当作系统命令执行的安全漏洞",
    isMultipleChoice: false
  },
  {
    id: "l3q11",
    levelId: 3,
    question: "以下哪些是常见的Web漏洞扫描工具？",
    options: [
      "OWASP ZAP",
      "Burp Suite",
      "Nessus",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "OWASP ZAP、Burp Suite、Nessus都是常用的安全扫描工具",
    isMultipleChoice: false
  },
  {
    id: "l3q12",
    levelId: 3,
    question: "HTTP Only Cookie的作用是？",
    options: [
      "加快Cookie速度",
      "防止JavaScript读取Cookie",
      "加密Cookie",
      "压缩Cookie"
    ],
    correctAnswers: [1],
    explanation: "HttpOnly标志可以防止JavaScript通过document.cookie读取Cookie",
    isMultipleChoice: false
  },
  {
    id: "l3q13",
    levelId: 3,
    question: "以下哪些是安全的HTTP头设置？",
    options: [
      "X-Frame-Options",
      "X-Content-Type-Options",
      "Strict-Transport-Security",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "这些HTTP头都可以增强Web应用的安全性",
    isMultipleChoice: false
  },
  {
    id: "l3q14",
    levelId: 3,
    question: "什么是点击劫持攻击？",
    options: [
      "劫持用户点击",
      "通过透明iframe诱骗用户点击",
      "禁止用户点击",
      "记录用户点击"
    ],
    correctAnswers: [1],
    explanation: "点击劫持是通过透明的iframe覆盖诱骗用户点击恶意链接",
    isMultipleChoice: false
  },
  {
    id: "l3q15",
    levelId: 3,
    question: "以下哪些是安全的密码存储方式？",
    options: [
      "明文存储",
      "使用加盐的哈希算法",
      "使用可逆加密",
      "存储在Cookie中"
    ],
    correctAnswers: [1],
    explanation: "使用加盐哈希是存储密码的安全方式，防止彩虹表攻击",
    isMultipleChoice: false
  },
  {
    id: "l3q16",
    levelId: 3,
    question: "什么是SSRF漏洞？",
    options: [
      "服务器请求伪造",
      "客户端请求伪造",
      "跨站请求伪造",
      "代码请求伪造"
    ],
    correctAnswers: [0],
    explanation: "SSRF是Server-Side Request Forgery（服务器端请求伪造）",
    isMultipleChoice: false
  },
  {
    id: "l3q17",
    levelId: 3,
    question: "以下哪些是XXE漏洞的防御措施？",
    options: [
      "禁用外部实体",
      "禁用DTD处理",
      "使用JSON替代XML",
      "允许所有XML特性"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "禁用外部实体、禁用DTD、使用JSON都是防御XXE的措施",
    isMultipleChoice: true
  },
  {
    id: "l3q18",
    levelId: 3,
    question: "什么是路径遍历漏洞？",
    options: [
      "遍历文件路径",
      "访问Web根目录以外的文件",
      "遍历URL路径",
      "遍历数据库路径"
    ],
    correctAnswers: [1],
    explanation: "路径遍历是攻击者访问Web根目录之外文件的漏洞",
    isMultipleChoice: false
  },
  {
    id: "l3q19",
    levelId: 3,
    question: "以下哪些是Session安全的最佳实践？",
    options: [
      "使用安全的Session ID",
      "设置Session过期时间",
      "登录后重新生成Session ID",
      "在URL中传递Session ID"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "安全ID、过期时间、登录后重新生成都是Session安全最佳实践",
    isMultipleChoice: true
  },
  {
    id: "l3q20",
    levelId: 3,
    question: "CORS是什么？",
    options: [
      "跨域资源共享",
      "跨域请求安全",
      "内容安全策略",
      "证书验证"
    ],
    correctAnswers: [0],
    explanation: "CORS是Cross-Origin Resource Sharing（跨域资源共享）",
    isMultipleChoice: false
  },
  {
    id: "l3q21",
    levelId: 3,
    question: "以下哪些是不安全的CORS配置？",
    options: [
      "Access-Control-Allow-Origin: *",
      "Access-Control-Allow-Credentials: true",
      "限制特定域名",
      "使用Vary头"
    ],
    correctAnswers: [0],
    explanation: "Allow-Origin: * 配合 Credentials 可能导致安全问题",
    isMultipleChoice: false
  },
  {
    id: "l3q22",
    levelId: 3,
    question: "什么是CSP？",
    options: [
      "内容安全策略",
      "跨站脚本保护",
      "证书安全协议",
      "加密安全协议"
    ],
    correctAnswers: [0],
    explanation: "CSP是Content Security Policy（内容安全策略）",
    isMultipleChoice: false
  },
  {
    id: "l3q23",
    levelId: 3,
    question: "以下哪些是常见的Web框架安全功能？",
    options: [
      "CSRF保护",
      "XSS过滤",
      "SQL注入防护",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "现代Web框架通常内置CSRF、XSS、SQL注入等安全防护",
    isMultipleChoice: false
  },
  {
    id: "l3q24",
    levelId: 3,
    question: "什么是开放重定向漏洞？",
    options: [
      "重定向到开放页面",
      "利用网站重定向功能跳转到恶意网站",
      "开放所有重定向",
      "禁止重定向"
    ],
    correctAnswers: [1],
    explanation: "开放重定向允许攻击者构造跳转到恶意网站的链接",
    isMultipleChoice: false
  },
  {
    id: "l3q25",
    levelId: 3,
    question: "以下哪些是JWT安全的注意事项？",
    options: [
      "使用强密钥",
      "验证签名算法",
      "设置合理的过期时间",
      "在JWT中存储敏感信息"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "强密钥、验证算法、合理过期时间都是JWT安全注意事项",
    isMultipleChoice: true
  },
  {
    id: "l3q26",
    levelId: 3,
    question: "什么是IDOR漏洞？",
    options: [
      "身份识别漏洞",
      "不安全的直接对象引用",
      "ID认证漏洞",
      "索引漏洞"
    ],
    correctAnswers: [1],
    explanation: "IDOR是Insecure Direct Object Reference（不安全的直接对象引用）",
    isMultipleChoice: false
  },
  {
    id: "l3q27",
    levelId: 3,
    question: "以下哪些是防御IDOR的措施？",
    options: [
      "验证用户权限",
      "使用间接引用",
      "避免暴露内部ID",
      "允许直接访问任何资源"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "权限验证、间接引用、隐藏内部ID都是防御IDOR的措施",
    isMultipleChoice: true
  },
  {
    id: "l3q28",
    levelId: 3,
    question: "OWASP Top 10是什么？",
    options: [
      "十大安全工具",
      "十大Web应用安全风险",
      "十大安全公司",
      "十大安全标准"
    ],
    correctAnswers: [1],
    explanation: "OWASP Top 10是最关键的Web应用安全风险列表",
    isMultipleChoice: false
  },
  {
    id: "l3q29",
    levelId: 3,
    question: "以下哪些属于OWASP Top 10风险？",
    options: [
      "注入漏洞",
      "身份认证失效",
      "敏感数据泄露",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "注入、认证失效、数据泄露都是OWASP Top 10风险",
    isMultipleChoice: false
  },
  {
    id: "l3q30",
    levelId: 3,
    question: "什么是安全日志记录的目的？",
    options: [
      "记录用户行为",
      "审计和追踪安全事件",
      "记录系统性能",
      "记录网络流量"
    ],
    correctAnswers: [1],
    explanation: "安全日志用于审计、追踪和调查安全事件",
    isMultipleChoice: false
  },
  {
    id: "l3q31",
    levelId: 3,
    question: "以下哪些是安全编码的原则？",
    options: [
      "输入验证",
      "输出编码",
      "最小权限原则",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "输入验证、输出编码、最小权限都是安全编码的核心原则",
    isMultipleChoice: false
  },
  {
    id: "l3q32",
    levelId: 3,
    question: "什么是HTTPS中间人攻击？",
    options: [
      "攻击服务器",
      "攻击者拦截客户端和服务器之间的通信",
      "攻击数据库",
      "攻击DNS"
    ],
    correctAnswers: [1],
    explanation: "中间人攻击是攻击者拦截并可能修改通信双方的消息",
    isMultipleChoice: false
  },
  {
    id: "l3q33",
    levelId: 3,
    question: "以下哪些是防止中间人攻击的措施？",
    options: [
      "使用HTTPS",
      "证书固定",
      "HSTS",
      "使用HTTP"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "HTTPS、证书固定、HSTS都可以防止中间人攻击",
    isMultipleChoice: true
  },
  {
    id: "l3q34",
    levelId: 3,
    question: "什么是TLS？",
    options: [
      "传输层安全协议",
      "网络层安全协议",
      "应用层安全协议",
      "数据链路层安全协议"
    ],
    correctAnswers: [0],
    explanation: "TLS是Transport Layer Security（传输层安全）协议",
    isMultipleChoice: false
  },
  {
    id: "l3q35",
    levelId: 3,
    question: "以下哪些是API安全最佳实践？",
    options: [
      "使用认证和授权",
      "速率限制",
      "输入验证",
      "允许匿名访问所有API"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "认证授权、速率限制、输入验证都是API安全最佳实践",
    isMultipleChoice: true
  },
  {
    id: "l3q36",
    levelId: 3,
    question: "什么是Rate Limiting？",
    options: [
      "限制用户权限",
      "限制请求频率",
      "限制数据大小",
      "限制网络速度"
    ],
    correctAnswers: [1],
    explanation: "Rate Limiting是限制单位时间内请求次数的安全措施",
    isMultipleChoice: false
  },
  {
    id: "l3q37",
    levelId: 3,
    question: "以下哪些是Web应用防火墙(WAF)的功能？",
    options: [
      "过滤恶意请求",
      "防止SQL注入",
      "防止XSS攻击",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "WAF可以过滤恶意请求，防御多种Web攻击",
    isMultipleChoice: false
  },
  {
    id: "l3q38",
    levelId: 3,
    question: "什么是安全响应头？",
    options: [
      "响应状态码",
      "HTTP响应中增强安全性的头部字段",
      "响应体内容",
      "响应时间"
    ],
    correctAnswers: [1],
    explanation: "安全响应头是HTTP响应中用于增强安全性的头部字段",
    isMultipleChoice: false
  },
  {
    id: "l3q39",
    levelId: 3,
    question: "以下哪些是错误处理的安全原则？",
    options: [
      "不泄露敏感信息",
      "使用通用错误消息",
      "记录详细错误日志",
      "向用户显示堆栈跟踪"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "不泄露敏感信息、通用错误消息、记录日志是安全错误处理原则",
    isMultipleChoice: true
  },
  {
    id: "l3q40",
    levelId: 3,
    question: "什么是安全开发生命周期(SDLC)？",
    options: [
      "软件开发生命周期",
      "在开发过程中融入安全实践",
      "安全测试周期",
      "安全培训周期"
    ],
    correctAnswers: [1],
    explanation: "安全SDLC是在软件开发各阶段融入安全考虑的方法论",
    isMultipleChoice: false
  },
  {
    id: "l3q41",
    levelId: 3,
    question: "以下哪些是Web应用渗透测试的阶段？",
    options: [
      "信息收集",
      "漏洞扫描",
      "漏洞利用",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "渗透测试包括信息收集、漏洞扫描、利用等多个阶段",
    isMultipleChoice: false
  },
  {
    id: "l3q42",
    levelId: 3,
    question: "什么是缓冲区溢出漏洞？",
    options: [
      "缓冲区过大",
      "数据超出缓冲区边界覆盖相邻内存",
      "缓冲区过小",
      "缓冲区不存在"
    ],
    correctAnswers: [1],
    explanation: "缓冲区溢出是数据超出预定边界覆盖相邻内存的漏洞",
    isMultipleChoice: false
  },
  {
    id: "l3q43",
    levelId: 3,
    question: "以下哪些是安全代码审查的重点？",
    options: [
      "输入验证",
      "认证授权逻辑",
      "敏感数据处理",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "代码审查应关注输入验证、认证授权、敏感数据等",
    isMultipleChoice: false
  },
  {
    id: "l3q44",
    levelId: 3,
    question: "什么是安全配置错误？",
    options: [
      "配置过于安全",
      "不安全的默认配置或配置不当",
      "缺少配置",
      "配置过多"
    ],
    correctAnswers: [1],
    explanation: "安全配置错误是指不安全的默认配置或配置不当导致的安全问题",
    isMultipleChoice: false
  },
  {
    id: "l3q45",
    levelId: 3,
    question: "以下哪些是Web服务器安全加固措施？",
    options: [
      "关闭不必要的端口",
      "禁用默认账户",
      "定期更新补丁",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "关闭端口、禁用默认账户、更新补丁都是服务器加固措施",
    isMultipleChoice: false
  },
  {
    id: "l3q46",
    levelId: 3,
    question: "什么是安全Cookie属性？",
    options: [
      "Secure",
      "HttpOnly",
      "SameSite",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Secure、HttpOnly、SameSite都是增强Cookie安全的属性",
    isMultipleChoice: false
  },
  {
    id: "l3q47",
    levelId: 3,
    question: "以下哪些是防止暴力破解的措施？",
    options: [
      "账户锁定策略",
      "验证码",
      "多因素认证",
      "允许无限尝试"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "账户锁定、验证码、多因素认证都能防止暴力破解",
    isMultipleChoice: true
  },
  {
    id: "l3q48",
    levelId: 3,
    question: "什么是业务逻辑漏洞？",
    options: [
      "代码逻辑错误",
      "业务流程设计缺陷导致的安全问题",
      "数据库逻辑错误",
      "网络逻辑错误"
    ],
    correctAnswers: [1],
    explanation: "业务逻辑漏洞是业务流程设计缺陷导致的安全问题",
    isMultipleChoice: false
  },
  {
    id: "l3q49",
    levelId: 3,
    question: "以下哪些是Websocket安全问题？",
    options: [
      "跨域访问控制",
      "认证授权",
      "数据验证",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Websocket需要考虑跨域控制、认证授权、数据验证等安全问题",
    isMultipleChoice: false
  },
  {
    id: "l3q50",
    levelId: 3,
    question: "什么是输入白名单验证？",
    options: [
      "拒绝所有输入",
      "只接受符合预期格式的输入",
      "接受所有输入",
      "不验证输入"
    ],
    correctAnswers: [1],
    explanation: "白名单验证只接受符合预定义格式和范围的输入",
    isMultipleChoice: false
  },

  // ==================== 等级4：渗透测试工程师 (50题) ====================
  {
    id: "l4q1",
    levelId: 4,
    question: "渗透测试的主要目的是？",
    options: [
      "破坏目标系统",
      "发现并修复安全漏洞",
      "窃取数据",
      "获取经济利益"
    ],
    correctAnswers: [1],
    explanation: "渗透测试的目的是发现系统安全漏洞并协助修复，提升安全性",
    isMultipleChoice: false
  },
  {
    id: "l4q2",
    levelId: 4,
    question: "以下哪些是渗透测试的阶段？",
    options: [
      "信息收集",
      "漏洞分析",
      "后渗透",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "渗透测试包括信息收集、漏洞分析、后渗透等多个阶段",
    isMultipleChoice: false
  },
  {
    id: "l4q3",
    levelId: 4,
    question: "Nmap的主要功能是？",
    options: [
      "文件传输",
      "网络扫描和主机发现",
      "密码破解",
      "数据加密"
    ],
    correctAnswers: [1],
    explanation: "Nmap是网络扫描工具，用于主机发现和端口扫描",
    isMultipleChoice: false
  },
  {
    id: "l4q4",
    levelId: 4,
    question: "以下哪些是常用的渗透测试工具？",
    options: [
      "Metasploit",
      "Burp Suite",
      "Nmap",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Metasploit、Burp Suite、Nmap都是常用的渗透测试工具",
    isMultipleChoice: false
  },
  {
    id: "l4q5",
    levelId: 4,
    question: "什么是社会工程学测试？",
    options: [
      "测试社交软件",
      "通过欺骗手段测试人员安全意识",
      "测试网络设备",
      "测试物理安全"
    ],
    correctAnswers: [1],
    explanation: "社会工程学测试通过模拟攻击测试员工的安全意识",
    isMultipleChoice: false
  },
  {
    id: "l4q6",
    levelId: 4,
    question: "以下哪些是信息收集的技术？",
    options: [
      "DNS枚举",
      "Google hacking",
      "端口扫描",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "DNS枚举、Google hacking、端口扫描都是信息收集技术",
    isMultipleChoice: false
  },
  {
    id: "l4q7",
    levelId: 4,
    question: "什么是漏洞利用？",
    options: [
      "发现漏洞",
      "利用漏洞获取未授权访问",
      "报告漏洞",
      "修复漏洞"
    ],
    correctAnswers: [1],
    explanation: "漏洞利用是使用漏洞代码获取系统未授权访问的过程",
    isMultipleChoice: false
  },
  {
    id: "l4q8",
    levelId: 4,
    question: "以下哪些是提权的常见方法？",
    options: [
      "内核漏洞利用",
      "配置错误利用",
      "凭证窃取",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "内核漏洞、配置错误、凭证窃取都是常见的提权方法",
    isMultipleChoice: false
  },
  {
    id: "l4q9",
    levelId: 4,
    question: "什么是横向移动？",
    options: [
      "在网络中移动设备",
      "从一台主机移动到另一台主机扩展控制",
      "移动数据文件",
      "移动网络配置"
    ],
    correctAnswers: [1],
    explanation: "横向移动是攻击者在网络中从一台主机扩展到其他主机的过程",
    isMultipleChoice: false
  },
  {
    id: "l4q10",
    levelId: 4,
    question: "以下哪些是持久化技术？",
    options: [
      "创建后门账户",
      "安装远程控制程序",
      "修改启动项",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "后门账户、远程控制程序、启动项修改都是持久化技术",
    isMultipleChoice: false
  },
  {
    id: "l4q11",
    levelId: 4,
    question: "什么是反弹Shell？",
    options: [
      "弹出一个Shell窗口",
      "目标主动连接攻击者获取Shell",
      "反弹键盘",
      "保护Shell"
    ],
    correctAnswers: [1],
    explanation: "反弹Shell是目标主动向攻击者发起连接并提供Shell访问",
    isMultipleChoice: false
  },
  {
    id: "l4q12",
    levelId: 4,
    question: "以下哪些是免杀技术？",
    options: [
      "代码混淆",
      "加密壳",
      "白名单利用",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "代码混淆、加密壳、白名单利用都是免杀技术",
    isMultipleChoice: false
  },
  {
    id: "l4q13",
    levelId: 4,
    question: "什么是内网穿透？",
    options: [
      "穿透防火墙",
      "从外网访问内网资源",
      "穿透加密",
      "穿透代理"
    ],
    correctAnswers: [1],
    explanation: "内网穿透是从外网访问内网资源的技术",
    isMultipleChoice: false
  },
  {
    id: "l4q14",
    levelId: 4,
    question: "以下哪些是常用的内网穿透工具？",
    options: [
      "Frps/Frpc",
      "Ngrok",
      "ReGeorg",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Frp、Ngrok、ReGeorg都是常用的内网穿透工具",
    isMultipleChoice: false
  },
  {
    id: "l4q15",
    levelId: 4,
    question: "什么是凭证转储？",
    options: [
      "删除凭证",
      "从系统中提取存储的凭证信息",
      "备份凭证",
      "加密凭证"
    ],
    correctAnswers: [1],
    explanation: "凭证转储是从系统中提取存储的密码或哈希等凭证信息",
    isMultipleChoice: false
  },
  {
    id: "l4q16",
    levelId: 4,
    question: "以下哪些是Pass-the-Hash攻击的前提？",
    options: [
      "获取明文密码",
      "获取密码哈希",
      "获取证书",
      "获取Token"
    ],
    correctAnswers: [1],
    explanation: "Pass-the-Hash攻击需要获取用户的密码哈希",
    isMultipleChoice: false
  },
  {
    id: "l4q17",
    levelId: 4,
    question: "什么是域环境渗透？",
    options: [
      "渗透测试网站",
      "针对Windows域控制器的渗透测试",
      "渗透数据库",
      "渗透云环境"
    ],
    correctAnswers: [1],
    explanation: "域环境渗透是针对Windows域控制器和域用户的渗透测试",
    isMultipleChoice: false
  },
  {
    id: "l4q18",
    levelId: 4,
    question: "以下哪些是域渗透常用工具？",
    options: [
      "BloodHound",
      "Mimikatz",
      "CrackMapExec",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "BloodHound、Mimikatz、CrackMapExec都是域渗透常用工具",
    isMultipleChoice: false
  },
  {
    id: "l4q19",
    levelId: 4,
    question: "什么是Kerberoasting攻击？",
    options: [
      "破解Kerberos服务票据",
      "攻击Kerberos服务器",
      "伪造Kerberos票据",
      "删除Kerberos"
    ],
    correctAnswers: [0],
    explanation: "Kerberoasting是离线破解Kerberos服务票据获取密码的攻击",
    isMultipleChoice: false
  },
  {
    id: "l4q20",
    levelId: 4,
    question: "以下哪些是隐藏踪迹的技术？",
    options: [
      "清除日志",
      "时间戳修改",
      "使用代理",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "清除日志、修改时间戳、使用代理都是隐藏踪迹的技术",
    isMultipleChoice: false
  },
  {
    id: "l4q21",
    levelId: 4,
    question: "什么是APT攻击？",
    options: [
      "一般性攻击",
      "高级持续性威胁攻击",
      "自动化渗透测试",
      "应用层攻击"
    ],
    correctAnswers: [1],
    explanation: "APT是Advanced Persistent Threat（高级持续性威胁）攻击",
    isMultipleChoice: false
  },
  {
    id: "l4q22",
    levelId: 4,
    question: "以下哪些是无线网络渗透测试的内容？",
    options: [
      "WiFi密码破解",
      "钓鱼AP检测",
      "无线加密协议测试",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "WiFi破解、钓鱼AP检测、加密协议测试都是无线渗透内容",
    isMultipleChoice: false
  },
  {
    id: "l4q23",
    levelId: 4,
    question: "什么是社工钓鱼测试？",
    options: [
      "测试钓鱼网站",
      "模拟钓鱼攻击测试员工安全意识",
      "测试钓鱼设备",
      "钓鱼比赛"
    ],
    correctAnswers: [1],
    explanation: "社工钓鱼测试通过模拟真实钓鱼攻击评估员工安全意识",
    isMultipleChoice: false
  },
  {
    id: "l4q24",
    levelId: 4,
    question: "以下哪些是密码破解的方法？",
    options: [
      "字典攻击",
      "暴力破解",
      "彩虹表攻击",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "字典攻击、暴力破解、彩虹表都是密码破解方法",
    isMultipleChoice: false
  },
  {
    id: "l4q25",
    levelId: 4,
    question: "什么是Hash传递攻击？",
    options: [
      "传递哈希值给其他人",
      "使用哈希直接认证而非明文密码",
      "加密哈希值",
      "解密哈希值"
    ],
    correctAnswers: [1],
    explanation: "Hash传递是使用密码哈希直接进行认证，无需知道明文密码",
    isMultipleChoice: false
  },
  {
    id: "l4q26",
    levelId: 4,
    question: "以下哪些是渗透测试报告的必要内容？",
    options: [
      "漏洞描述",
      "风险等级",
      "修复建议",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "漏洞描述、风险等级、修复建议都是渗透测试报告的必要内容",
    isMultipleChoice: false
  },
  {
    id: "l4q27",
    levelId: 4,
    question: "什么是红队测试？",
    options: [
      "开发团队测试",
      "模拟真实攻击者的全面安全测试",
      "性能测试",
      "功能测试"
    ],
    correctAnswers: [1],
    explanation: "红队测试是模拟真实攻击者进行全面的攻防演练",
    isMultipleChoice: false
  },
  {
    id: "l4q28",
    levelId: 4,
    question: "以下哪些是蓝队的职责？",
    options: [
      "发起攻击",
      "监控和防御攻击",
      "开发软件",
      "管理项目"
    ],
    correctAnswers: [1],
    explanation: "蓝队负责监控、检测和防御攻击，保护系统安全",
    isMultipleChoice: false
  },
  {
    id: "l4q29",
    levelId: 4,
    question: "什么是Cobalt Strike？",
    options: [
      "一种游戏",
      "渗透测试框架和红队工具",
      "杀毒软件",
      "操作系统"
    ],
    correctAnswers: [1],
    explanation: "Cobalt Strike是专业的渗透测试框架和红队协作工具",
    isMultipleChoice: false
  },
  {
    id: "l4q30",
    levelId: 4,
    question: "以下哪些是Webshell的功能？",
    options: [
      "执行命令",
      "文件管理",
      "数据库操作",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "Webshell可以执行命令、管理文件、操作数据库等",
    isMultipleChoice: false
  },
  {
    id: "l4q31",
    levelId: 4,
    question: "什么是沙箱逃逸？",
    options: [
      "逃出沙箱游戏",
      "突破沙箱隔离获取系统权限",
      "创建沙箱",
      "删除沙箱"
    ],
    correctAnswers: [1],
    explanation: "沙箱逃逸是突破沙箱隔离机制获取宿主系统权限",
    isMultipleChoice: false
  },
  {
    id: "l4q32",
    levelId: 4,
    question: "以下哪些是容器安全测试内容？",
    options: [
      "镜像漏洞扫描",
      "容器逃逸测试",
      "配置安全检查",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "镜像扫描、逃逸测试、配置检查都是容器安全测试内容",
    isMultipleChoice: false
  },
  {
    id: "l4q33",
    levelId: 4,
    question: "什么是内存取证？",
    options: [
      "获取内存大小",
      "分析内存数据提取证据",
      "测试内存速度",
      "清理内存"
    ],
    correctAnswers: [1],
    explanation: "内存取证是从内存镜像中提取和分析数字证据的技术",
    isMultipleChoice: false
  },
  {
    id: "l4q34",
    levelId: 4,
    question: "以下哪些是流量分析的目的？",
    options: [
      "分析网络速度",
      "检测异常流量和攻击行为",
      "统计流量大小",
      "限制网络速度"
    ],
    correctAnswers: [1],
    explanation: "流量分析用于检测异常流量模式和潜在的攻击行为",
    isMultipleChoice: false
  },
  {
    id: "l4q35",
    levelId: 4,
    question: "什么是CVE？",
    options: [
      "通用漏洞披露标识符",
      "特定厂商漏洞",
      "软件版本号",
      "补丁编号"
    ],
    correctAnswers: [0],
    explanation: "CVE是Common Vulnerabilities and Exposures（通用漏洞披露）",
    isMultipleChoice: false
  },
  {
    id: "l4q36",
    levelId: 4,
    question: "以下哪些是渗透测试的法律边界？",
    options: [
      "获得书面授权",
      "明确测试范围",
      "保护敏感数据",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "授权、范围、数据保护都是渗透测试必须遵守的法律边界",
    isMultipleChoice: false
  },
  {
    id: "l4q37",
    levelId: 4,
    question: "什么是指纹识别？",
    options: [
      "生物特征识别",
      "识别目标系统和服务版本信息",
      "识别用户身份",
      "识别文件类型"
    ],
    correctAnswers: [1],
    explanation: "指纹识别是识别目标系统、服务和应用程序版本的技术",
    isMultipleChoice: false
  },
  {
    id: "l4q38",
    levelId: 4,
    question: "以下哪些是主动信息收集方式？",
    options: [
      "端口扫描",
      "漏洞扫描",
      "DNS枚举",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "端口扫描、漏洞扫描、DNS枚举都是主动信息收集方式",
    isMultipleChoice: false
  },
  {
    id: "l4q39",
    levelId: 4,
    question: "什么是被动信息收集？",
    options: [
      "直接扫描目标",
      "不直接接触目标获取信息",
      "被动等待攻击",
      "被动防御"
    ],
    correctAnswers: [1],
    explanation: "被动信息收集不直接接触目标，通过公开渠道收集信息",
    isMultipleChoice: false
  },
  {
    id: "l4q40",
    levelId: 4,
    question: "以下哪些是OSINT来源？",
    options: [
      "搜索引擎",
      "社交媒体",
      "公开数据库",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "搜索引擎、社交媒体、公开数据库都是OSINT信息来源",
    isMultipleChoice: false
  },
  {
    id: "l4q41",
    levelId: 4,
    question: "什么是DLL注入？",
    options: [
      "删除DLL文件",
      "将DLL加载到目标进程执行",
      "备份DLL",
      "加密DLL"
    ],
    correctAnswers: [1],
    explanation: "DLL注入是将恶意DLL加载到合法进程中执行的技术",
    isMultipleChoice: false
  },
  {
    id: "l4q42",
    levelId: 4,
    question: "以下哪些是进程注入技术？",
    options: [
      "DLL注入",
      "进程空心化",
      "APC注入",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "DLL注入、进程空心化、APC注入都是进程注入技术",
    isMultipleChoice: false
  },
  {
    id: "l4q43",
    levelId: 4,
    question: "什么是黄金票据攻击？",
    options: [
      "攻击黄金",
      "伪造Kerberos TGT票据获取域控权限",
      "获取黄金会员",
      "票据抽奖"
    ],
    correctAnswers: [1],
    explanation: "黄金票据攻击是伪造Kerberos TGT获取域控制器完全控制",
    isMultipleChoice: false
  },
  {
    id: "l4q44",
    levelId: 4,
    question: "以下哪些是移动应用安全测试内容？",
    options: [
      "反编译分析",
      "数据存储安全",
      "通信安全",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "反编译、数据存储、通信安全都是移动应用安全测试内容",
    isMultipleChoice: false
  },
  {
    id: "l4q45",
    levelId: 4,
    question: "什么是代码审计？",
    options: [
      "审计软件费用",
      "审查源代码发现安全漏洞",
      "审计开发流程",
      "审计代码行数"
    ],
    correctAnswers: [1],
    explanation: "代码审计是通过审查源代码发现安全漏洞的方法",
    isMultipleChoice: false
  },
  {
    id: "l4q46",
    levelId: 4,
    question: "以下哪些是代码审计工具？",
    options: [
      "SonarQube",
      "Fortify",
      "Checkmarx",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "SonarQube、Fortify、Checkmarx都是代码审计工具",
    isMultipleChoice: false
  },
  {
    id: "l4q47",
    levelId: 4,
    question: "什么是ROP攻击？",
    options: [
      "读取密码攻击",
      "面向返回编程攻击",
      "远程操作攻击",
      "重定向攻击"
    ],
    correctAnswers: [1],
    explanation: "ROP是Return-Oriented Programming（面向返回编程）攻击技术",
    isMultipleChoice: false
  },
  {
    id: "l4q48",
    levelId: 4,
    question: "以下哪些是防御绕过技术？",
    options: [
      "ASLR绕过",
      "DEP绕过",
      "CFI绕过",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "ASLR、DEP、CFI绕过都是常见的防御绕过技术",
    isMultipleChoice: false
  },
  {
    id: "l4q49",
    levelId: 4,
    question: "什么是紫队？",
    options: [
      "红色和蓝色混合的团队",
      "红蓝队协作提升安全能力的方法",
      "中立团队",
      "管理层团队"
    ],
    correctAnswers: [1],
    explanation: "紫队是红蓝队协作，分享知识共同提升安全能力的方法",
    isMultipleChoice: false
  },
  {
    id: "l4q50",
    levelId: 4,
    question: "渗透测试的职业道德包括？",
    options: [
      "保密性",
      "合法性",
      "专业性",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "保密、合法、专业都是渗透测试人员应遵守的职业道德",
    isMultipleChoice: false
  },

  // ==================== 等级5：安全架构师 (50题) ====================
  {
    id: "l5q1",
    levelId: 5,
    question: "安全架构设计的第一原则是？",
    options: [
      "功能优先",
      "安全默认",
      "性能优先",
      "成本优先"
    ],
    correctAnswers: [1],
    explanation: "安全架构设计应遵循安全默认原则，默认配置应该是最安全的",
    isMultipleChoice: false
  },
  {
    id: "l5q2",
    levelId: 5,
    question: "以下哪些是零信任架构的核心原则？",
    options: [
      "永不信任，始终验证",
      "最小权限原则",
      "持续监控",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "零信任架构的核心是永不信任、最小权限、持续监控",
    isMultipleChoice: false
  },
  {
    id: "l5q3",
    levelId: 5,
    question: "什么是纵深防御？",
    options: [
      "深入防御",
      "多层次安全防护策略",
      "单点防御",
      "边界防御"
    ],
    correctAnswers: [1],
    explanation: "纵深防御是采用多层安全控制，一层失败有其他层保护",
    isMultipleChoice: false
  },
  {
    id: "l5q4",
    levelId: 5,
    question: "以下哪些是企业安全架构框架？",
    options: [
      "TOGAF",
      "SABSA",
      "NIST CSF",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "TOGAF、SABSA、NIST CSF都是企业安全架构框架",
    isMultipleChoice: false
  },
  {
    id: "l5q5",
    levelId: 5,
    question: "什么是安全域划分？",
    options: [
      "划分安全区域",
      "根据安全需求将网络分域管理",
      "划分管理区域",
      "划分存储区域"
    ],
    correctAnswers: [1],
    explanation: "安全域划分是根据安全需求将网络划分为不同级别的区域",
    isMultipleChoice: false
  },
  {
    id: "l5q6",
    levelId: 5,
    question: "以下哪些是云安全架构的关键组件？",
    options: [
      "身份和访问管理",
      "数据加密",
      "网络隔离",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "IAM、加密、网络隔离都是云安全架构的关键组件",
    isMultipleChoice: false
  },
  {
    id: "l5q7",
    levelId: 5,
    question: "什么是安全信息事件管理(SIEM)？",
    options: [
      "简单的日志管理",
      "收集分析安全事件提供实时监控",
      "邮件管理系统",
      "身份管理系统"
    ],
    correctAnswers: [1],
    explanation: "SIEM收集分析日志和安全事件，提供实时监控和告警",
    isMultipleChoice: false
  },
  {
    id: "l5q8",
    levelId: 5,
    question: "以下哪些是威胁建模的方法？",
    options: [
      "STRIDE",
      "DREAD",
      "PASTA",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "STRIDE、DREAD、PASTA都是威胁建模方法",
    isMultipleChoice: false
  },
  {
    id: "l5q9",
    levelId: 5,
    question: "什么是安全运营中心(SOC)？",
    options: [
      "软件运营中心",
      "监控和响应安全事件的中心化团队",
      "服务中心",
      "运营管理中心"
    ],
    correctAnswers: [1],
    explanation: "SOC是集中监控、检测和响应安全事件的团队和设施",
    isMultipleChoice: false
  },
  {
    id: "l5q10",
    levelId: 5,
    question: "以下哪些是安全编排自动化响应(SOAR)的功能？",
    options: [
      "自动化事件响应",
      "安全工作流编排",
      "威胁情报集成",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "SOAR可以自动化响应、编排工作流、集成威胁情报",
    isMultipleChoice: false
  },
  {
    id: "l5q11",
    levelId: 5,
    question: "什么是微服务安全架构的挑战？",
    options: [
      "服务间通信安全",
      "身份认证复杂性",
      "攻击面扩大",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "微服务面临通信安全、认证复杂、攻击面扩大等挑战",
    isMultipleChoice: false
  },
  {
    id: "l5q12",
    levelId: 5,
    question: "API网关的安全功能包括？",
    options: [
      "认证授权",
      "速率限制",
      "日志审计",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "API网关提供认证授权、速率限制、日志审计等安全功能",
    isMultipleChoice: false
  },
  {
    id: "l5q13",
    levelId: 5,
    question: "什么是服务网格(Service Mesh)？",
    options: [
      "网络服务",
      "处理服务间通信的基础设施层",
      "网格计算",
      "服务列表"
    ],
    correctAnswers: [1],
    explanation: "Service Mesh是处理服务间通信的基础设施层，提供安全等功能",
    isMultipleChoice: false
  },
  {
    id: "l5q14",
    levelId: 5,
    question: "以下哪些是容器安全最佳实践？",
    options: [
      "最小化基础镜像",
      "以非root用户运行",
      "只读文件系统",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "最小镜像、非root运行、只读文件系统都是容器安全最佳实践",
    isMultipleChoice: false
  },
  {
    id: "l5q15",
    levelId: 5,
    question: "什么是Kubernetes安全的三要素？",
    options: [
      "集群安全",
      "容器安全",
      "应用安全",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "K8s安全包括集群、容器和应用三个层面的安全",
    isMultipleChoice: false
  },
  {
    id: "l5q16",
    levelId: 5,
    question: "以下哪些是DevSecOps的核心实践？",
    options: [
      "安全左移",
      "自动化安全测试",
      "持续安全监控",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全左移、自动化测试、持续监控都是DevSecOps核心实践",
    isMultipleChoice: false
  },
  {
    id: "l5q17",
    levelId: 5,
    question: "什么是安全即代码？",
    options: [
      "编写安全代码",
      "用代码定义和管理安全策略",
      "代码审计",
      "安全编码规范"
    ],
    correctAnswers: [1],
    explanation: "安全即代码是用代码定义和管理安全策略及控制",
    isMultipleChoice: false
  },
  {
    id: "l5q18",
    levelId: 5,
    question: "以下哪些是身份和访问管理(IAM)的组件？",
    options: [
      "身份管理",
      "认证",
      "授权",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "IAM包括身份管理、认证、授权等核心组件",
    isMultipleChoice: false
  },
  {
    id: "l5q19",
    levelId: 5,
    question: "什么是特权访问管理(PAM)？",
    options: [
      "普通用户管理",
      "管理和监控特权账户访问",
      "密码管理",
      "网络访问管理"
    ],
    correctAnswers: [1],
    explanation: "PAM用于管理和监控特权账户的访问和使用",
    isMultipleChoice: false
  },
  {
    id: "l5q20",
    levelId: 5,
    question: "以下哪些是数据安全架构的要素？",
    options: [
      "数据分类分级",
      "加密策略",
      "访问控制",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "数据分类、加密策略、访问控制都是数据安全架构要素",
    isMultipleChoice: false
  },
  {
    id: "l5q21",
    levelId: 5,
    question: "什么是数据丢失防护(DLP)？",
    options: [
      "数据备份",
      "防止敏感数据泄露的技术和策略",
      "数据恢复",
      "数据存储"
    ],
    correctAnswers: [1],
    explanation: "DLP是防止敏感数据被泄露、丢失的技术和管理措施",
    isMultipleChoice: false
  },
  {
    id: "l5q22",
    levelId: 5,
    question: "以下哪些是密钥管理的最佳实践？",
    options: [
      "密钥轮换",
      "密钥分离",
      "硬件安全模块",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "密钥轮换、分离、使用HSM都是密钥管理最佳实践",
    isMultipleChoice: false
  },
  {
    id: "l5q23",
    levelId: 5,
    question: "什么是硬件安全模块(HSM)？",
    options: [
      "硬件存储模块",
      "安全存储和处理密钥的硬件设备",
      "硬件监控模块",
      "硬件网络模块"
    ],
    correctAnswers: [1],
    explanation: "HSM是专门用于安全存储和处理密钥的硬件设备",
    isMultipleChoice: false
  },
  {
    id: "l5q24",
    levelId: 5,
    question: "以下哪些是安全架构评审的内容？",
    options: [
      "威胁分析",
      "控制措施评估",
      "合规性检查",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "威胁分析、控制评估、合规检查都是架构评审内容",
    isMultipleChoice: false
  },
  {
    id: "l5q25",
    levelId: 5,
    question: "什么是安全能力成熟度模型？",
    options: [
      "评估安全能力的框架",
      "安全培训模型",
      "安全产品模型",
      "安全流程模型"
    ],
    correctAnswers: [0],
    explanation: "安全能力成熟度模型用于评估组织安全能力的等级",
    isMultipleChoice: false
  },
  {
    id: "l5q26",
    levelId: 5,
    question: "以下哪些是业务连续性计划(BCP)的要素？",
    options: [
      "风险评估",
      "业务影响分析",
      "恢复策略",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "风险评估、业务影响分析、恢复策略都是BCP的要素",
    isMultipleChoice: false
  },
  {
    id: "l5q27",
    levelId: 5,
    question: "什么是灾难恢复计划(DRP)？",
    options: [
      "灾难预测计划",
      "灾难后恢复IT系统的计划",
      "灾难演练计划",
      "灾难保险计划"
    ],
    correctAnswers: [1],
    explanation: "DRP是灾难发生后恢复IT系统和业务运营的计划",
    isMultipleChoice: false
  },
  {
    id: "l5q28",
    levelId: 5,
    question: "以下哪些是安全监控的关键指标？",
    options: [
      "平均检测时间(MTTD)",
      "平均响应时间(MTTR)",
      "安全事件数量",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "MTTD、MTTR、事件数量都是安全监控关键指标",
    isMultipleChoice: false
  },
  {
    id: "l5q29",
    levelId: 5,
    question: "什么是威胁情报平台(TIP)？",
    options: [
      "威胁预测平台",
      "收集分析和共享威胁情报的平台",
      "威胁模拟平台",
      "威胁检测平台"
    ],
    correctAnswers: [1],
    explanation: "TIP用于收集、分析和共享威胁情报信息",
    isMultipleChoice: false
  },
  {
    id: "l5q30",
    levelId: 5,
    question: "以下哪些是安全自动化的场景？",
    options: [
      "自动漏洞扫描",
      "自动事件响应",
      "自动合规检查",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "漏洞扫描、事件响应、合规检查都可以自动化",
    isMultipleChoice: false
  },
  {
    id: "l5q31",
    levelId: 5,
    question: "什么是安全编排？",
    options: [
      "安排安全会议",
      "协调和自动化安全流程",
      "编写安全文档",
      "组织安全培训"
    ],
    correctAnswers: [1],
    explanation: "安全编排是协调和自动化安全工具和流程",
    isMultipleChoice: false
  },
  {
    id: "l5q32",
    levelId: 5,
    question: "以下哪些是第三方风险管理的内容？",
    options: [
      "供应商安全评估",
      "合同安全条款",
      "持续监控",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "供应商评估、合同条款、持续监控都是第三方风险管理内容",
    isMultipleChoice: false
  },
  {
    id: "l5q33",
    levelId: 5,
    question: "什么是安全治理？",
    options: [
      "安全管理",
      "安全管理框架和决策流程",
      "安全技术",
      "安全产品"
    ],
    correctAnswers: [1],
    explanation: "安全治理是组织安全管理的框架、流程和决策机制",
    isMultipleChoice: false
  },
  {
    id: "l5q34",
    levelId: 5,
    question: "以下哪些是安全合规框架？",
    options: [
      "ISO 27001",
      "SOC 2",
      "等保2.0",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "ISO 27001、SOC 2、等保2.0都是安全合规框架",
    isMultipleChoice: false
  },
  {
    id: "l5q35",
    levelId: 5,
    question: "什么是安全风险管理？",
    options: [
      "消除所有风险",
      "识别评估和处置安全风险的过程",
      "转移所有风险",
      "忽略风险"
    ],
    correctAnswers: [1],
    explanation: "安全风险管理是识别、评估、处理和监控风险的系统过程",
    isMultipleChoice: false
  },
  {
    id: "l5q36",
    levelId: 5,
    question: "以下哪些是安全预算规划考虑因素？",
    options: [
      "合规要求",
      "风险评估结果",
      "业务优先级",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "合规要求、风险评估、业务优先级都是预算规划因素",
    isMultipleChoice: false
  },
  {
    id: "l5q37",
    levelId: 5,
    question: "什么是安全意识培训的目标？",
    options: [
      "让员工通过考试",
      "提升员工安全意识降低人为风险",
      "完成培训任务",
      "增加培训成本"
    ],
    correctAnswers: [1],
    explanation: "安全培训目标是提升员工安全意识，降低人为安全风险",
    isMultipleChoice: false
  },
  {
    id: "l5q38",
    levelId: 5,
    question: "以下哪些是安全事件响应阶段？",
    options: [
      "准备、检测、遏制",
      "根除、恢复、总结",
      "报告、处理、关闭",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "事件响应包括准备、检测、遏制、根除、恢复、总结等阶段",
    isMultipleChoice: false
  },
  {
    id: "l5q39",
    levelId: 5,
    question: "什么是安全应急演练？",
    options: [
      "安全培训",
      "模拟安全事件测试响应能力",
      "安全会议",
      "安全检查"
    ],
    correctAnswers: [1],
    explanation: "安全演练通过模拟事件测试组织的应急响应能力",
    isMultipleChoice: false
  },
  {
    id: "l5q40",
    levelId: 5,
    question: "以下哪些是云原生安全的特点？",
    options: [
      "容器安全",
      "不可变基础设施",
      "动态编排安全",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "容器、不可变基础设施、动态编排都是云原生安全特点",
    isMultipleChoice: false
  },
  {
    id: "l5q41",
    levelId: 5,
    question: "什么是安全架构模式？",
    options: [
      "安全产品列表",
      "可复用的安全设计解决方案",
      "安全漏洞模式",
      "安全攻击模式"
    ],
    correctAnswers: [1],
    explanation: "安全架构模式是可复用的、经过验证的安全设计解决方案",
    isMultipleChoice: false
  },
  {
    id: "l5q42",
    levelId: 5,
    question: "以下哪些是网络分段的好处？",
    options: [
      "限制横向移动",
      "隔离安全事件",
      "简化合规要求",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "网络分段可以限制攻击扩散、隔离事件、满足合规",
    isMultipleChoice: false
  },
  {
    id: "l5q43",
    levelId: 5,
    question: "什么是安全度量指标？",
    options: [
      "安全工具数量",
      "衡量安全状态的量化指标",
      "安全人员数量",
      "安全预算金额"
    ],
    correctAnswers: [1],
    explanation: "安全度量指标是用于衡量安全状态和效果的量化指标",
    isMultipleChoice: false
  },
  {
    id: "l5q44",
    levelId: 5,
    question: "以下哪些是安全架构文档的内容？",
    options: [
      "系统架构图",
      "数据流图",
      "安全控制说明",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "架构图、数据流图、安全控制说明都是架构文档内容",
    isMultipleChoice: false
  },
  {
    id: "l5q45",
    levelId: 5,
    question: "什么是安全审计？",
    options: [
      "财务审计",
      "系统评估安全控制有效性",
      "代码审计",
      "人员审计"
    ],
    correctAnswers: [1],
    explanation: "安全审计是系统评估安全控制措施有效性的过程",
    isMultipleChoice: false
  },
  {
    id: "l5q46",
    levelId: 5,
    question: "以下哪些是供应链安全措施？",
    options: [
      "软件成分分析",
      "供应商安全评估",
      "代码签名验证",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "成分分析、供应商评估、代码签名都是供应链安全措施",
    isMultipleChoice: false
  },
  {
    id: "l5q47",
    levelId: 5,
    question: "什么是安全策略框架？",
    options: [
      "安全产品框架",
      "安全方针和策略的层级体系",
      "安全技术框架",
      "安全人员框架"
    ],
    correctAnswers: [1],
    explanation: "安全策略框架是组织安全方针、策略、标准的层级体系",
    isMultipleChoice: false
  },
  {
    id: "l5q48",
    levelId: 5,
    question: "以下哪些是安全架构师的核心能力？",
    options: [
      "技术深度",
      "业务理解",
      "沟通协调",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "技术深度、业务理解、沟通协调都是架构师核心能力",
    isMultipleChoice: false
  },
  {
    id: "l5q49",
    levelId: 5,
    question: "什么是安全投资回报率(ROS)？",
    options: [
      "安全收益与投入的比率",
      "安全产品价格",
      "安全预算金额",
      "安全人员成本"
    ],
    correctAnswers: [0],
    explanation: "ROS是安全投资收益与成本的比率，用于评估安全投资价值",
    isMultipleChoice: false
  },
  {
    id: "l5q50",
    levelId: 5,
    question: "安全架构设计应该平衡的因素包括？",
    options: [
      "安全性",
      "可用性",
      "成本效率",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全架构需要在安全性、可用性、成本之间找到平衡",
    isMultipleChoice: false
  },

  // ==================== 等级6：安全架构学徒 (100题) ====================
  {
    id: "l6q1",
    levelId: 6,
    question: "安全架构设计的核心原则是？",
    options: [
      "功能优先，安全其次",
      "安全默认，纵深防御",
      "性能优先，安全可选",
      "成本优先，安全放后"
    ],
    correctAnswers: [1],
    explanation: "安全架构设计的核心原则是安全默认和纵深防御，确保系统从设计阶段就具备安全性",
    isMultipleChoice: false
  },
  {
    id: "l6q2",
    levelId: 6,
    question: "零信任架构的核心理念是？",
    options: [
      "内部网络可信",
      "永不信任，始终验证",
      "边界防护足够",
      "VPN可以解决所有问题"
    ],
    correctAnswers: [1],
    explanation: "零信任架构的核心是永不信任任何用户或设备，始终进行身份验证和授权",
    isMultipleChoice: false
  },
  {
    id: "l6q3",
    levelId: 6,
    question: "以下哪些是安全架构师需要掌握的技能？",
    options: [
      "业务理解能力",
      "技术架构设计",
      "安全风险评估",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全架构师需要综合掌握业务理解、技术架构设计、安全风险评估等多方面技能",
    isMultipleChoice: false
  },
  {
    id: "l6q4",
    levelId: 6,
    question: "SABSA架构框架的主要特点是什么？",
    options: [
      "只关注技术层面",
      "基于风险驱动的安全架构方法论",
      "只适用于小企业",
      "没有具体实施指南"
    ],
    correctAnswers: [1],
    explanation: "SABSA是基于风险驱动的企业安全架构框架，提供完整的方法论和最佳实践",
    isMultipleChoice: false
  },
  {
    id: "l6q5",
    levelId: 6,
    question: "以下哪些是安全架构评审的关键点？",
    options: [
      "威胁建模分析",
      "安全控制措施评估",
      "合规性检查",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全架构评审需要从威胁建模、控制措施、合规性等多个维度进行评估",
    isMultipleChoice: false
  },
  {
    id: "l6q6",
    levelId: 6,
    question: "什么是安全参考架构？",
    options: [
      "安全产品清单",
      "可复用的安全架构模式和实践",
      "安全培训教材",
      "安全测试工具"
    ],
    correctAnswers: [1],
    explanation: "安全参考架构是经过验证的、可复用的安全架构模式和实践指南",
    isMultipleChoice: false
  },
  {
    id: "l6q7",
    levelId: 6,
    question: "设计安全API架构时应该考虑哪些因素？",
    options: [
      "认证授权机制",
      "速率限制",
      "数据加密传输",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全API架构需要考虑认证授权、速率限制、加密传输等多个安全因素",
    isMultipleChoice: false
  },
  {
    id: "l6q8",
    levelId: 6,
    question: "什么是安全能力成熟度模型？",
    options: [
      "安全产品评测标准",
      "评估组织安全能力等级的框架",
      "安全人员培训大纲",
      "安全预算计算模型"
    ],
    correctAnswers: [1],
    explanation: "安全能力成熟度模型用于评估组织在安全管理、技术、流程等方面的成熟等级",
    isMultipleChoice: false
  },
  {
    id: "l6q9",
    levelId: 6,
    question: "以下哪些是云安全架构的关键组件？",
    options: [
      "身份和访问管理(IAM)",
      "数据加密服务",
      "网络安全组",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "云安全架构包括IAM、数据加密、网络安全组等多个关键安全组件",
    isMultipleChoice: false
  },
  {
    id: "l6q10",
    levelId: 6,
    question: "什么是安全策略框架？",
    options: [
      "安全产品框架",
      "组织安全管理的层级化策略体系",
      "安全技术栈",
      "安全人员组织架构"
    ],
    correctAnswers: [1],
    explanation: "安全策略框架是组织安全管理方针、策略、标准、指南的层级化体系",
    isMultipleChoice: false
  },
  {
    id: "l6q11",
    levelId: 6,
    question: "设计微服务安全架构时面临的主要挑战是？",
    options: [
      "服务间通信安全",
      "身份认证复杂性",
      "攻击面扩大",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "微服务架构面临服务间通信安全、认证复杂、攻击面扩大等多重安全挑战",
    isMultipleChoice: false
  },
  {
    id: "l6q12",
    levelId: 6,
    question: "什么是服务网格(Service Mesh)在安全架构中的作用？",
    options: [
      "提高网络速度",
      "提供服务间通信的安全层",
      "降低系统复杂度",
      "减少代码量"
    ],
    correctAnswers: [1],
    explanation: "Service Mesh提供服务间通信的安全层，包括mTLS加密、身份认证等",
    isMultipleChoice: false
  },
  {
    id: "l6q13",
    levelId: 6,
    question: "以下哪些是容器安全架构的最佳实践？",
    options: [
      "使用最小化基础镜像",
      "以非root用户运行容器",
      "实施网络策略隔离",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "容器安全架构应包括最小镜像、非root运行、网络隔离等最佳实践",
    isMultipleChoice: false
  },
  {
    id: "l6q14",
    levelId: 6,
    question: "什么是Kubernetes安全架构的三层模型？",
    options: [
      "物理层、网络层、应用层",
      "集群安全、容器安全、应用安全",
      "前端、后端、数据库",
      "开发、测试、生产"
    ],
    correctAnswers: [1],
    explanation: "K8s安全架构分为集群安全、容器安全、应用安全三个层次",
    isMultipleChoice: false
  },
  {
    id: "l6q15",
    levelId: 6,
    question: "DevSecOps架构的核心思想是什么？",
    options: [
      "安全是独立的阶段",
      "安全左移，集成到DevOps流程",
      "安全只在上线前检查",
      "安全与开发无关"
    ],
    correctAnswers: [1],
    explanation: "DevSecOps的核心是将安全左移，集成到整个DevOps开发运维流程中",
    isMultipleChoice: false
  },
  {
    id: "l6q16",
    levelId: 6,
    question: "以下哪些是安全即代码(IaC for Security)的应用场景？",
    options: [
      "安全策略代码化管理",
      "安全配置自动化部署",
      "安全合规自动检测",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全即代码可以实现安全策略管理、配置部署、合规检测的自动化",
    isMultipleChoice: false
  },
  {
    id: "l6q17",
    levelId: 6,
    question: "什么是安全运营中心(SOC)架构的核心组件？",
    options: [
      "SIEM系统",
      "威胁情报平台",
      "事件响应流程",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "SOC架构包括SIEM、威胁情报平台、事件响应流程等核心组件",
    isMultipleChoice: false
  },
  {
    id: "l6q18",
    levelId: 6,
    question: "设计安全监控架构时应考虑哪些要素？",
    options: [
      "日志收集与分析",
      "异常检测规则",
      "告警响应流程",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全监控架构需要考虑日志收集、异常检测、告警响应等完整流程",
    isMultipleChoice: false
  },
  {
    id: "l6q19",
    levelId: 6,
    question: "什么是威胁建模在安全架构设计中的作用？",
    options: [
      "编写测试用例",
      "识别潜在威胁并设计缓解措施",
      "评估系统性能",
      "设计用户界面"
    ],
    correctAnswers: [1],
    explanation: "威胁建模用于系统性地识别潜在威胁，并设计相应的安全缓解措施",
    isMultipleChoice: false
  },
  {
    id: "l6q20",
    levelId: 6,
    question: "以下哪些是常见的威胁建模方法？",
    options: [
      "STRIDE",
      "PASTA",
      "Trike",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "STRIDE、PASTA、Trike都是常用的威胁建模方法论",
    isMultipleChoice: false
  },
  {
    id: "l6q21",
    levelId: 6,
    question: "安全架构中的身份和访问管理(IAM)设计应包括哪些要素？",
    options: [
      "身份生命周期管理",
      "认证机制设计",
      "授权策略设计",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "IAM设计应涵盖身份生命周期、认证、授权等完整要素",
    isMultipleChoice: false
  },
  {
    id: "l6q22",
    levelId: 6,
    question: "什么是特权访问管理(PAM)架构的核心目标？",
    options: [
      "管理普通用户权限",
      "控制和监控特权账户访问",
      "提高系统性能",
      "降低管理成本"
    ],
    correctAnswers: [1],
    explanation: "PAM架构的核心目标是控制和监控特权账户的访问和使用",
    isMultipleChoice: false
  },
  {
    id: "l6q23",
    levelId: 6,
    question: "设计数据安全架构时应遵循哪些原则？",
    options: [
      "数据分类分级",
      "加密存储和传输",
      "访问控制最小权限",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "数据安全架构应遵循分类分级、加密保护、最小权限等原则",
    isMultipleChoice: false
  },
  {
    id: "l6q24",
    levelId: 6,
    question: "什么是数据丢失防护(DLP)架构的关键功能？",
    options: [
      "数据备份",
      "监控和阻止敏感数据泄露",
      "数据恢复",
      "数据压缩"
    ],
    correctAnswers: [1],
    explanation: "DLP架构的关键功能是监控敏感数据流动，阻止未授权的数据泄露",
    isMultipleChoice: false
  },
  {
    id: "l6q25",
    levelId: 6,
    question: "密钥管理架构设计应考虑哪些安全因素？",
    options: [
      "密钥生成和存储安全",
      "密钥轮换策略",
      "密钥访问控制",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "密钥管理架构需要考虑生成存储、轮换策略、访问控制等安全因素",
    isMultipleChoice: false
  },
  {
    id: "l6q26",
    levelId: 6,
    question: "什么是硬件安全模块(HSM)在安全架构中的作用？",
    options: [
      "加速网络传输",
      "安全存储和处理密钥",
      "提供存储空间",
      "提高CPU性能"
    ],
    correctAnswers: [1],
    explanation: "HSM是专用于安全存储和处理加密密钥的硬件设备",
    isMultipleChoice: false
  },
  {
    id: "l6q27",
    levelId: 6,
    question: "网络安全架构设计中的区域划分原则是什么？",
    options: [
      "所有设备放在同一区域",
      "根据安全等级划分不同区域并实施隔离",
      "按物理位置划分",
      "按部门划分"
    ],
    correctAnswers: [1],
    explanation: "网络安全架构应根据安全等级划分区域，实施隔离和访问控制",
    isMultipleChoice: false
  },
  {
    id: "l6q28",
    levelId: 6,
    question: "以下哪些是网络边界安全架构的关键组件？",
    options: [
      "防火墙",
      "入侵检测系统(IDS)",
      "Web应用防火墙(WAF)",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "网络边界安全架构包括防火墙、IDS、WAF等多个关键组件",
    isMultipleChoice: false
  },
  {
    id: "l6q29",
    levelId: 6,
    question: "什么是软件定义边界(SDP)架构？",
    options: [
      "传统VPN的升级版",
      "基于身份的网络访问控制架构",
      "一种新的防火墙",
      "网络监控工具"
    ],
    correctAnswers: [1],
    explanation: "SDP是基于身份而非网络位置的访问控制架构，实现零信任网络访问",
    isMultipleChoice: false
  },
  {
    id: "l6q30",
    levelId: 6,
    question: "安全架构中的应急响应设计应包括哪些要素？",
    options: [
      "事件检测机制",
      "响应流程设计",
      "恢复预案",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "应急响应架构应包括检测机制、响应流程、恢复预案等完整要素",
    isMultipleChoice: false
  },
  {
    id: "l6q31",
    levelId: 6,
    question: "什么是业务连续性架构设计的目标？",
    options: [
      "提高系统性能",
      "确保关键业务在灾难后能够持续运行",
      "降低IT成本",
      "简化系统架构"
    ],
    correctAnswers: [1],
    explanation: "业务连续性架构的目标是确保关键业务功能在灾难事件后能够持续运行",
    isMultipleChoice: false
  },
  {
    id: "l6q32",
    levelId: 6,
    question: "灾难恢复(DR)架构设计的关键指标是？",
    options: [
      "RTO和RPO",
      "CPU和内存使用率",
      "网络带宽",
      "存储容量"
    ],
    correctAnswers: [0],
    explanation: "DR架构设计的关键指标是RTO(恢复时间目标)和RPO(恢复点目标)",
    isMultipleChoice: false
  },
  {
    id: "l6q33",
    levelId: 6,
    question: "第三方风险管理架构应包括哪些关键流程？",
    options: [
      "供应商安全评估",
      "持续监控",
      "风险评估报告",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "第三方风险管理架构包括评估、监控、报告等完整流程",
    isMultipleChoice: false
  },
  {
    id: "l6q34",
    levelId: 6,
    question: "安全架构中的供应链安全设计应考虑哪些风险？",
    options: [
      "开源组件漏洞",
      "供应商安全能力",
      "交付过程安全",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "供应链安全架构需要考虑组件漏洞、供应商能力、交付安全等风险",
    isMultipleChoice: false
  },
  {
    id: "l6q35",
    levelId: 6,
    question: "什么是安全编排自动化响应(SOAR)架构？",
    options: [
      "安全培训系统",
      "自动化安全事件响应和编排的平台",
      "漏洞扫描工具",
      "入侵检测系统"
    ],
    correctAnswers: [1],
    explanation: "SOAR是自动化安全事件响应、编排工作流的安全平台架构",
    isMultipleChoice: false
  },
  {
    id: "l6q36",
    levelId: 6,
    question: "威胁情报平台架构的核心功能是？",
    options: [
      "收集和分析威胁情报",
      "与其他安全工具集成",
      "支持决策和响应",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "威胁情报平台架构包括情报收集分析、工具集成、决策支持等核心功能",
    isMultipleChoice: false
  },
  {
    id: "l6q37",
    levelId: 6,
    question: "安全架构中的红蓝对抗演练架构应如何设计？",
    options: [
      "只进行红队测试",
      "建立持续的对抗机制和反馈闭环",
      "只进行蓝队防守",
      "一次性测试即可"
    ],
    correctAnswers: [1],
    explanation: "红蓝对抗架构应建立持续的对抗机制和反馈闭环，持续提升安全能力",
    isMultipleChoice: false
  },
  {
    id: "l6q38",
    levelId: 6,
    question: "什么是安全度量指标体系架构？",
    options: [
      "安全预算计算",
      "量化评估安全状态和效果的指标体系",
      "安全人员考核",
      "安全产品评分"
    ],
    correctAnswers: [1],
    explanation: "安全度量指标体系架构用于量化评估安全状态、效果和成熟度",
    isMultipleChoice: false
  },
  {
    id: "l6q39",
    levelId: 6,
    question: "安全架构中的合规管理架构应包括哪些要素？",
    options: [
      "法规要求识别",
      "控制措施映射",
      "合规状态监控",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "合规管理架构包括法规识别、控制映射、状态监控等完整要素",
    isMultipleChoice: false
  },
  {
    id: "l6q40",
    levelId: 6,
    question: "什么是安全架构治理？",
    options: [
      "安全产品管理",
      "安全架构决策、监督和持续改进的管理框架",
      "安全团队管理",
      "安全预算管理"
    ],
    correctAnswers: [1],
    explanation: "安全架构治理是安全架构决策、监督、持续改进的管理框架和流程",
    isMultipleChoice: false
  },
  {
    id: "l6q41",
    levelId: 6,
    question: "物联网(IoT)安全架构设计的主要挑战是？",
    options: [
      "设备数量庞大且多样",
      "设备计算资源有限",
      "固件更新困难",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "IoT安全架构面临设备多样、资源有限、更新困难等多重挑战",
    isMultipleChoice: false
  },
  {
    id: "l6q42",
    levelId: 6,
    question: "工业控制系统(ICS)安全架构的特点是？",
    options: [
      "可用性优先",
      "实时性要求高",
      "传统安全措施难以适用",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "ICS安全架构具有可用性优先、实时性高、传统安全不适用的特点",
    isMultipleChoice: false
  },
  {
    id: "l6q43",
    levelId: 6,
    question: "移动安全架构设计应考虑哪些特殊因素？",
    options: [
      "设备丢失风险",
      "应用沙箱机制",
      "移动网络环境",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "移动安全架构需要考虑设备丢失、沙箱机制、移动网络等特殊因素",
    isMultipleChoice: false
  },
  {
    id: "l6q44",
    levelId: 6,
    question: "安全架构中的API网关设计应具备哪些安全功能？",
    options: [
      "认证授权",
      "流量控制",
      "日志审计",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "API网关安全架构应具备认证授权、流量控制、日志审计等安全功能",
    isMultipleChoice: false
  },
  {
    id: "l6q45",
    levelId: 6,
    question: "什么是安全架构的弹性设计？",
    options: [
      "提高系统性能",
      "确保系统在攻击后能够快速恢复和适应",
      "降低系统复杂度",
      "减少安全投入"
    ],
    correctAnswers: [1],
    explanation: "安全架构弹性设计确保系统在遭受攻击后能够快速恢复和适应新威胁",
    isMultipleChoice: false
  },
  {
    id: "l6q46",
    levelId: 6,
    question: "安全架构中的日志管理架构应如何设计？",
    options: [
      "集中式日志收集",
      "标准化日志格式",
      "安全事件关联分析",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "日志管理架构应包括集中收集、标准化格式、事件关联分析等设计",
    isMultipleChoice: false
  },
  {
    id: "l6q47",
    levelId: 6,
    question: "什么是安全架构中的数据主权设计？",
    options: [
      "数据所有权管理",
      "确保数据符合特定地区的法律要求",
      "数据备份策略",
      "数据加密方式"
    ],
    correctAnswers: [1],
    explanation: "数据主权设计确保数据存储和处理符合特定地区的法律法规要求",
    isMultipleChoice: false
  },
  {
    id: "l6q48",
    levelId: 6,
    question: "多云安全架构设计面临的主要挑战是？",
    options: [
      "不同云平台安全机制差异",
      "统一的可见性和控制",
      "数据跨云传输安全",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "多云安全架构面临平台差异、统一管控、数据传输安全等挑战",
    isMultipleChoice: false
  },
  {
    id: "l6q49",
    levelId: 6,
    question: "安全架构中的安全意识培训架构应如何设计？",
    options: [
      "一次性培训即可",
      "持续的培训体系和效果评估机制",
      "只培训技术人员",
      "只发培训资料"
    ],
    correctAnswers: [1],
    explanation: "安全意识培训架构应设计持续培训体系和效果评估机制",
    isMultipleChoice: false
  },
  {
    id: "l6q50",
    levelId: 6,
    question: "什么是安全架构中的技术债务管理？",
    options: [
      "管理安全预算",
      "识别和管理安全技术债务以降低风险",
      "管理安全人员",
      "管理安全工具"
    ],
    correctAnswers: [1],
    explanation: "安全技术债务管理是识别和管理遗留的安全问题，降低潜在风险",
    isMultipleChoice: false
  },
  {
    id: "l6q51",
    levelId: 6,
    question: "安全架构中的风险管理框架应如何与业务对齐？",
    options: [
      "独立于业务目标",
      "基于业务影响评估确定风险优先级",
      "只关注技术风险",
      "风险管理与业务无关"
    ],
    correctAnswers: [1],
    explanation: "风险管理框架应基于业务影响评估，将风险管理与业务目标对齐",
    isMultipleChoice: false
  },
  {
    id: "l6q52",
    levelId: 6,
    question: "什么是安全架构中的安全投资回报(ROS)分析？",
    options: [
      "计算安全产品价格",
      "评估安全投入的价值和效果",
      "计算安全人员成本",
      "统计安全事件数量"
    ],
    correctAnswers: [1],
    explanation: "ROS分析用于评估安全投入的价值和效果，支持安全投资决策",
    isMultipleChoice: false
  },
  {
    id: "l6q53",
    levelId: 6,
    question: "安全架构中的渗透测试管理架构应包括哪些要素？",
    options: [
      "测试范围定义",
      "测试频率规划",
      "修复跟踪流程",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "渗透测试管理架构包括范围定义、频率规划、修复跟踪等完整要素",
    isMultipleChoice: false
  },
  {
    id: "l6q54",
    levelId: 6,
    question: "什么是安全架构中的漏洞管理生命周期？",
    options: [
      "只进行漏洞扫描",
      "从发现到修复的完整闭环管理流程",
      "只进行漏洞修复",
      "漏洞管理不需要流程"
    ],
    correctAnswers: [1],
    explanation: "漏洞管理生命周期是从发现、评估、优先级排序到修复验证的完整闭环",
    isMultipleChoice: false
  },
  {
    id: "l6q55",
    levelId: 6,
    question: "安全架构中的补丁管理架构应考虑哪些因素？",
    options: [
      "补丁测试流程",
      "部署时间窗口",
      "回滚机制",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "补丁管理架构需要考虑测试流程、部署窗口、回滚机制等因素",
    isMultipleChoice: false
  },
  {
    id: "l6q56",
    levelId: 6,
    question: "什么是安全架构中的变更管理安全控制？",
    options: [
      "禁止所有变更",
      "确保变更经过安全评估和授权的流程",
      "只监控变更",
      "变更不需要安全控制"
    ],
    correctAnswers: [1],
    explanation: "变更管理安全控制确保所有变更经过安全评估、授权和记录",
    isMultipleChoice: false
  },
  {
    id: "l6q57",
    levelId: 6,
    question: "安全架构中的配置管理安全应如何设计？",
    options: [
      "手动管理配置",
      "自动化配置管理和基线合规检测",
      "不需要配置管理",
      "只管理网络配置"
    ],
    correctAnswers: [1],
    explanation: "配置管理安全应实现自动化配置管理和基线合规检测",
    isMultipleChoice: false
  },
  {
    id: "l6q58",
    levelId: 6,
    question: "什么是安全架构中的安全例外管理？",
    options: [
      "忽略安全例外",
      "管理因业务需求临时偏离安全策略的情况",
      "禁止所有例外",
      "例外不需要管理"
    ],
    correctAnswers: [1],
    explanation: "安全例外管理是对因业务需求临时偏离安全策略的情况进行审批和跟踪",
    isMultipleChoice: false
  },
  {
    id: "l6q59",
    levelId: 6,
    question: "安全架构中的安全意识文化建设应如何推进？",
    options: [
      "只靠惩罚措施",
      "通过培训、沟通、激励建立全员安全意识",
      "只培训新员工",
      "安全文化无法建立"
    ],
    correctAnswers: [1],
    explanation: "安全意识文化建设应通过培训、沟通、激励等方式建立全员安全意识",
    isMultipleChoice: false
  },
  {
    id: "l6q60",
    levelId: 6,
    question: "什么是安全架构中的安全沟通机制？",
    options: [
      "只在出事后沟通",
      "建立安全信息在组织内有效传递的渠道和流程",
      "只向上级汇报",
      "安全不需要沟通"
    ],
    correctAnswers: [1],
    explanation: "安全沟通机制是建立安全信息在组织内有效传递的渠道和流程",
    isMultipleChoice: false
  },
  {
    id: "l6q61",
    levelId: 6,
    question: "安全架构中的安全预算规划应基于什么？",
    options: [
      "随意分配",
      "基于风险评估和业务优先级",
      "平均分配",
      "只看历史预算"
    ],
    correctAnswers: [1],
    explanation: "安全预算规划应基于风险评估结果和业务优先级进行合理分配",
    isMultipleChoice: false
  },
  {
    id: "l6q62",
    levelId: 6,
    question: "什么是安全架构中的安全人才发展计划？",
    options: [
      "只招聘外部人才",
      "建立安全人员的招聘、培训、发展体系",
      "不需要培训",
      "人才发展不重要"
    ],
    correctAnswers: [1],
    explanation: "安全人才发展计划是建立安全人员的招聘、培训、职业发展体系",
    isMultipleChoice: false
  },
  {
    id: "l6q63",
    levelId: 6,
    question: "安全架构中的安全外包管理应考虑哪些风险？",
    options: [
      "外包商安全能力",
      "数据访问权限",
      "服务质量监控",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全外包管理需要考虑外包商能力、数据权限、服务质量等风险",
    isMultipleChoice: false
  },
  {
    id: "l6q64",
    levelId: 6,
    question: "什么是安全架构中的安全审计管理？",
    options: [
      "只进行一次审计",
      "规划和管理内部、外部安全审计活动",
      "审计不需要管理",
      "只审计网络设备"
    ],
    correctAnswers: [1],
    explanation: "安全审计管理是规划和管理内外部安全审计活动的框架和流程",
    isMultipleChoice: false
  },
  {
    id: "l6q65",
    levelId: 6,
    question: "安全架构中的安全创新管理应如何推进？",
    options: [
      "维持现状不创新",
      "鼓励安全技术创新和最佳实践探索",
      "只购买新产品",
      "创新风险太大"
    ],
    correctAnswers: [1],
    explanation: "安全创新管理应鼓励安全技术创新和最佳实践的探索与应用",
    isMultipleChoice: false
  },
  {
    id: "l6q66",
    levelId: 6,
    question: "什么是安全架构中的安全知识管理？",
    options: [
      "只保存文档",
      "收集、整理和共享安全知识资产",
      "知识不重要",
      "只培训不存档"
    ],
    correctAnswers: [1],
    explanation: "安全知识管理是收集、整理、共享组织安全知识资产的过程",
    isMultipleChoice: false
  },
  {
    id: "l6q67",
    levelId: 6,
    question: "安全架构中的安全指标报告应包含哪些内容？",
    options: [
      "安全状态概览",
      "风险趋势分析",
      "合规状态",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全指标报告应包含安全状态、风险趋势、合规状态等综合信息",
    isMultipleChoice: false
  },
  {
    id: "l6q68",
    levelId: 6,
    question: "什么是安全架构中的安全决策框架？",
    options: [
      "随意决策",
      "为安全相关决策提供结构化方法",
      "只由管理层决策",
      "不需要决策框架"
    ],
    correctAnswers: [1],
    explanation: "安全决策框架为安全相关决策提供结构化、可重复的方法和流程",
    isMultipleChoice: false
  },
  {
    id: "l6q69",
    levelId: 6,
    question: "安全架构中的安全服务目录应包括什么？",
    options: [
      "安全产品清单",
      "安全服务的定义、级别和交付标准",
      "安全人员名单",
      "安全预算列表"
    ],
    correctAnswers: [1],
    explanation: "安全服务目录包括安全服务的定义、服务级别和交付标准",
    isMultipleChoice: false
  },
  {
    id: "l6q70",
    levelId: 6,
    question: "什么是安全架构中的安全需求管理？",
    options: [
      "不考虑安全需求",
      "收集、分析和优先级排序安全需求",
      "需求管理不重要",
      "只关注功能需求"
    ],
    correctAnswers: [1],
    explanation: "安全需求管理是收集、分析、优先级排序和跟踪安全需求的过程",
    isMultipleChoice: false
  },
  {
    id: "l6q71",
    levelId: 6,
    question: "安全架构中的安全架构模式库应包含什么？",
    options: [
      "安全产品清单",
      "经过验证的可复用安全架构模式",
      "安全人员简历",
      "安全预算模板"
    ],
    correctAnswers: [1],
    explanation: "安全架构模式库包含经过验证的、可复用的安全架构设计模式",
    isMultipleChoice: false
  },
  {
    id: "l6q72",
    levelId: 6,
    question: "什么是安全架构中的安全参考模型？",
    options: [
      "安全产品说明书",
      "描述安全架构概念和组件的标准模型",
      "安全测试方案",
      "安全培训大纲"
    ],
    correctAnswers: [1],
    explanation: "安全参考模型是描述安全架构概念、组件和关系的标准模型",
    isMultipleChoice: false
  },
  {
    id: "l6q73",
    levelId: 6,
    question: "安全架构中的安全设计原则有哪些？",
    options: [
      "最小权限原则",
      "纵深防御原则",
      "安全默认原则",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全设计原则包括最小权限、纵深防御、安全默认等多个原则",
    isMultipleChoice: false
  },
  {
    id: "l6q74",
    levelId: 6,
    question: "什么是安全架构中的安全控制框架？",
    options: [
      "安全产品框架",
      "组织安全控制措施的结构化体系",
      "安全人员框架",
      "安全流程图"
    ],
    correctAnswers: [1],
    explanation: "安全控制框架是组织安全控制措施的结构化体系和管理方法",
    isMultipleChoice: false
  },
  {
    id: "l6q75",
    levelId: 6,
    question: "安全架构中的安全能力建设应如何规划？",
    options: [
      "只购买工具",
      "综合规划人员、流程、技术能力发展",
      "只培训人员",
      "能力建设不重要"
    ],
    correctAnswers: [1],
    explanation: "安全能力建设应综合规划人员、流程、技术三方面的发展",
    isMultipleChoice: false
  },
  {
    id: "l6q76",
    levelId: 6,
    question: "什么是安全架构中的安全战略规划？",
    options: [
      "年度计划",
      "与组织战略对齐的中长期安全发展规划",
      "临时计划",
      "项目计划"
    ],
    correctAnswers: [1],
    explanation: "安全战略规划是与组织战略对齐的中长期安全发展路线图",
    isMultipleChoice: false
  },
  {
    id: "l6q77",
    levelId: 6,
    question: "安全架构中的安全组织架构设计应考虑哪些因素？",
    options: [
      "职责分离",
      "汇报关系",
      "跨部门协作",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全组织架构设计需要考虑职责分离、汇报关系、跨部门协作等因素",
    isMultipleChoice: false
  },
  {
    id: "l6q78",
    levelId: 6,
    question: "什么是安全架构中的安全文化建设？",
    options: [
      "标语口号",
      "将安全意识融入组织价值观和行为准则",
      "安全培训",
      "惩罚机制"
    ],
    correctAnswers: [1],
    explanation: "安全文化建设是将安全意识融入组织价值观和行为准则的过程",
    isMultipleChoice: false
  },
  {
    id: "l6q79",
    levelId: 6,
    question: "安全架构中的安全绩效管理应如何设计？",
    options: [
      "只考核安全团队",
      "建立安全相关的关键绩效指标和考核机制",
      "不进行考核",
      "只考核技术指标"
    ],
    correctAnswers: [1],
    explanation: "安全绩效管理应建立安全相关的KPI和考核机制",
    isMultipleChoice: false
  },
  {
    id: "l6q80",
    levelId: 6,
    question: "什么是安全架构中的安全成熟度评估？",
    options: [
      "产品测评",
      "评估组织安全管理和技术能力的成熟等级",
      "人员测评",
      "系统测评"
    ],
    correctAnswers: [1],
    explanation: "安全成熟度评估是评估组织安全管理和技术能力的成熟等级",
    isMultipleChoice: false
  },
  {
    id: "l6q81",
    levelId: 6,
    question: "安全架构中的安全基准应包含哪些内容？",
    options: [
      "配置基准",
      "流程基准",
      "能力基准",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全基准应包含配置、流程、能力等多方面的标准要求",
    isMultipleChoice: false
  },
  {
    id: "l6q82",
    levelId: 6,
    question: "什么是安全架构中的安全路线图？",
    options: [
      "年度计划表",
      "安全能力发展的时间计划和里程碑",
      "项目计划",
      "预算计划"
    ],
    correctAnswers: [1],
    explanation: "安全路线图是安全能力发展的时间计划和关键里程碑",
    isMultipleChoice: false
  },
  {
    id: "l6q83",
    levelId: 6,
    question: "安全架构中的安全项目组合管理应如何进行？",
    options: [
      "随意选择项目",
      "基于优先级和资源进行安全项目规划和执行",
      "只做一个项目",
      "项目不需要管理"
    ],
    correctAnswers: [1],
    explanation: "安全项目组合管理应基于优先级和资源进行项目规划和执行",
    isMultipleChoice: false
  },
  {
    id: "l6q84",
    levelId: 6,
    question: "什么是安全架构中的安全架构演进？",
    options: [
      "保持现状",
      "根据威胁和技术发展持续优化安全架构",
      "一次性设计",
      "架构不需要演进"
    ],
    correctAnswers: [1],
    explanation: "安全架构演进是根据威胁和技术发展持续优化安全架构的过程",
    isMultipleChoice: false
  },
  {
    id: "l6q85",
    levelId: 6,
    question: "安全架构中的安全架构文档应包含哪些内容？",
    options: [
      "架构设计文档",
      "技术标准文档",
      "流程指南文档",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全架构文档应包含架构设计、技术标准、流程指南等完整内容",
    isMultipleChoice: false
  },
  {
    id: "l6q86",
    levelId: 6,
    question: "什么是安全架构中的安全架构评审委员会？",
    options: [
      "技术团队",
      "负责审核和批准重大安全架构决策的组织",
      "管理部门",
      "审计团队"
    ],
    correctAnswers: [1],
    explanation: "安全架构评审委员会是负责审核和批准重大安全架构决策的组织",
    isMultipleChoice: false
  },
  {
    id: "l6q87",
    levelId: 6,
    question: "安全架构中的安全架构工具链应包括哪些？",
    options: [
      "威胁建模工具",
      "架构设计工具",
      "安全测试工具",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全架构工具链应包括威胁建模、架构设计、安全测试等工具",
    isMultipleChoice: false
  },
  {
    id: "l6q88",
    levelId: 6,
    question: "什么是安全架构中的安全即服务(SecaaS)？",
    options: [
      "安全产品",
      "以服务形式提供的安全能力",
      "安全培训",
      "安全咨询"
    ],
    correctAnswers: [1],
    explanation: "安全即服务(SecaaS)是以服务形式提供的安全能力和解决方案",
    isMultipleChoice: false
  },
  {
    id: "l6q89",
    levelId: 6,
    question: "安全架构中的安全编排应如何实现？",
    options: [
      "手动操作",
      "自动化协调安全工具和流程",
      "不需要编排",
      "只使用一个工具"
    ],
    correctAnswers: [1],
    explanation: "安全编排是通过自动化协调多个安全工具和流程的工作流",
    isMultipleChoice: false
  },
  {
    id: "l6q90",
    levelId: 6,
    question: "什么是安全架构中的安全可视化？",
    options: [
      "制作PPT",
      "以图形化方式展示安全状态和趋势",
      "安全培训",
      "安全报告"
    ],
    correctAnswers: [1],
    explanation: "安全可视化是以图形化方式展示安全状态、趋势和关键指标",
    isMultipleChoice: false
  },
  {
    id: "l6q91",
    levelId: 6,
    question: "安全架构中的安全数据治理应关注什么？",
    options: [
      "数据质量",
      "数据安全",
      "数据生命周期管理",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全数据治理应关注安全相关数据的质量、安全和生命周期管理",
    isMultipleChoice: false
  },
  {
    id: "l6q92",
    levelId: 6,
    question: "什么是安全架构中的安全集成架构？",
    options: [
      "安全产品集成",
      "安全系统与业务系统的集成设计",
      "网络集成",
      "数据集成"
    ],
    correctAnswers: [1],
    explanation: "安全集成架构是安全系统与业务系统、IT基础设施的集成设计方案",
    isMultipleChoice: false
  },
  {
    id: "l6q93",
    levelId: 6,
    question: "安全架构中的安全分层设计应如何进行？",
    options: [
      "只设计一层",
      "在网络、主机、应用等各层实施安全控制",
      "只关注网络层",
      "分层不重要"
    ],
    correctAnswers: [1],
    explanation: "安全分层设计是在网络、主机、应用等各层实施相应的安全控制",
    isMultipleChoice: false
  },
  {
    id: "l6q94",
    levelId: 6,
    question: "什么是安全架构中的安全域划分？",
    options: [
      "地理划分",
      "根据安全需求划分逻辑或物理区域",
      "部门划分",
      "功能划分"
    ],
    correctAnswers: [1],
    explanation: "安全域划分是根据安全需求将系统划分为不同安全等级的区域",
    isMultipleChoice: false
  },
  {
    id: "l6q95",
    levelId: 6,
    question: "安全架构中的安全边界设计应考虑哪些因素？",
    options: [
      "信任边界",
      "数据流边界",
      "管理边界",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全边界设计应考虑信任边界、数据流边界、管理边界等因素",
    isMultipleChoice: false
  },
  {
    id: "l6q96",
    levelId: 6,
    question: "什么是安全架构中的安全抽象层？",
    options: [
      "软件抽象",
      "隐藏复杂性提供统一安全接口的层",
      "硬件抽象",
      "网络抽象"
    ],
    correctAnswers: [1],
    explanation: "安全抽象层是隐藏底层复杂性、提供统一安全接口的设计层",
    isMultipleChoice: false
  },
  {
    id: "l6q97",
    levelId: 6,
    question: "安全架构中的安全模块化设计有什么优势？",
    options: [
      "易于维护",
      "灵活组合",
      "便于升级",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全模块化设计具有易于维护、灵活组合、便于升级的优势",
    isMultipleChoice: false
  },
  {
    id: "l6q98",
    levelId: 6,
    question: "什么是安全架构中的安全扩展性设计？",
    options: [
      "增加硬件",
      "确保安全架构能够适应未来发展需求",
      "增加人员",
      "增加预算"
    ],
    correctAnswers: [1],
    explanation: "安全扩展性设计确保安全架构能够适应未来的发展和需求变化",
    isMultipleChoice: false
  },
  {
    id: "l6q99",
    levelId: 6,
    question: "安全架构中的安全容错设计应如何实现？",
    options: [
      "禁止错误发生",
      "设计冗余和故障恢复机制",
      "忽略错误",
      "只依赖备份"
    ],
    correctAnswers: [1],
    explanation: "安全容错设计是通过冗余和故障恢复机制确保系统在故障时仍能运行",
    isMultipleChoice: false
  },
  {
    id: "l6q100",
    levelId: 6,
    question: "安全架构师最重要的能力是什么？",
    options: [
      "技术能力",
      "业务理解能力",
      "沟通协调能力",
      "以上都是，需要综合平衡"
    ],
    correctAnswers: [3],
    explanation: "安全架构师需要综合平衡技术能力、业务理解能力和沟通协调能力",
    isMultipleChoice: false
  },

  // ==================== 等级7：安全守塔大魔王 (100题) ====================
  {
    id: "l7q1",
    levelId: 7,
    question: "作为企业安全负责人，制定安全战略时应首先考虑什么？",
    options: [
      "购买最先进的安全产品",
      "与企业业务战略和风险偏好对齐",
      "招聘更多安全人员",
      "建立庞大的安全团队"
    ],
    correctAnswers: [1],
    explanation: "安全战略必须与企业业务战略和风险偏好对齐，确保安全投资服务于业务目标",
    isMultipleChoice: false
  },
  {
    id: "l7q2",
    levelId: 7,
    question: "在安全治理中，如何有效平衡安全投入与业务发展？",
    options: [
      "不惜一切代价投入安全",
      "基于风险评估结果制定风险接受策略",
      "完全依赖外包",
      "忽略安全投入"
    ],
    correctAnswers: [1],
    explanation: "应基于风险评估制定风险接受策略，在安全投入和业务发展间找到平衡点",
    isMultipleChoice: false
  },
  {
    id: "l7q3",
    levelId: 7,
    question: "面对重大安全事件，安全负责人应首先做什么？",
    options: [
      "立即对外发布公告",
      "启动事件响应流程并通知相关决策层",
      "追究责任人",
      "关闭所有系统"
    ],
    correctAnswers: [1],
    explanation: "安全负责人应首先启动事件响应流程，同时及时通知相关决策层",
    isMultipleChoice: false
  },
  {
    id: "l7q4",
    levelId: 7,
    question: "如何建立有效的安全度量指标体系？",
    options: [
      "只统计安全事件数量",
      "建立与业务关联的多层次指标体系",
      "只考核技术指标",
      "不需要度量指标"
    ],
    correctAnswers: [1],
    explanation: "有效安全度量指标应与业务目标关联，建立多层次的指标体系",
    isMultipleChoice: false
  },
  {
    id: "l7q5",
    levelId: 7,
    question: "安全预算规划最重要的依据是什么？",
    options: [
      "历史预算",
      "风险评估结果和业务优先级",
      "竞争对手投入",
      "供应商推荐"
    ],
    correctAnswers: [1],
    explanation: "安全预算规划应基于风险评估结果和业务优先级进行科学分配",
    isMultipleChoice: false
  },
  {
    id: "l7q6",
    levelId: 7,
    question: "如何有效推动安全文化建设？",
    options: [
      "只依靠惩罚措施",
      "高层支持、持续培训、激励机制相结合",
      "只进行培训",
      "文化无法建设"
    ],
    correctAnswers: [1],
    explanation: "安全文化建设需要高层支持、持续培训、激励机制等综合手段",
    isMultipleChoice: false
  },
  {
    id: "l7q7",
    levelId: 7,
    question: "面对新技术带来的安全风险，安全负责人应如何应对？",
    options: [
      "禁止所有新技术",
      "评估风险并制定相应的安全策略",
      "忽略新技术风险",
      "完全依赖供应商"
    ],
    correctAnswers: [1],
    explanation: "应主动评估新技术带来的风险，并制定相应的安全策略和控制措施",
    isMultipleChoice: false
  },
  {
    id: "l7q8",
    levelId: 7,
    question: "如何有效管理第三方安全风险？",
    options: [
      "完全信任第三方",
      "建立评估、监控、应急响应的全流程管理",
      "禁止使用第三方",
      "只签订合同即可"
    ],
    correctAnswers: [1],
    explanation: "第三方风险管理应建立评估、持续监控、应急响应的全流程管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q9",
    levelId: 7,
    question: "安全团队组织架构设计应考虑哪些关键因素？",
    options: [
      "职责分离",
      "技能互补",
      "汇报关系清晰",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "安全团队架构设计需要考虑职责分离、技能互补、汇报关系等因素",
    isMultipleChoice: false
  },
  {
    id: "l7q10",
    levelId: 7,
    question: "如何评估安全投资回报(ROS)？",
    options: [
      "只计算安全产品成本",
      "评估安全投入降低的风险损失和带来的业务价值",
      "只统计安全事件减少数量",
      "ROS无法评估"
    ],
    correctAnswers: [1],
    explanation: "ROS评估应综合考虑安全投入降低的风险损失和带来的业务价值",
    isMultipleChoice: false
  },
  {
    id: "l7q11",
    levelId: 7,
    question: "建立安全运营中心(SOC)需要哪些核心要素？",
    options: [
      "先进的SIEM系统",
      "专业的人员和完善的流程",
      "威胁情报",
      "以上都是"
    ],
    correctAnswers: [3],
    explanation: "SOC建设需要人员、流程、技术(如SIEM、威胁情报)等核心要素",
    isMultipleChoice: false
  },
  {
    id: "l7q12",
    levelId: 7,
    question: "如何有效管理安全人才发展？",
    options: [
      "只招聘外部人才",
      "建立职业发展通道和持续培训体系",
      "只依靠内部培养",
      "人才不重要"
    ],
    correctAnswers: [1],
    explanation: "安全人才发展应建立明确的职业发展通道和持续的培训体系",
    isMultipleChoice: false
  },
  {
    id: "l7q13",
    levelId: 7,
    question: "面对APT攻击，企业应采取什么策略？",
    options: [
      "依赖单一防护措施",
      "建立纵深防御和持续检测响应能力",
      "只关注边界防护",
      "忽视APT威胁"
    ],
    correctAnswers: [1],
    explanation: "面对APT应建立纵深防御体系和持续的检测响应能力",
    isMultipleChoice: false
  },
  {
    id: "l7q14",
    levelId: 7,
    question: "如何建立有效的漏洞管理流程？",
    options: [
      "只扫描不修复",
      "建立发现、评估、修复、验证的闭环流程",
      "只关注高危漏洞",
      "漏洞管理不重要"
    ],
    correctAnswers: [1],
    explanation: "漏洞管理应建立从发现到修复验证的完整闭环流程",
    isMultipleChoice: false
  },
  {
    id: "l7q15",
    levelId: 7,
    question: "安全合规管理应如何与业务发展协调？",
    options: [
      "合规优先，业务暂停",
      "将合规要求融入业务流程设计",
      "业务优先，忽视合规",
      "合规与业务无关"
    ],
    correctAnswers: [1],
    explanation: "应将合规要求融入业务流程设计，实现合规与业务发展协调统一",
    isMultipleChoice: false
  },
  {
    id: "l7q16",
    levelId: 7,
    question: "如何制定有效的安全应急响应预案？",
    options: [
      "照搬其他企业的预案",
      "基于业务影响分析和场景化设计",
      "只制定一个通用预案",
      "不需要预案"
    ],
    correctAnswers: [1],
    explanation: "应急响应预案应基于业务影响分析，针对不同场景制定具体方案",
    isMultipleChoice: false
  },
  {
    id: "l7q17",
    levelId: 7,
    question: "安全架构演进应遵循什么原则？",
    options: [
      "一次性完成",
      "持续优化、迭代演进",
      "保持现状",
      "完全推翻重建"
    ],
    correctAnswers: [1],
    explanation: "安全架构演进应采用持续优化、迭代演进的方式，适应威胁变化",
    isMultipleChoice: false
  },
  {
    id: "l7q18",
    levelId: 7,
    question: "如何有效开展安全意识培训？",
    options: [
      "只发培训资料",
      "建立持续培训体系和效果评估机制",
      "只培训新员工",
      "培训无效"
    ],
    correctAnswers: [1],
    explanation: "安全意识培训应建立持续培训体系和效果评估机制",
    isMultipleChoice: false
  },
  {
    id: "l7q19",
    levelId: 7,
    question: "供应链安全风险应如何管理？",
    options: [
      "信任所有供应商",
      "建立供应商评估、监控和应急响应机制",
      "禁止使用第三方组件",
      "忽略供应链风险"
    ],
    correctAnswers: [1],
    explanation: "供应链安全管理应建立评估、监控、应急响应的完整机制",
    isMultipleChoice: false
  },
  {
    id: "l7q20",
    levelId: 7,
    question: "如何建立有效的安全沟通机制？",
    options: [
      "只在出事后沟通",
      "建立多层次、常态化的沟通渠道",
      "只向上级汇报",
      "不需要沟通"
    ],
    correctAnswers: [1],
    explanation: "安全沟通应建立多层次、常态化的沟通渠道和报告机制",
    isMultipleChoice: false
  },
  {
    id: "l7q21",
    levelId: 7,
    question: "云安全责任共担模型的关键是什么？",
    options: [
      "完全依赖云服务商",
      "明确划分云服务商和客户的安全责任边界",
      "客户承担所有责任",
      "模型没有意义"
    ],
    correctAnswers: [1],
    explanation: "云安全责任共担模型关键在于明确划分云服务商和客户的责任边界",
    isMultipleChoice: false
  },
  {
    id: "l7q22",
    levelId: 7,
    question: "零信任架构实施的关键成功因素是什么？",
    options: [
      "购买零信任产品",
      "身份治理、网络分段、持续验证的综合实施",
      "只部署防火墙",
      "零信任无法实现"
    ],
    correctAnswers: [1],
    explanation: "零信任实施成功需要身份治理、网络分段、持续验证等综合措施",
    isMultipleChoice: false
  },
  {
    id: "l7q23",
    levelId: 7,
    question: "如何建立有效的威胁情报能力？",
    options: [
      "购买威胁情报服务即可",
      "建立情报收集、分析、应用的能力体系",
      "只依赖开源情报",
      "威胁情报无用"
    ],
    correctAnswers: [1],
    explanation: "威胁情报能力建设需要建立收集、分析、应用的完整能力体系",
    isMultipleChoice: false
  },
  {
    id: "l7q24",
    levelId: 7,
    question: "安全项目优先级应如何确定？",
    options: [
      "先来先做",
      "基于风险评估和业务影响分析",
      "按成本排序",
      "随机选择"
    ],
    correctAnswers: [1],
    explanation: "安全项目优先级应基于风险评估结果和业务影响分析确定",
    isMultipleChoice: false
  },
  {
    id: "l7q25",
    levelId: 7,
    question: "如何有效管理安全例外？",
    options: [
      "禁止所有例外",
      "建立审批、跟踪、定期审核的例外管理流程",
      "随意批准例外",
      "忽略例外"
    ],
    correctAnswers: [1],
    explanation: "安全例外管理应建立审批、跟踪、定期审核的规范流程",
    isMultipleChoice: false
  },
  {
    id: "l7q26",
    levelId: 7,
    question: "安全架构评审应重点关注哪些方面？",
    options: [
      "只关注技术架构",
      "威胁建模、安全控制、合规性全面评估",
      "只关注合规性",
      "架构评审不重要"
    ],
    correctAnswers: [1],
    explanation: "安全架构评审应从威胁建模、安全控制、合规性等多维度全面评估",
    isMultipleChoice: false
  },
  {
    id: "l7q27",
    levelId: 7,
    question: "如何建立有效的安全变更管理流程？",
    options: [
      "禁止所有变更",
      "建立评估、审批、实施、验证的规范流程",
      "随意变更",
      "变更不需要管理"
    ],
    correctAnswers: [1],
    explanation: "安全变更管理应建立评估、审批、实施、验证的规范流程",
    isMultipleChoice: false
  },
  {
    id: "l7q28",
    levelId: 7,
    question: "DevSecOps成功实施的关键是什么？",
    options: [
      "购买DevSecOps工具",
      "安全左移、自动化集成、文化转变",
      "只培训开发人员",
      "DevSecOps无法实施"
    ],
    correctAnswers: [1],
    explanation: "DevSecOps成功需要安全左移、自动化集成、文化转变的综合实施",
    isMultipleChoice: false
  },
  {
    id: "l7q29",
    levelId: 7,
    question: "如何建立有效的安全绩效管理机制？",
    options: [
      "只考核安全团队",
      "建立安全相关的KPI并与业务绩效关联",
      "不进行考核",
      "只考核技术指标"
    ],
    correctAnswers: [1],
    explanation: "安全绩效管理应建立与业务目标关联的安全KPI体系",
    isMultipleChoice: false
  },
  {
    id: "l7q30",
    levelId: 7,
    question: "数据安全治理的核心是什么？",
    options: [
      "数据加密",
      "数据分类分级和全生命周期管理",
      "访问控制",
      "数据备份"
    ],
    correctAnswers: [1],
    explanation: "数据安全治理核心是数据分类分级和全生命周期安全管理",
    isMultipleChoice: false
  },
  {
    id: "l7q31",
    levelId: 7,
    question: "如何有效管理特权账号？",
    options: [
      "共享特权账号",
      "最小权限、会话管理、行为审计",
      "不设特权账号",
      "随意使用特权账号"
    ],
    correctAnswers: [1],
    explanation: "特权账号管理应实施最小权限、会话管理、行为审计等控制措施",
    isMultipleChoice: false
  },
  {
    id: "l7q32",
    levelId: 7,
    question: "安全外包管理的关键控制点是什么？",
    options: [
      "完全信任外包商",
      "合同约束、访问控制、服务质量监控",
      "只签订保密协议",
      "禁止外包"
    ],
    correctAnswers: [1],
    explanation: "安全外包管理应通过合同约束、访问控制、服务质量监控等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q33",
    levelId: 7,
    question: "如何建立有效的安全知识管理？",
    options: [
      "只保存文档",
      "建立知识收集、整理、共享的平台和机制",
      "知识管理不重要",
      "只培训不存档"
    ],
    correctAnswers: [1],
    explanation: "安全知识管理应建立知识收集、整理、共享的平台和机制",
    isMultipleChoice: false
  },
  {
    id: "l7q34",
    levelId: 7,
    question: "业务连续性管理的关键成功因素是什么？",
    options: [
      "只做数据备份",
      "业务影响分析、恢复策略设计、演练验证",
      "购买容灾产品",
      "不需要业务连续性管理"
    ],
    correctAnswers: [1],
    explanation: "业务连续性管理需要业务影响分析、恢复策略设计、演练验证等关键步骤",
    isMultipleChoice: false
  },
  {
    id: "l7q35",
    levelId: 7,
    question: "如何有效开展红蓝对抗演练？",
    options: [
      "只做一次即可",
      "建立常态化演练机制和结果跟踪改进",
      "只进行红队测试",
      "红蓝对抗无用"
    ],
    correctAnswers: [1],
    explanation: "红蓝对抗应建立常态化演练机制，并对发现的问题进行跟踪改进",
    isMultipleChoice: false
  },
  {
    id: "l7q36",
    levelId: 7,
    question: "安全能力成熟度评估的目的是什么？",
    options: [
      "为了通过审计",
      "识别安全能力差距并制定改进路线图",
      "比较不同企业",
      "评估不重要"
    ],
    correctAnswers: [1],
    explanation: "安全能力成熟度评估的目的是识别能力差距，制定改进路线图",
    isMultipleChoice: false
  },
  {
    id: "l7q37",
    levelId: 7,
    question: "如何建立有效的安全培训体系？",
    options: [
      "只培训新员工",
      "分层级、分角色、持续的培训体系",
      "只发培训资料",
      "培训不需要体系"
    ],
    correctAnswers: [1],
    explanation: "安全培训体系应建立分层级、分角色、持续的培训机制",
    isMultipleChoice: false
  },
  {
    id: "l7q38",
    levelId: 7,
    question: "安全投资决策应基于什么？",
    options: [
      "供应商推荐",
      "风险评估和成本效益分析",
      "竞争对手做法",
      "随意决策"
    ],
    correctAnswers: [1],
    explanation: "安全投资决策应基于风险评估结果和成本效益分析",
    isMultipleChoice: false
  },
  {
    id: "l7q39",
    levelId: 7,
    question: "如何管理跨境数据传输的安全风险？",
    options: [
      "禁止所有跨境传输",
      "合规评估、加密保护、合同约束",
      "随意传输数据",
      "跨境传输无风险"
    ],
    correctAnswers: [1],
    explanation: "跨境数据传输风险管理需要合规评估、加密保护、合同约束等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q40",
    levelId: 7,
    question: "如何建立有效的安全事件上报机制？",
    options: [
      "只向IT部门报告",
      "建立分级上报流程和时效要求",
      "不建立上报机制",
      "只上报重大事件"
    ],
    correctAnswers: [1],
    explanation: "安全事件上报应建立分级上报流程和明确的时效要求",
    isMultipleChoice: false
  },
  {
    id: "l7q41",
    levelId: 7,
    question: "物联网设备安全管理的关键挑战是什么？",
    options: [
      "设备数量少",
      "设备多样、资源受限、更新困难",
      "物联网没有安全风险",
      "物联网管理简单"
    ],
    correctAnswers: [1],
    explanation: "物联网安全管理面临设备多样、资源受限、更新困难等挑战",
    isMultipleChoice: false
  },
  {
    id: "l7q42",
    levelId: 7,
    question: "如何建立有效的安全供应商管理？",
    options: [
      "只看价格",
      "建立评估、选择、监控、退出的全流程管理",
      "信任所有供应商",
      "随机选择供应商"
    ],
    correctAnswers: [1],
    explanation: "安全供应商管理应建立评估、选择、监控、退出的全流程管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q43",
    levelId: 7,
    question: "安全架构设计的首要原则是什么？",
    options: [
      "功能优先",
      "安全默认和纵深防御",
      "成本优先",
      "性能优先"
    ],
    correctAnswers: [1],
    explanation: "安全架构设计首要原则是安全默认和纵深防御",
    isMultipleChoice: false
  },
  {
    id: "l7q44",
    levelId: 7,
    question: "如何有效管理开源组件安全风险？",
    options: [
      "禁止使用开源组件",
      "建立组件库管理、漏洞扫描、版本更新机制",
      "随意使用开源组件",
      "开源组件无风险"
    ],
    correctAnswers: [1],
    explanation: "开源组件风险管理需要建立组件库管理、漏洞扫描、版本更新机制",
    isMultipleChoice: false
  },
  {
    id: "l7q45",
    levelId: 7,
    question: "如何建立有效的安全审计机制？",
    options: [
      "只进行一次审计",
      "建立内部审计和外部审计相结合的常态化机制",
      "审计不需要机制",
      "只审计财务"
    ],
    correctAnswers: [1],
    explanation: "安全审计应建立内部审计和外部审计相结合的常态化机制",
    isMultipleChoice: false
  },
  {
    id: "l7q46",
    levelId: 7,
    question: "如何有效管理API安全风险？",
    options: [
      "信任所有API调用",
      "认证授权、流量控制、日志监控",
      "不管理API安全",
      "API无安全风险"
    ],
    correctAnswers: [1],
    explanation: "API安全管理需要认证授权、流量控制、日志监控等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q47",
    levelId: 7,
    question: "如何建立有效的安全隔离机制？",
    options: [
      "不进行隔离",
      "网络隔离、数据隔离、权限隔离相结合",
      "只隔离网络",
      "隔离不重要"
    ],
    correctAnswers: [1],
    explanation: "安全隔离应实施网络隔离、数据隔离、权限隔离相结合的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q48",
    levelId: 7,
    question: "容器安全管理的核心是什么？",
    options: [
      "只关注镜像安全",
      "镜像安全、运行时安全、网络安全全面管理",
      "容器无安全风险",
      "只关注网络安全"
    ],
    correctAnswers: [1],
    explanation: "容器安全管理需要镜像安全、运行时安全、网络安全全面管理",
    isMultipleChoice: false
  },
  {
    id: "l7q49",
    levelId: 7,
    question: "如何建立有效的安全基线管理？",
    options: [
      "只设置一次基线",
      "建立基线定义、检测、修复、更新的闭环管理",
      "基线管理不重要",
      "只检测不修复"
    ],
    correctAnswers: [1],
    explanation: "安全基线管理应建立定义、检测、修复、更新的闭环管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q50",
    levelId: 7,
    question: "如何有效管理远程办公安全风险？",
    options: [
      "禁止远程办公",
      "设备管理、访问控制、安全意识培训",
      "信任所有远程访问",
      "远程办公无风险"
    ],
    correctAnswers: [1],
    explanation: "远程办公安全管理需要设备管理、访问控制、安全意识培训等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q51",
    levelId: 7,
    question: "如何建立有效的身份治理？",
    options: [
      "手动管理所有账号",
      "建立身份生命周期管理和访问权限审查机制",
      "不管理身份",
      "身份治理不重要"
    ],
    correctAnswers: [1],
    explanation: "身份治理应建立身份生命周期管理和访问权限审查机制",
    isMultipleChoice: false
  },
  {
    id: "l7q52",
    levelId: 7,
    question: "安全报告应包含哪些关键内容？",
    options: [
      "只报告安全事件",
      "风险状态、合规状态、安全措施效果、改进建议",
      "只报告技术细节",
      "报告不重要"
    ],
    correctAnswers: [1],
    explanation: "安全报告应包含风险状态、合规状态、安全措施效果、改进建议等内容",
    isMultipleChoice: false
  },
  {
    id: "l7q53",
    levelId: 7,
    question: "如何建立有效的补丁管理流程？",
    options: [
      "禁止所有补丁",
      "建立评估、测试、部署、验证的规范流程",
      "随意打补丁",
      "补丁管理不重要"
    ],
    correctAnswers: [1],
    explanation: "补丁管理应建立评估、测试、部署、验证的规范流程",
    isMultipleChoice: false
  },
  {
    id: "l7q54",
    levelId: 7,
    question: "如何有效管理日志审计？",
    options: [
      "只保存日志不分析",
      "集中收集、标准化、分析、告警、归档",
      "不保存日志",
      "日志审计不重要"
    ],
    correctAnswers: [1],
    explanation: "日志审计应建立集中收集、标准化、分析、告警、归档的完整流程",
    isMultipleChoice: false
  },
  {
    id: "l7q55",
    levelId: 7,
    question: "如何建立有效的终端安全管理？",
    options: [
      "只安装杀毒软件",
      "设备管理、安全防护、行为监控、合规检测",
      "终端无安全风险",
      "不管理终端安全"
    ],
    correctAnswers: [1],
    explanation: "终端安全管理需要设备管理、安全防护、行为监控、合规检测等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q56",
    levelId: 7,
    question: "如何有效管理网络边界安全？",
    options: [
      "只依赖防火墙",
      "边界防护、入侵检测、访问控制相结合",
      "网络边界不重要",
      "不管理边界安全"
    ],
    correctAnswers: [1],
    explanation: "网络边界安全需要边界防护、入侵检测、访问控制相结合的管理",
    isMultipleChoice: false
  },
  {
    id: "l7q57",
    levelId: 7,
    question: "如何建立有效的安全事件响应流程？",
    options: [
      "只在事后响应",
      "准备、检测、分析、抑制、根除、恢复、总结",
      "不需要响应流程",
      "随意响应"
    ],
    correctAnswers: [1],
    explanation: "安全事件响应流程应包括准备、检测、分析、抑制、根除、恢复、总结等阶段",
    isMultipleChoice: false
  },
  {
    id: "l7q58",
    levelId: 7,
    question: "如何有效管理数据库安全？",
    options: [
      "只设置密码",
      "访问控制、加密、审计、漏洞管理",
      "数据库无安全风险",
      "不管理数据库安全"
    ],
    correctAnswers: [1],
    explanation: "数据库安全管理需要访问控制、加密、审计、漏洞管理等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q59",
    levelId: 7,
    question: "如何建立有效的Web应用安全防护？",
    options: [
      "只安装WAF",
      "安全开发、代码审计、WAF防护、渗透测试",
      "Web应用无安全风险",
      "不防护Web应用"
    ],
    correctAnswers: [1],
    explanation: "Web应用安全防护需要安全开发、代码审计、WAF防护、渗透测试等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q60",
    levelId: 7,
    question: "如何有效管理密码策略？",
    options: [
      "简单密码即可",
      "复杂度要求、定期更换、多因素认证",
      "密码策略不重要",
      "不设置密码策略"
    ],
    correctAnswers: [1],
    explanation: "密码策略管理需要复杂度要求、定期更换、多因素认证等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q61",
    levelId: 7,
    question: "如何建立有效的安全测试机制？",
    options: [
      "只进行功能测试",
      "静态分析、动态分析、渗透测试相结合",
      "安全测试不重要",
      "不进行安全测试"
    ],
    correctAnswers: [1],
    explanation: "安全测试应建立静态分析、动态分析、渗透测试相结合的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q62",
    levelId: 7,
    question: "如何有效管理安全意识？",
    options: [
      "只发安全手册",
      "持续培训、钓鱼演练、效果评估",
      "安全意识不重要",
      "不进行意识培训"
    ],
    correctAnswers: [1],
    explanation: "安全意识管理需要持续培训、钓鱼演练、效果评估等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q63",
    levelId: 7,
    question: "如何建立有效的安全巡检机制？",
    options: [
      "只进行一次巡检",
      "定期巡检、自动化检测、问题跟踪整改",
      "巡检不重要",
      "不进行巡检"
    ],
    correctAnswers: [1],
    explanation: "安全巡检应建立定期巡检、自动化检测、问题跟踪整改的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q64",
    levelId: 7,
    question: "如何有效管理加密密钥？",
    options: [
      "手动管理密钥",
      "密钥生成、存储、使用、轮换、销毁的全生命周期管理",
      "密钥管理不重要",
      "共享密钥"
    ],
    correctAnswers: [1],
    explanation: "密钥管理应建立从生成到销毁的全生命周期管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q65",
    levelId: 7,
    question: "如何建立有效的安全治理框架？",
    options: [
      "只制定政策文件",
      "政策、流程、角色、度量相结合的治理体系",
      "治理框架不重要",
      "不建立治理框架"
    ],
    correctAnswers: [1],
    explanation: "安全治理框架应建立政策、流程、角色、度量相结合的治理体系",
    isMultipleChoice: false
  },
  {
    id: "l7q66",
    levelId: 7,
    question: "如何有效管理安全合规？",
    options: [
      "只关注一个标准",
      "多标准合规映射、持续监控、定期审计",
      "合规管理不重要",
      "不管理合规"
    ],
    correctAnswers: [1],
    explanation: "安全合规管理应进行多标准映射、持续监控、定期审计",
    isMultipleChoice: false
  },
  {
    id: "l7q67",
    levelId: 7,
    question: "如何建立有效的安全风险评估机制？",
    options: [
      "只进行一次评估",
      "定期评估、动态监控、结果跟踪改进",
      "风险评估不重要",
      "不进行风险评估"
    ],
    correctAnswers: [1],
    explanation: "安全风险评估应建立定期评估、动态监控、结果跟踪改进的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q68",
    levelId: 7,
    question: "如何有效管理移动设备安全？",
    options: [
      "禁止使用移动设备",
      "MDM管理、应用管控、数据保护",
      "移动设备无风险",
      "不管理移动设备"
    ],
    correctAnswers: [1],
    explanation: "移动设备安全管理需要MDM管理、应用管控、数据保护等措施",
    isMultipleChoice: false
  },
  {
    id: "l7q69",
    levelId: 7,
    question: "如何建立有效的安全预算管理？",
    options: [
      "平均分配预算",
      "基于风险优先级和ROI进行预算分配",
      "预算管理不重要",
      "随意分配预算"
    ],
    correctAnswers: [1],
    explanation: "安全预算管理应基于风险优先级和投资回报进行科学分配",
    isMultipleChoice: false
  },
  {
    id: "l7q70",
    levelId: 7,
    question: "如何有效管理安全项目？",
    options: [
      "随意执行项目",
      "项目规划、执行监控、效果评估",
      "项目管理不重要",
      "不进行项目管理"
    ],
    correctAnswers: [1],
    explanation: "安全项目管理应建立规划、执行监控、效果评估的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q71",
    levelId: 7,
    question: "如何建立有效的安全沟通汇报机制？",
    options: [
      "只在出事后汇报",
      "定期汇报、事件上报、风险预警",
      "沟通汇报不重要",
      "不进行沟通汇报"
    ],
    correctAnswers: [1],
    explanation: "安全沟通汇报应建立定期汇报、事件上报、风险预警的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q72",
    levelId: 7,
    question: "如何有效管理安全运营？",
    options: [
      "被动响应事件",
      "主动监控、事件响应、持续改进",
      "运营管理不重要",
      "不进行运营管理"
    ],
    correctAnswers: [1],
    explanation: "安全运营管理应建立主动监控、事件响应、持续改进的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q73",
    levelId: 7,
    question: "如何建立有效的安全能力建设规划？",
    options: [
      "随意建设能力",
      "现状评估、目标定义、路径规划、资源保障",
      "能力建设不重要",
      "不进行能力建设"
    ],
    correctAnswers: [1],
    explanation: "安全能力建设应进行现状评估、目标定义、路径规划、资源保障",
    isMultipleChoice: false
  },
  {
    id: "l7q74",
    levelId: 7,
    question: "如何有效管理安全事件后的改进？",
    options: [
      "事件结束后就忘记",
      "根因分析、改进措施制定、效果验证",
      "事后改进不重要",
      "不进行事后改进"
    ],
    correctAnswers: [1],
    explanation: "安全事件后应进行根因分析、改进措施制定、效果验证",
    isMultipleChoice: false
  },
  {
    id: "l7q75",
    levelId: 7,
    question: "如何建立有效的安全协同机制？",
    options: [
      "安全团队独立工作",
      "与IT、业务、法务等部门建立协同机制",
      "协同机制不重要",
      "不建立协同机制"
    ],
    correctAnswers: [1],
    explanation: "安全协同应与IT、业务、法务等部门建立有效的协同机制",
    isMultipleChoice: false
  },
  {
    id: "l7q76",
    levelId: 7,
    question: "如何有效管理安全创新？",
    options: [
      "维持现状",
      "关注新技术、试点验证、推广落地",
      "创新风险太大",
      "不进行创新"
    ],
    correctAnswers: [1],
    explanation: "安全创新应关注新技术、进行试点验证、推广落地应用",
    isMultipleChoice: false
  },
  {
    id: "l7q77",
    levelId: 7,
    question: "如何建立有效的安全决策机制？",
    options: [
      "随意决策",
      "基于风险和数据的结构化决策流程",
      "决策机制不重要",
      "不建立决策机制"
    ],
    correctAnswers: [1],
    explanation: "安全决策应建立基于风险和数据的结构化决策流程",
    isMultipleChoice: false
  },
  {
    id: "l7q78",
    levelId: 7,
    question: "如何有效管理安全资源？",
    options: [
      "随意分配资源",
      "基于优先级和效果优化资源配置",
      "资源管理不重要",
      "不进行资源管理"
    ],
    correctAnswers: [1],
    explanation: "安全资源管理应基于优先级和效果优化资源配置",
    isMultipleChoice: false
  },
  {
    id: "l7q79",
    levelId: 7,
    question: "如何建立有效的安全服务管理？",
    options: [
      "被动提供服务",
      "服务目录定义、服务水平管理、满意度评估",
      "服务管理不重要",
      "不进行服务管理"
    ],
    correctAnswers: [1],
    explanation: "安全服务管理应建立服务目录定义、服务水平管理、满意度评估机制",
    isMultipleChoice: false
  },
  {
    id: "l7q80",
    levelId: 7,
    question: "如何有效管理安全转型？",
    options: [
      "一次性完成转型",
      "分阶段规划、风险控制、效果验证",
      "转型不重要",
      "不进行转型"
    ],
    correctAnswers: [1],
    explanation: "安全转型应进行分阶段规划、风险控制、效果验证",
    isMultipleChoice: false
  },
  {
    id: "l7q81",
    levelId: 7,
    question: "如何建立有效的安全风险管理？",
    options: [
      "只关注技术风险",
      "风险识别、评估、处置、监控的全流程管理",
      "风险管理不重要",
      "不进行风险管理"
    ],
    correctAnswers: [1],
    explanation: "安全风险管理应建立识别、评估、处置、监控的全流程管理",
    isMultipleChoice: false
  },
  {
    id: "l7q82",
    levelId: 7,
    question: "如何有效管理安全培训效果？",
    options: [
      "只统计培训人数",
      "培训前后评估、行为跟踪、效果分析",
      "培训效果不重要",
      "不评估培训效果"
    ],
    correctAnswers: [1],
    explanation: "安全培训效果应进行培训前后评估、行为跟踪、效果分析",
    isMultipleChoice: false
  },
  {
    id: "l7q83",
    levelId: 7,
    question: "如何建立有效的安全指标管理？",
    options: [
      "只统计事件数量",
      "指标定义、数据收集、分析报告、改进跟踪",
      "指标管理不重要",
      "不进行指标管理"
    ],
    correctAnswers: [1],
    explanation: "安全指标管理应建立指标定义、数据收集、分析报告、改进跟踪的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q84",
    levelId: 7,
    question: "如何有效管理安全资源配置？",
    options: [
      "平均分配资源",
      "基于风险和业务优先级动态调配",
      "资源配置不重要",
      "不进行资源配置"
    ],
    correctAnswers: [1],
    explanation: "安全资源配置应基于风险和业务优先级进行动态调配",
    isMultipleChoice: false
  },
  {
    id: "l7q85",
    levelId: 7,
    question: "如何建立有效的安全改进机制？",
    options: [
      "被动等待问题",
      "主动发现、分析根因、实施改进、验证效果",
      "改进机制不重要",
      "不进行改进"
    ],
    correctAnswers: [1],
    explanation: "安全改进应建立主动发现、分析根因、实施改进、验证效果的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q86",
    levelId: 7,
    question: "如何有效管理安全合规风险？",
    options: [
      "忽视合规风险",
      "合规差距分析、整改计划、持续监控",
      "合规风险不重要",
      "不管理合规风险"
    ],
    correctAnswers: [1],
    explanation: "安全合规风险管理应进行差距分析、整改计划、持续监控",
    isMultipleChoice: false
  },
  {
    id: "l7q87",
    levelId: 7,
    question: "如何建立有效的安全架构管理？",
    options: [
      "一次性设计完成",
      "架构设计、评审、实施、演进的闭环管理",
      "架构管理不重要",
      "不进行架构管理"
    ],
    correctAnswers: [1],
    explanation: "安全架构管理应建立设计、评审、实施、演进的闭环管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q88",
    levelId: 7,
    question: "如何有效管理安全事件溯源？",
    options: [
      "不进行溯源",
      "日志分析、流量分析、行为分析的综合溯源",
      "溯源不重要",
      "随意溯源"
    ],
    correctAnswers: [1],
    explanation: "安全事件溯源应进行日志分析、流量分析、行为分析等综合分析",
    isMultipleChoice: false
  },
  {
    id: "l7q89",
    levelId: 7,
    question: "如何建立有效的安全态势感知？",
    options: [
      "只看安全设备日志",
      "多源数据融合、威胁情报关联、可视化展示",
      "态势感知不重要",
      "不建立态势感知"
    ],
    correctAnswers: [1],
    explanation: "安全态势感知应建立多源数据融合、威胁情报关联、可视化展示能力",
    isMultipleChoice: false
  },
  {
    id: "l7q90",
    levelId: 7,
    question: "如何有效管理安全资产？",
    options: [
      "手动管理资产清单",
      "自动发现、分类分级、生命周期管理",
      "资产管理不重要",
      "不进行资产管理"
    ],
    correctAnswers: [1],
    explanation: "安全资产管理应建立自动发现、分类分级、生命周期管理机制",
    isMultipleChoice: false
  },
  {
    id: "l7q91",
    levelId: 7,
    question: "作为安全负责人，最重要的职责是什么？",
    options: [
      "购买安全产品",
      "建立与业务对齐的安全管理体系",
      "招聘安全人员",
      "技术实施"
    ],
    correctAnswers: [1],
    explanation: "安全负责人最重要的职责是建立与业务对齐的安全管理体系",
    isMultipleChoice: false
  },
  {
    id: "l7q92",
    levelId: 7,
    question: "如何建立有效的安全战略执行？",
    options: [
      "只制定战略不执行",
      "战略分解、项目实施、效果评估、持续优化",
      "执行不重要",
      "不进行战略执行"
    ],
    correctAnswers: [1],
    explanation: "安全战略执行应进行战略分解、项目实施、效果评估、持续优化",
    isMultipleChoice: false
  },
  {
    id: "l7q93",
    levelId: 7,
    question: "如何有效管理安全期望？",
    options: [
      "承诺绝对安全",
      "建立合理的安全期望和透明的沟通",
      "期望管理不重要",
      "不管理期望"
    ],
    correctAnswers: [1],
    explanation: "安全期望管理应建立合理的安全期望和透明的沟通机制",
    isMultipleChoice: false
  },
  {
    id: "l7q94",
    levelId: 7,
    question: "如何建立有效的安全治理委员会？",
    options: [
      "只设立一个名义上的委员会",
      "明确职责、定期会议、决策跟踪",
      "委员会不重要",
      "不设立委员会"
    ],
    correctAnswers: [1],
    explanation: "安全治理委员会应明确职责、定期召开会议、跟踪决策执行",
    isMultipleChoice: false
  },
  {
    id: "l7q95",
    levelId: 7,
    question: "如何有效管理安全态势？",
    options: [
      "被动等待事件",
      "主动监测、预警响应、态势分析",
      "态势管理不重要",
      "不进行态势管理"
    ],
    correctAnswers: [1],
    explanation: "安全态势管理应建立主动监测、预警响应、态势分析能力",
    isMultipleChoice: false
  },
  {
    id: "l7q96",
    levelId: 7,
    question: "如何建立有效的安全价值证明？",
    options: [
      "无法证明安全价值",
      "通过风险降低、合规达成、业务赋能证明",
      "价值证明不重要",
      "不证明安全价值"
    ],
    correctAnswers: [1],
    explanation: "安全价值证明应通过风险降低、合规达成、业务赋能等方式展示",
    isMultipleChoice: false
  },
  {
    id: "l7q97",
    levelId: 7,
    question: "如何有效管理安全优先级？",
    options: [
      "随意确定优先级",
      "基于业务影响和风险分析确定优先级",
      "优先级管理不重要",
      "不进行优先级管理"
    ],
    correctAnswers: [1],
    explanation: "安全优先级管理应基于业务影响和风险分析科学确定",
    isMultipleChoice: false
  },
  {
    id: "l7q98",
    levelId: 7,
    question: "如何建立有效的安全文化？",
    options: [
      "只靠标语口号",
      "高层示范、持续培训、制度保障、激励机制",
      "文化无法建立",
      "不建立安全文化"
    ],
    correctAnswers: [1],
    explanation: "安全文化建设需要高层示范、持续培训、制度保障、激励机制",
    isMultipleChoice: false
  },
  {
    id: "l7q99",
    levelId: 7,
    question: "如何有效管理安全信任？",
    options: [
      "承诺绝对安全",
      "建立透明沟通、持续改进、价值交付的信任机制",
      "信任管理不重要",
      "不建立信任"
    ],
    correctAnswers: [1],
    explanation: "安全信任管理应建立透明沟通、持续改进、价值交付的机制",
    isMultipleChoice: false
  },
  {
    id: "l7q100",
    levelId: 7,
    question: "成为安全守塔大魔王的核心能力是什么？",
    options: [
      "技术能力",
      "战略思维和领导力",
      "沟通能力",
      "以上都是，需要全面综合能力"
    ],
    correctAnswers: [3],
    explanation: "安全守塔大魔王需要战略思维、领导力、技术能力、沟通能力等全面综合能力",
    isMultipleChoice: false
  }
];
