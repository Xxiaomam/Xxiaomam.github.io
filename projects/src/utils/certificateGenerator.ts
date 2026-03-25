// 证书生成工具函数 - 统一用于个人中心和考试通过后展示

// 安全等级接口
export interface SecurityLevel {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  progressRequired?: number;
}

// 获取正式等级名称（统一使用正式名称，不显示趣味称号）
export const getOfficialLevelName = (levelId: number): string => {
  const officialNames: Record<number, string> = {
    1: '安全小白',
    2: '安全服务初级',
    3: '安全服务中级',
    4: '安全服务高级',
    5: '安全工程师',
    6: '高级安全工程师',
    7: '安全技术专家'
  };
  return officialNames[levelId] || '安全小白';
};

// 生成专业证书图片 - 根据等级设计不同档次
export const generateCertificate = (
  level: SecurityLevel, 
  username: string, 
  date: string, 
  score: number
): string => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  
  // 证书尺寸 - A4比例横向
  canvas.width = 1400;
  canvas.height = 1000;
  
  const levelId = level.id;
  
  // 根据等级选择不同的设计风格
  if (levelId <= 2) {
    drawBasicCertificate(ctx, canvas, level, username, date, score);
  } else if (levelId <= 4) {
    drawAdvancedCertificate(ctx, canvas, level, username, date, score);
  } else if (levelId <= 6) {
    drawPremiumCertificate(ctx, canvas, level, username, date, score);
  } else {
    drawUltimateCertificate(ctx, canvas, level, username, date, score);
  }
  
  return canvas.toDataURL('image/png', 1.0);
};

// Lv1-Lv2 基础版证书 - 清新简约风格
const drawBasicCertificate = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  level: SecurityLevel,
  username: string,
  date: string,
  score: number
) => {
  const CX = canvas.width / 2;
  const isBlue = level.color === 'blue';
  
  // 清新渐变背景
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#F8FBFF');
  bgGrad.addColorStop(0.5, '#F0F7FF');
  bgGrad.addColorStop(1, '#F8FBFF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 柔和背景图案
  ctx.fillStyle = isBlue ? 'rgba(59, 130, 246, 0.02)' : 'rgba(34, 197, 94, 0.02)';
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 80 + 20, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // 双层渐变边框
  const borderGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  borderGrad.addColorStop(0, isBlue ? '#93C5FD' : '#86EFAC');
  borderGrad.addColorStop(0.5, isBlue ? '#3B82F6' : '#22C55E');
  borderGrad.addColorStop(1, isBlue ? '#93C5FD' : '#86EFAC');
  
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 8;
  ctx.strokeRect(25, 25, canvas.width - 50, canvas.height - 50);
  
  ctx.strokeStyle = isBlue ? 'rgba(59, 130, 246, 0.2)' : 'rgba(34, 197, 94, 0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);
  
  // 四角装饰点
  const cornerColor = isBlue ? '#3B82F6' : '#22C55E';
  [[60, 60], [canvas.width - 60, 60], [canvas.width - 60, canvas.height - 60], [60, canvas.height - 60]].forEach(([x, y]) => {
    ctx.fillStyle = cornerColor;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  
  // 文字居中
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 网站标识
  ctx.fillStyle = isBlue ? '#1E40AF' : '#166534';
  ctx.font = 'bold 36px "Microsoft YaHei", sans-serif';
  ctx.fillText('🔒 Lee信安', CX, 100);
  
  ctx.font = '16px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText('网络安全知识分享平台', CX, 135);
  
  // 渐变分隔线
  const lineGrad = ctx.createLinearGradient(150, 170, canvas.width - 150, 170);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.3, cornerColor);
  lineGrad.addColorStop(0.7, cornerColor);
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 170);
  ctx.lineTo(canvas.width - 150, 170);
  ctx.stroke();
  
  // 证书标题
  ctx.save();
  ctx.shadowColor = isBlue ? 'rgba(59, 130, 246, 0.3)' : 'rgba(34, 197, 94, 0.3)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = isBlue ? '#1E40AF' : '#166534';
  ctx.font = 'bold 58px "Microsoft YaHei", sans-serif';
  ctx.fillText('网安资质证书', CX, 270);
  ctx.restore();
  
  // 副标题
  ctx.font = '18px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText('CERTIFICATE OF SECURITY QUALIFICATION', CX, 315);
  
  // 内容区域背景
  ctx.fillStyle = isBlue ? 'rgba(59, 130, 246, 0.03)' : 'rgba(34, 197, 94, 0.03)';
  ctx.fillRect(100, 360, canvas.width - 200, 280);
  
  ctx.strokeStyle = isBlue ? 'rgba(59, 130, 246, 0.1)' : 'rgba(34, 197, 94, 0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(100, 360, canvas.width - 200, 280);
  
  ctx.font = '24px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('兹证明', CX, 410);
  
  // 用户名
  ctx.save();
  ctx.shadowColor = cornerColor;
  ctx.shadowBlur = 8;
  ctx.fillStyle = isBlue ? '#1E40AF' : '#166534';
  ctx.font = 'bold 52px "Microsoft YaHei", sans-serif';
  ctx.fillText(username, CX, 490);
  ctx.restore();
  
  // 用户名下划线
  const nameWidth = ctx.measureText(username).width;
  ctx.strokeStyle = cornerColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(CX - nameWidth / 2 - 10, 515);
  ctx.lineTo(CX + nameWidth / 2 + 10, 515);
  ctx.stroke();
  
  ctx.font = '24px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('通过考核，获得', CX, 570);
  
  // 等级称号
  ctx.save();
  ctx.shadowColor = cornerColor;
  ctx.shadowBlur = 10;
  ctx.fillStyle = cornerColor;
  ctx.font = 'bold 46px "Microsoft YaHei", sans-serif';
  ctx.fillText(level.name + ' ' + getOfficialLevelName(level.id), CX, 640);
  ctx.restore();
  
  // 授予信息
  ctx.font = '20px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText('授予时间：' + date, CX, 740);
  if (score > 0) {
    ctx.fillText('考试成绩：' + score + ' 分', CX, 775);
  }
  
  // 基础印章
  drawBasicSeal(ctx, canvas.width - 180, 870, level.color);
  
  // 证书编号
  ctx.font = '14px "Courier New", monospace';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'center';
  ctx.fillText('证书编号：LEESEC-' + level.id.toString().padStart(2, '0') + '-' + username.substring(0, 3).toUpperCase() + '-' + Date.now().toString().slice(-6), CX, 950);
};

// Lv3-Lv4 进阶版证书 - 优雅金韵风格
const drawAdvancedCertificate = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  level: SecurityLevel,
  username: string,
  date: string,
  score: number
) => {
  const CX = canvas.width / 2;
  const isYellow = level.color === 'yellow';
  
  // 优雅暖色渐变背景
  const bgGrad = ctx.createRadialGradient(CX, canvas.height / 2, 0, CX, canvas.height / 2, canvas.width);
  bgGrad.addColorStop(0, '#FFFEF5');
  bgGrad.addColorStop(0.5, '#FFF9E8');
  bgGrad.addColorStop(1, '#FFF5D6');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 精美纹理背景
  ctx.fillStyle = 'rgba(212, 175, 55, 0.015)';
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 100 + 30, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // 三层金色边框
  const goldGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  goldGrad.addColorStop(0, '#D4AF37');
  goldGrad.addColorStop(0.3, '#F4D03F');
  goldGrad.addColorStop(0.5, '#FFD700');
  goldGrad.addColorStop(0.7, '#F4D03F');
  goldGrad.addColorStop(1, '#D4AF37');
  
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
  
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110);
  
  // 精美角落装饰
  const drawElegantCorner = (x: number, y: number, rotation: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(50, 0);
    ctx.lineTo(50, 12);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 50);
    ctx.lineTo(12, 50);
    ctx.stroke();
    
    ctx.fillStyle = '#D4AF37';
    ctx.beginPath();
    ctx.arc(38, 38, 6, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#FFF9E8';
    ctx.beginPath();
    ctx.arc(38, 38, 3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  };
  
  drawElegantCorner(50, 50, 0);
  drawElegantCorner(canvas.width - 50, 50, Math.PI / 2);
  drawElegantCorner(canvas.width - 50, canvas.height - 50, Math.PI);
  drawElegantCorner(50, canvas.height - 50, -Math.PI / 2);
  
  // 文字居中
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 网站标识
  ctx.save();
  ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#8B6914';
  ctx.font = 'bold 38px "Microsoft YaHei", sans-serif';
  ctx.fillText('🏆 Lee信安', CX, 100);
  ctx.restore();
  
  ctx.font = '16px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#8B7355';
  ctx.fillText('网络安全知识分享平台 · 专业认证', CX, 140);
  
  // 精美分隔线
  const lineGrad = ctx.createLinearGradient(120, 175, canvas.width - 120, 175);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.2, '#D4AF37');
  lineGrad.addColorStop(0.5, '#FFD700');
  lineGrad.addColorStop(0.8, '#D4AF37');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(120, 175);
  ctx.lineTo(canvas.width - 120, 175);
  ctx.stroke();
  
  // 中心菱形装饰
  ctx.save();
  ctx.translate(CX, 175);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#D4AF37';
  ctx.fillRect(-8, -8, 16, 16);
  ctx.restore();
  
  // 证书标题
  ctx.save();
  ctx.shadowColor = 'rgba(212, 175, 55, 0.3)';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#5D4E37';
  ctx.font = 'bold 62px "Microsoft YaHei", sans-serif';
  ctx.fillText('网安资质等级证书', CX, 280);
  ctx.restore();
  
  // 副标题
  ctx.font = '20px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#8B7355';
  ctx.fillText('CERTIFICATE OF SECURITY QUALIFICATION', CX, 330);
  
  // 内容区域背景
  ctx.fillStyle = 'rgba(212, 175, 55, 0.05)';
  ctx.fillRect(100, 370, canvas.width - 200, 300);
  
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(100, 370, canvas.width - 200, 300);
  
  ctx.font = '24px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5D4E37';
  ctx.fillText('兹证明', CX, 420);
  
  // 用户名
  ctx.save();
  ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#3D3426';
  ctx.font = 'bold 54px "Microsoft YaHei", sans-serif';
  ctx.fillText(username, CX, 500);
  ctx.restore();
  
  // 用户名下装饰线
  const nameWidth = ctx.measureText(username).width;
  const userLineGrad = ctx.createLinearGradient(CX - nameWidth / 2 - 20, 525, CX + nameWidth / 2 + 20, 525);
  userLineGrad.addColorStop(0, 'transparent');
  userLineGrad.addColorStop(0.3, '#D4AF37');
  userLineGrad.addColorStop(0.5, '#FFD700');
  userLineGrad.addColorStop(0.7, '#D4AF37');
  userLineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = userLineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(CX - nameWidth / 2 - 20, 525);
  ctx.lineTo(CX + nameWidth / 2 + 20, 525);
  ctx.stroke();
  
  ctx.font = '24px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5D4E37';
  ctx.fillText('通过严格考核，成功获得', CX, 580);
  
  // 等级称号
  ctx.save();
  ctx.shadowColor = isYellow ? 'rgba(202, 138, 4, 0.4)' : 'rgba(234, 88, 12, 0.4)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = isYellow ? '#A16207' : '#C2410C';
  ctx.font = 'bold 48px "Microsoft YaHei", sans-serif';
  ctx.fillText(level.name + ' ' + getOfficialLevelName(level.id), CX, 650);
  ctx.restore();
  
  // 授予信息
  ctx.font = '22px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#6B5B4F';
  ctx.fillText('授予时间：' + date, CX, 750);
  if (score > 0) {
    ctx.fillText('考试成绩：' + score + ' 分', CX, 785);
  }
  
  // 精美印章
  drawAdvancedSeal(ctx, canvas.width - 200, 870, level.color);
  
  // 证书编号
  ctx.font = '15px "Courier New", monospace';
  ctx.fillStyle = '#8B7355';
  ctx.textAlign = 'center';
  ctx.fillText('证书编号：LEESEC-' + level.id.toString().padStart(2, '0') + '-' + username.substring(0, 3).toUpperCase() + '-' + Date.now().toString().slice(-6), CX, 950);
};

// Lv5-Lv6 高级版证书 - 烫金奢华风格
const drawPremiumCertificate = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  level: SecurityLevel,
  username: string,
  date: string,
  score: number
) => {
  const CX = canvas.width / 2;
  const isRed = level.color === 'red';
  
  // 深色奢华渐变背景
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#1A1A2E');
  bgGrad.addColorStop(0.5, '#16213E');
  bgGrad.addColorStop(1, '#0F0F23');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 微光效果
  const glowGrad = ctx.createRadialGradient(CX, canvas.height / 2, 0, CX, canvas.height / 2, 400);
  glowGrad.addColorStop(0, 'rgba(255, 215, 0, 0.05)');
  glowGrad.addColorStop(0.5, 'rgba(255, 215, 0, 0.02)');
  glowGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 烫金渐变边框
  const goldGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  goldGrad.addColorStop(0, '#B8860B');
  goldGrad.addColorStop(0.25, '#FFD700');
  goldGrad.addColorStop(0.5, '#FFF8DC');
  goldGrad.addColorStop(0.75, '#FFD700');
  goldGrad.addColorStop(1, '#B8860B');
  
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);
  
  ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);
  
  // 烫金角落装饰
  drawPremiumCorner(ctx, 55, 55, 0);
  drawPremiumCorner(ctx, canvas.width - 55, 55, Math.PI / 2);
  drawPremiumCorner(ctx, canvas.width - 55, canvas.height - 55, Math.PI);
  drawPremiumCorner(ctx, 55, canvas.height - 55, -Math.PI / 2);
  
  // 文字居中
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 网站标识 - 烫金
  ctx.save();
  ctx.shadowColor = '#FFD700';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#F4D03F';
  ctx.font = 'bold 40px "Microsoft YaHei", sans-serif';
  ctx.fillText('👑 Lee信安', CX, 105);
  ctx.restore();
  
  ctx.font = '18px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#C9A961';
  ctx.fillText('网络安全知识分享平台 · 高级认证', CX, 145);
  
  // 烫金分隔线
  const lineGrad = ctx.createLinearGradient(130, 175, canvas.width - 130, 175);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.2, '#D4AF37');
  lineGrad.addColorStop(0.5, '#FFD700');
  lineGrad.addColorStop(0.8, '#D4AF37');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(130, 175);
  ctx.lineTo(canvas.width - 130, 175);
  ctx.stroke();
  
  // 证书标题 - 烫金发光
  ctx.save();
  ctx.shadowColor = '#FFD700';
  ctx.shadowBlur = 20;
  const titleGrad = ctx.createLinearGradient(CX - 280, 275, CX + 280, 275);
  titleGrad.addColorStop(0, '#D4AF37');
  titleGrad.addColorStop(0.3, '#FFD700');
  titleGrad.addColorStop(0.5, '#FFF8DC');
  titleGrad.addColorStop(0.7, '#FFD700');
  titleGrad.addColorStop(1, '#D4AF37');
  ctx.fillStyle = titleGrad;
  ctx.font = 'bold 64px "Microsoft YaHei", sans-serif';
  ctx.fillText('网安资质等级证书', CX, 275);
  ctx.restore();
  
  // 副标题
  ctx.font = '22px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#C9A961';
  ctx.fillText('CERTIFICATE OF SECURITY QUALIFICATION', CX, 325);
  
  // 内容区域背景
  ctx.fillStyle = 'rgba(212, 175, 55, 0.04)';
  ctx.fillRect(100, 365, canvas.width - 200, 320);
  
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
  ctx.lineWidth = 1;
  ctx.strokeRect(100, 365, canvas.width - 200, 320);
  
  ctx.font = '24px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#E0E0E0';
  ctx.fillText('兹证明', CX, 415);
  
  // 用户名 - 烫金高亮
  ctx.save();
  ctx.shadowColor = '#FFD700';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#F4D03F';
  ctx.font = 'bold 56px "Microsoft YaHei", sans-serif';
  ctx.fillText(username, CX, 495);
  ctx.restore();
  
  // 用户名下烫金线
  const nameWidth = ctx.measureText(username).width;
  const userLineGrad = ctx.createLinearGradient(CX - nameWidth / 2 - 20, 520, CX + nameWidth / 2 + 20, 520);
  userLineGrad.addColorStop(0, 'transparent');
  userLineGrad.addColorStop(0.3, '#D4AF37');
  userLineGrad.addColorStop(0.5, '#FFD700');
  userLineGrad.addColorStop(0.7, '#D4AF37');
  userLineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = userLineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(CX - nameWidth / 2 - 20, 520);
  ctx.lineTo(CX + nameWidth / 2 + 20, 520);
  ctx.stroke();
  
  ctx.font = '26px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#E0E0E0';
  ctx.fillText('凭借卓越表现，荣获', CX, 580);
  
  // 等级称号 - 发光效果
  ctx.save();
  ctx.shadowColor = isRed ? '#EF4444' : '#8B5CF6';
  ctx.shadowBlur = 18;
  ctx.fillStyle = isRed ? '#F87171' : '#A78BFA';
  ctx.font = 'bold 52px "Microsoft YaHei", sans-serif';
  ctx.fillText(level.name + ' ' + getOfficialLevelName(level.id), CX, 655);
  ctx.restore();
  
  // 等级描述
  ctx.font = '18px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#909090';
  ctx.fillText(level.description, CX, 720);
  
  // 授予信息
  ctx.font = '22px "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#C9A961';
  ctx.fillText('授予时间：' + date, CX, 800);
  if (score > 0) {
    ctx.fillText('考试成绩：' + score + ' 分', CX, 840);
  }
  
  // 高级印章
  drawPremiumSeal(ctx, canvas.width - 220, 880, level.color);
  
  // 证书编号
  ctx.font = '15px "Courier New", monospace';
  ctx.fillStyle = '#6B6B6B';
  ctx.textAlign = 'center';
  ctx.fillText('证书编号：LEESEC-' + level.id.toString().padStart(2, '0') + '-' + username.substring(0, 3).toUpperCase() + '-' + Date.now().toString().slice(-6), CX, 950);
};

// Lv7 至尊版证书 - 流光专属纹章
const drawUltimateCertificate = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  level: SecurityLevel,
  username: string,
  date: string,
  score: number
) => {
    const CX = canvas.width / 2;
    const CY = canvas.height / 2;
    
    // ========================================
    // Lv7 至尊证书 - 烫金流光纹章版
    // ========================================
    
    // ========== 第1层：深邃星空背景 ==========
    const bgGrad = ctx.createRadialGradient(CX, CY, 0, CX, CY, canvas.width * 0.8);
    bgGrad.addColorStop(0, '#0F0A1E');
    bgGrad.addColorStop(0.4, '#0A0614');
    bgGrad.addColorStop(1, '#020205');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // ========== 第2层：星空点缀 ==========
    const starPositions = [
      [80,60],[200,90],[350,50],[500,85],[650,55],[800,80],[950,45],[1100,70],[1250,60],[1320,85],
      [60,200],[180,250],[320,180],[480,220],[640,190],[800,230],[960,185],[1120,210],[1280,195],
      [100,380],[250,350],[400,400],[550,360],[700,390],[850,340],[1000,380],[1150,355],[1300,385],
      [80,550],[200,580],[350,560],[500,590],[650,570],[800,600],[950,565],[1100,585],[1250,575],
      [100,750],[230,780],[380,760],[530,790],[680,770],[830,800],[980,765],[1130,785],[1280,775],
      [60,920],[180,940],[320,910],[460,950],[600,925],[740,945],[880,915],[1020,935],[1160,920],[1300,910]
    ];
    starPositions.forEach(([x, y]) => {
      const size = Math.random() * 1.5 + 0.5;
      const alpha = Math.random() * 0.5 + 0.2;
      ctx.fillStyle = `rgba(255, 223, 100, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // ========== 第3层：多层流光效果 ==========
    // 中心大流光
    const centerLight = ctx.createRadialGradient(CX, CY, 0, CX, CY, 400);
    centerLight.addColorStop(0, 'rgba(255, 215, 0, 0.12)');
    centerLight.addColorStop(0.3, 'rgba(255, 180, 50, 0.06)');
    centerLight.addColorStop(0.6, 'rgba(255, 150, 0, 0.03)');
    centerLight.addColorStop(1, 'transparent');
    ctx.fillStyle = centerLight;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 左上流光
    const topLeftLight = ctx.createRadialGradient(150, 150, 0, 150, 150, 350);
    topLeftLight.addColorStop(0, 'rgba(255, 200, 100, 0.08)');
    topLeftLight.addColorStop(0.5, 'rgba(255, 180, 80, 0.03)');
    topLeftLight.addColorStop(1, 'transparent');
    ctx.fillStyle = topLeftLight;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 右下流光
    const bottomRightLight = ctx.createRadialGradient(canvas.width - 150, canvas.height - 150, 0, canvas.width - 150, canvas.height - 150, 350);
    bottomRightLight.addColorStop(0, 'rgba(255, 180, 50, 0.08)');
    bottomRightLight.addColorStop(0.5, 'rgba(255, 160, 30, 0.03)');
    bottomRightLight.addColorStop(1, 'transparent');
    ctx.fillStyle = bottomRightLight;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // ========== 第4层：专属纹章（顶部中央）==========
    ctx.save();
    ctx.translate(CX, 85);
    
    // 纹章外圈光芒
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 25;
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(25 * Math.cos(angle), 25 * Math.sin(angle));
      ctx.lineTo(45 * Math.cos(angle), 45 * Math.sin(angle));
      ctx.stroke();
    }
    
    // 纹章主体 - 盾牌形状
    const shieldGrad = ctx.createLinearGradient(-30, -30, 30, 30);
    shieldGrad.addColorStop(0, '#B8860B');
    shieldGrad.addColorStop(0.3, '#FFD700');
    shieldGrad.addColorStop(0.5, '#FFF8DC');
    shieldGrad.addColorStop(0.7, '#FFD700');
    shieldGrad.addColorStop(1, '#B8860B');
    ctx.fillStyle = shieldGrad;
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(25, -20);
    ctx.lineTo(30, 5);
    ctx.quadraticCurveTo(25, 25, 0, 35);
    ctx.quadraticCurveTo(-25, 25, -30, 5);
    ctx.lineTo(-25, -20);
    ctx.closePath();
    ctx.fill();
    
    // 盾牌内圈
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(18, -14);
    ctx.lineTo(22, 3);
    ctx.quadraticCurveTo(18, 18, 0, 26);
    ctx.quadraticCurveTo(-18, 18, -22, 3);
    ctx.lineTo(-18, -14);
    ctx.closePath();
    ctx.stroke();
    
    // 盾牌中心皇冠
    ctx.fillStyle = '#0A0614';
    ctx.font = 'bold 22px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('👑', 0, 2);
    
    ctx.restore();
    
    // ========== 第5层：多层烫金边框 ==========
    // 最外层烫金边框
    const outerGold = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    outerGold.addColorStop(0, '#B8860B');
    outerGold.addColorStop(0.25, '#FFD700');
    outerGold.addColorStop(0.5, '#FFF8DC');
    outerGold.addColorStop(0.75, '#FFD700');
    outerGold.addColorStop(1, '#B8860B');
    ctx.strokeStyle = outerGold;
    ctx.lineWidth = 15;
    ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);
    
    // 第二层烫金边框
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
    ctx.lineWidth = 3;
    ctx.strokeRect(35, 35, canvas.width - 70, canvas.height - 70);
    
    // 第三层淡金线
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110);
    
    // 四角专属装饰
    const drawUltimateCornerDecor = (x: number, y: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // 外层L形
      const cornerGrad = ctx.createLinearGradient(0, 0, 80, 80);
      cornerGrad.addColorStop(0, '#FFD700');
      cornerGrad.addColorStop(0.5, '#FFF8DC');
      cornerGrad.addColorStop(1, '#B8860B');
      ctx.strokeStyle = cornerGrad;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(80, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 80);
      ctx.stroke();
      
      // 内层L形
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(10, 10);
      ctx.lineTo(60, 10);
      ctx.moveTo(10, 10);
      ctx.lineTo(10, 60);
      ctx.stroke();
      
      // 角落星芒
      ctx.fillStyle = '#FFD700';
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.arc(45 + 20 * Math.cos(angle), 45 + 20 * Math.sin(angle), 2, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.restore();
    };
    
    drawUltimateCornerDecor(45, 45, 0);
    drawUltimateCornerDecor(canvas.width - 45, 45, Math.PI / 2);
    drawUltimateCornerDecor(canvas.width - 45, canvas.height - 45, Math.PI);
    drawUltimateCornerDecor(45, canvas.height - 45, -Math.PI / 2);
    
    // ========== 第6层：流光分隔线函数 ==========
    const drawShimmerLineLocal = (y: number, width: number, lineWidth: number = 2) => {
      const startX = CX - width / 2;
      const endX = CX + width / 2;
      const grad = ctx.createLinearGradient(startX, y, endX, y);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.1, 'rgba(184, 134, 11, 0.4)');
      grad.addColorStop(0.3, 'rgba(255, 215, 0, 0.7)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.7, 'rgba(255, 215, 0, 0.7)');
      grad.addColorStop(0.9, 'rgba(184, 134, 11, 0.4)');
      grad.addColorStop(1, 'transparent');
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
      
      // 中心菱形装饰
      ctx.save();
      ctx.translate(CX, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
      ctx.fillRect(-6, -6, 12, 12);
      ctx.restore();
    };
    
    // ========== 文字居中设置 ==========
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // ========== 第7层：网站标识 ==========
    ctx.save();
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 20;
    const brandGold = ctx.createLinearGradient(CX - 120, 140, CX + 120, 140);
    brandGold.addColorStop(0, '#B8860B');
    brandGold.addColorStop(0.3, '#FFD700');
    brandGold.addColorStop(0.5, '#FFF8DC');
    brandGold.addColorStop(0.7, '#FFD700');
    brandGold.addColorStop(1, '#B8860B');
    ctx.fillStyle = brandGold;
    ctx.font = 'bold 36px "Microsoft YaHei", sans-serif';
    ctx.fillText('⚡ Lee信安 ⚡', CX, 140);
    ctx.restore();
    
    ctx.font = '16px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#C9A961';
    ctx.fillText('网络安全知识分享平台 · 至尊认证', CX, 175);
    
    // ========== 第8层：流光分隔线 ==========
    drawShimmerLineLocal(205, canvas.width - 250, 3);
    
    // ========== 第9层：证书标题 ==========
    ctx.save();
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 35;
    const titleGold = ctx.createLinearGradient(CX - 300, 280, CX + 300, 280);
    titleGold.addColorStop(0, '#B8860B');
    titleGold.addColorStop(0.2, '#FFD700');
    titleGold.addColorStop(0.4, '#FFF8DC');
    titleGold.addColorStop(0.5, '#FFFFFF');
    titleGold.addColorStop(0.6, '#FFF8DC');
    titleGold.addColorStop(0.8, '#FFD700');
    titleGold.addColorStop(1, '#B8860B');
    ctx.fillStyle = titleGold;
    ctx.font = 'bold 68px "Microsoft YaHei", sans-serif';
    ctx.fillText('网安资质至尊证书', CX, 280);
    ctx.restore();
    
    // 英文副标题
    ctx.font = '22px "Times New Roman", serif';
    ctx.fillStyle = '#C9A961';
    ctx.fillText('ULTIMATE CERTIFICATE OF SECURITY QUALIFICATION', CX, 330);
    
    // ========== 第10层：内容区域背景 ==========
    ctx.fillStyle = 'rgba(255, 215, 0, 0.03)';
    ctx.fillRect(100, 365, canvas.width - 200, 320);
    
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.15)';
    ctx.lineWidth = 2;
    ctx.strokeRect(100, 365, canvas.width - 200, 320);
    
    // ========== 第11层：正文内容 ==========
    ctx.font = '24px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#E0E0E0';
    ctx.fillText('兹郑重证明', CX, 420);
    
    // 用户名 - 铂金流光效果
    ctx.save();
    ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
    ctx.shadowBlur = 25;
    const userNameGrad = ctx.createLinearGradient(CX - 180, 500, CX + 180, 500);
    userNameGrad.addColorStop(0, '#C0C0C0');
    userNameGrad.addColorStop(0.2, '#E8E8E8');
    userNameGrad.addColorStop(0.4, '#FFFFFF');
    userNameGrad.addColorStop(0.5, '#FFFAFA');
    userNameGrad.addColorStop(0.6, '#FFFFFF');
    userNameGrad.addColorStop(0.8, '#E8E8E8');
    userNameGrad.addColorStop(1, '#C0C0C0');
    ctx.fillStyle = userNameGrad;
    ctx.font = 'bold 60px "Microsoft YaHei", sans-serif';
    ctx.fillText(username, CX, 500);
    ctx.restore();
    
    // 用户名下流光装饰线
    const nameWidth = ctx.measureText(username).width;
    drawShimmerLineLocal(540, nameWidth + 80, 3);
    
    ctx.font = '26px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#E0E0E0';
    ctx.fillText('凭借卓越成就与非凡实力，荣获', CX, 600);
    
    // ========== 第12层：等级称号 - 至尊烫金发光 ==========
    ctx.save();
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 40;
    const levelGold = ctx.createLinearGradient(CX - 250, 680, CX + 250, 680);
    levelGold.addColorStop(0, '#B8860B');
    levelGold.addColorStop(0.2, '#FFD700');
    levelGold.addColorStop(0.4, '#FFF8DC');
    levelGold.addColorStop(0.5, '#FFFFFF');
    levelGold.addColorStop(0.6, '#FFF8DC');
    levelGold.addColorStop(0.8, '#FFD700');
    levelGold.addColorStop(1, '#B8860B');
    ctx.fillStyle = levelGold;
    ctx.font = 'bold 56px "Microsoft YaHei", sans-serif';
    ctx.fillText(level.name + ' ' + getOfficialLevelName(level.id), CX, 680);
    ctx.restore();
    
    // ========== 第13层：等级描述 ==========
    ctx.font = '18px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#909090';
    ctx.fillText('全网安全由你守护，攻防两端皆有建树，圈内传说级人物', CX, 740);
    
    // ========== 第14层：流光分隔线 ==========
    drawShimmerLineLocal(780, canvas.width - 250, 2);
    
    // ========== 第15层：授予信息 ==========
    ctx.font = '22px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#C9A961';
    ctx.fillText('授予时间：' + date, CX, 830);
    if (score > 0) {
      ctx.fillText('考试成绩：' + score + ' 分', CX, 870);
    }
    
    // ========== 第16层：至尊印章 ==========
    ctx.save();
    ctx.translate(canvas.width - 150, 880);
    
    // 外层光晕
    ctx.shadowColor = 'rgba(255, 215, 0, 0.5)';
    ctx.shadowBlur = 25;
    
    // 印章背景
    const sealBg = ctx.createRadialGradient(0, 0, 0, 0, 0, 70);
    sealBg.addColorStop(0, 'rgba(255, 215, 0, 0.15)');
    sealBg.addColorStop(0.7, 'rgba(255, 215, 0, 0.05)');
    sealBg.addColorStop(1, 'transparent');
    ctx.fillStyle = sealBg;
    ctx.beginPath();
    ctx.arc(0, 0, 70, 0, Math.PI * 2);
    ctx.fill();
    
    // 外圈
    const sealGold = ctx.createLinearGradient(-60, -60, 60, 60);
    sealGold.addColorStop(0, '#FFD700');
    sealGold.addColorStop(0.5, '#FFF8DC');
    sealGold.addColorStop(1, '#FFD700');
    ctx.strokeStyle = sealGold;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 60, 0, Math.PI * 2);
    ctx.stroke();
    
    // 内圈
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, Math.PI * 2);
    ctx.stroke();
    
    // 八角星芒
    ctx.fillStyle = '#FFD700';
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.arc(55 * Math.cos(angle), 55 * Math.sin(angle), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // 弧形文字
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 12px "Microsoft YaHei", sans-serif';
    const topText = 'Lee信安至尊认证中心';
    for (let i = 0; i < topText.length; i++) {
      const angle = (Math.PI / (topText.length + 1)) * (i + 1) - Math.PI / 2 - Math.PI;
      const px = 42 * Math.cos(angle);
      const py = 42 * Math.sin(angle);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillText(topText[i], 0, 0);
      ctx.restore();
    }
    
    // 中心皇冠
    ctx.font = '24px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('👑', 0, -8);
    
    // 至尊文字
    ctx.font = 'bold 16px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#FFD700';
    ctx.fillText('至尊', 0, 18);
    
    ctx.restore();
    
    // ========== 第17层：证书编号 ==========
    ctx.font = '14px "Courier New", monospace';
    ctx.fillStyle = '#606060';
    ctx.textAlign = 'center';
    const certId = 'LEESEC-07-' + username.substring(0, 3).toUpperCase() + '-' + Date.now().toString().slice(-6);
    ctx.fillText('证书编号：' + certId, CX, 930);
    
    // 底部说明
    ctx.font = '13px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#505050';
    ctx.fillText('本证书由Lee信安网安资质至尊认证中心颁发', CX, 960);
};

// 创建烫金渐变
const createGoldGradient = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => {
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, '#B8860B');
  grad.addColorStop(0.2, '#FFD700');
  grad.addColorStop(0.4, '#FFF8DC');
  grad.addColorStop(0.5, '#FFFFFF');
  grad.addColorStop(0.6, '#FFF8DC');
  grad.addColorStop(0.8, '#FFD700');
  grad.addColorStop(1, '#B8860B');
  return grad;
};

// 创建铂金渐变
const createPlatinumGradient = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => {
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, '#C0C0C0');
  grad.addColorStop(0.2, '#F5F5F5');
  grad.addColorStop(0.4, '#FFFFFF');
  grad.addColorStop(0.5, '#FFFAFA');
  grad.addColorStop(0.6, '#FFFFFF');
  grad.addColorStop(0.8, '#F5F5F5');
  grad.addColorStop(1, '#C0C0C0');
  return grad;
};

// 绘制流光背景
const drawFlowingLight = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
  const CX = canvas.width / 2;
  const CY = canvas.height / 2;
  
  // 中心流光
  const light1 = ctx.createRadialGradient(CX, CY, 0, CX, CY, 350);
  light1.addColorStop(0, 'rgba(255, 215, 0, 0.06)');
  light1.addColorStop(0.5, 'rgba(255, 215, 0, 0.02)');
  light1.addColorStop(1, 'transparent');
  ctx.fillStyle = light1;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 左上流光
  const light2 = ctx.createRadialGradient(200, 200, 0, 200, 200, 300);
  light2.addColorStop(0, 'rgba(255, 200, 100, 0.03)');
  light2.addColorStop(1, 'transparent');
  ctx.fillStyle = light2;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 右下流光
  const light3 = ctx.createRadialGradient(canvas.width - 200, canvas.height - 200, 0, canvas.width - 200, canvas.height - 200, 300);
  light3.addColorStop(0, 'rgba(255, 180, 50, 0.03)');
  light3.addColorStop(1, 'transparent');
  ctx.fillStyle = light3;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
};

// 绘制流光分隔线
const drawShimmerLine = (ctx: CanvasRenderingContext2D, cx: number, y: number, width: number) => {
  const startX = cx - width / 2;
  const endX = cx + width / 2;
  
  const grad = ctx.createLinearGradient(startX, y, endX, y);
  grad.addColorStop(0, 'transparent');
  grad.addColorStop(0.15, 'rgba(184, 134, 11, 0.5)');
  grad.addColorStop(0.35, 'rgba(255, 215, 0, 0.7)');
  grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.65, 'rgba(255, 215, 0, 0.7)');
  grad.addColorStop(0.85, 'rgba(184, 134, 11, 0.5)');
  grad.addColorStop(1, 'transparent');
  
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX, y);
  ctx.lineTo(endX, y);
  ctx.stroke();
  
  // 中心菱形装饰
  ctx.save();
  ctx.translate(cx, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = 'rgba(255, 215, 0, 0.8)';
  ctx.fillRect(-5, -5, 10, 10);
  ctx.restore();
};

// 绘制角落装饰 - 基础版
const drawCornerOrnament = (ctx: CanvasRenderingContext2D, x: number, y: number, rotation: number, color: string) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(50, 0);
  ctx.lineTo(50, 15);
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 50);
  ctx.lineTo(15, 50);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(35, 35, 8, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.restore();
};

// 绘制顶部装饰
const drawTopDecoration = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
  ctx.save();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  
  // 左侧装饰
  ctx.beginPath();
  ctx.moveTo(x - 150, y);
  ctx.lineTo(x - 100, y);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(x - 80, y, 5, 0, Math.PI * 2);
  ctx.stroke();
  
  // 中央菱形
  ctx.beginPath();
  ctx.moveTo(x, y - 15);
  ctx.lineTo(x + 15, y);
  ctx.lineTo(x, y + 15);
  ctx.lineTo(x - 15, y);
  ctx.closePath();
  ctx.stroke();
  
  // 右侧装饰
  ctx.beginPath();
  ctx.moveTo(x + 100, y);
  ctx.lineTo(x + 150, y);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(x + 80, y, 5, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.restore();
};

// 绘制高级角落装饰
const drawPremiumCorner = (ctx: CanvasRenderingContext2D, x: number, y: number, rotation: number) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  
  const goldGrad = ctx.createLinearGradient(0, 0, 80, 80);
  goldGrad.addColorStop(0, '#F4D03F');
  goldGrad.addColorStop(0.5, '#D4AF37');
  goldGrad.addColorStop(1, '#F4D03F');
  
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  
  // L形边框
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(80, 0);
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 80);
  ctx.stroke();
  
  // 装饰点
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.arc(60, 20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(20, 60, 6, 0, Math.PI * 2);
  ctx.fill();
  
  // 角落星形
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(40, 40);
    ctx.lineTo(40 + 25 * Math.cos(i * Math.PI / 2), 40 + 25 * Math.sin(i * Math.PI / 2));
    ctx.stroke();
  }
  
  ctx.restore();
};

// 绘制基础印章
const drawBasicSeal = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
  ctx.save();
  ctx.translate(x, y);
  
  ctx.strokeStyle = color === 'blue' ? '#3B82F6' : '#22C55E';
  ctx.lineWidth = 3;
  
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.fillStyle = color === 'blue' ? '#3B82F6' : '#22C55E';
  ctx.font = 'bold 18px "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('认证', 0, -8);
  ctx.fillText('通过', 0, 12);
  
  ctx.restore();
};

// 绘制进阶印章
const drawAdvancedSeal = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
  ctx.save();
  ctx.translate(x, y);
  
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 4;
  
  ctx.beginPath();
  ctx.arc(0, 0, 55, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // 弧形文字
  ctx.fillStyle = '#DC2626';
  ctx.font = 'bold 14px "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  const topText = 'Lee信安认证中心';
  for (let i = 0; i < topText.length; i++) {
    const angle = (Math.PI / (topText.length + 1)) * (i + 1) - Math.PI / 2 - Math.PI;
    const px = 40 * Math.cos(angle);
    const py = 40 * Math.sin(angle);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(topText[i], 0, 0);
    ctx.restore();
  }
  
  ctx.font = 'bold 20px "Microsoft YaHei", sans-serif';
  ctx.fillText('认证', 0, -10);
  ctx.fillText('通过', 0, 15);
  
  ctx.restore();
};

// 绘制高级印章
const drawPremiumSeal = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
  ctx.save();
  ctx.translate(x, y);
  
  // 外圈装饰
  const sealGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 60);
  sealGrad.addColorStop(0, 'rgba(220, 38, 38, 0.3)');
  sealGrad.addColorStop(1, 'rgba(220, 38, 38, 0.1)');
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 60, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 55, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.strokeStyle = '#F87171';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.stroke();
  
  // 五角星装饰
  ctx.fillStyle = '#DC2626';
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * 2 / 5 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(52 * Math.cos(angle), 52 * Math.sin(angle), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // 弧形文字
  ctx.fillStyle = '#DC2626';
  ctx.font = 'bold 12px "Microsoft YaHei", sans-serif';
  const topText = 'Lee信安高级认证中心';
  for (let i = 0; i < topText.length; i++) {
    const angle = (Math.PI / (topText.length + 1)) * (i + 1) - Math.PI / 2 - Math.PI;
    const px = 40 * Math.cos(angle);
    const py = 40 * Math.sin(angle);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(topText[i], 0, 0);
    ctx.restore();
  }
  
  ctx.font = 'bold 22px "Microsoft YaHei", sans-serif';
  ctx.fillText('高级', 0, -10);
  ctx.fillText('认证', 0, 15);
  
  ctx.restore();
};
