/**
 * Lv7 至尊证书 - HTML版本
 * 所有文字强制居中，印章固定右下角
 */

import React from 'react';

interface Lv7CertificateProps {
  username: string;
  levelName: string; // 如 "Lv7 安全技术专家"
  date: string;
  score?: number;
  certificateId?: string;
}

export const Lv7Certificate: React.FC<Lv7CertificateProps> = ({
  username,
  levelName,
  date,
  score,
  certificateId
}) => {
  return (
    <div className="lv7-certificate-wrapper">
      <style>{`
        /* ========== Lv7 证书 全局强制居中样式 请勿覆盖 ========== */
        .lv7-certificate * {
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
          float: none !important;
        }

        /* Lv7 证书容器 */
        .lv7-certificate {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          padding: 40px 60px;
          position: relative;
          background: linear-gradient(135deg, #1A0A2E 0%, #0D0628 50%, #05051A 100%);
          border: 8px solid;
          border-image: linear-gradient(135deg, #FFD700, #FFA500, #FFD700) 1;
          border-radius: 12px;
          overflow: hidden;
          min-height: 500px;
        }

        /* 星光背景 */
        .lv7-certificate::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(1px 1px at 20px 30px, rgba(255, 215, 0, 0.4), transparent),
            radial-gradient(1px 1px at 40px 70px, rgba(255, 215, 0, 0.3), transparent),
            radial-gradient(1.5px 1.5px at 90px 40px, rgba(255, 215, 0, 0.5), transparent),
            radial-gradient(1px 1px at 130px 80px, rgba(255, 215, 0, 0.2), transparent),
            radial-gradient(1.5px 1.5px at 160px 120px, rgba(255, 215, 0, 0.4), transparent);
          background-size: 200px 150px;
          pointer-events: none;
        }

        /* 内框装饰 */
        .lv7-certificate::after {
          content: '';
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          bottom: 20px;
          border: 2px solid rgba(255, 215, 0, 0.3);
          border-radius: 8px;
          pointer-events: none;
        }

        /* 标题 */
        .lv7-certificate .cert-title {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 42px !important;
          font-weight: bold !important;
          color: #FFD700 !important;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
          margin-bottom: 8px !important;
          position: relative;
          z-index: 1;
        }

        /* 英文标题 */
        .lv7-certificate .cert-subtitle {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 12px !important;
          color: #B8A060 !important;
          letter-spacing: 2px;
          margin-bottom: 20px !important;
          position: relative;
          z-index: 1;
        }

        /* 分隔线 */
        .lv7-certificate .divider {
          width: 60% !important;
          height: 2px;
          background: linear-gradient(90deg, transparent, #FFD700, transparent);
          margin: 20px auto !important;
          position: relative;
          z-index: 1;
        }

        /* 网站标识 */
        .lv7-certificate .site-brand {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 20px !important;
          font-weight: bold !important;
          color: #FFD700 !important;
          margin-bottom: 30px !important;
          position: relative;
          z-index: 1;
        }

        /* 「兹郑重证明」*/
        .lv7-certificate .cert-intro {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 16px !important;
          color: #C0C0C0 !important;
          margin-bottom: 20px !important;
          position: relative;
          z-index: 1;
        }

        /* 用户名 */
        .lv7-certificate .username {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 36px !important;
          font-weight: bold !important;
          background: linear-gradient(90deg, #FFD700, #FFFFFF, #FFD700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: none;
          filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
          margin-bottom: 15px !important;
          position: relative;
          z-index: 1;
        }

        /* 用户名下划线 */
        .lv7-certificate .username-line {
          width: 200px !important;
          height: 2px;
          background: linear-gradient(90deg, transparent, #FFD700, transparent);
          margin: 0 auto 20px !important;
          position: relative;
          z-index: 1;
        }

        /* 「荣获」文案 */
        .lv7-certificate .honor-text {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 16px !important;
          color: #B0B0B0 !important;
          margin-bottom: 15px !important;
          position: relative;
          z-index: 1;
        }

        /* 等级称号（核心大文字） */
        .lv7-certificate .level-name {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 38px !important;
          font-weight: bold !important;
          color: #FFD700 !important;
          text-shadow: 0 0 25px rgba(255, 215, 0, 0.6);
          margin-bottom: 10px !important;
          position: relative;
          z-index: 1;
        }

        /* 等级描述 */
        .lv7-certificate .level-desc {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 13px !important;
          color: #606060 !important;
          margin-bottom: 30px !important;
          position: relative;
          z-index: 1;
        }

        /* 授予时间 */
        .lv7-certificate .grant-time {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 14px !important;
          color: #A0A0A0 !important;
          margin-bottom: 8px !important;
          position: relative;
          z-index: 1;
        }

        /* 考试成绩 */
        .lv7-certificate .exam-score {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 13px !important;
          color: #808080 !important;
          margin-bottom: 8px !important;
          position: relative;
          z-index: 1;
        }

        /* 证书编号 */
        .lv7-certificate .cert-id {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 11px !important;
          color: #505050 !important;
          font-family: 'Courier New', monospace;
          margin-bottom: 10px !important;
          position: relative;
          z-index: 1;
        }

        /* 底部描述 */
        .lv7-certificate .footer-text {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
          font-size: 11px !important;
          color: #404040 !important;
          position: relative;
          z-index: 1;
        }

        /* ========== 至尊印章 右下角定位 不重叠 ========== */
        .lv7-certificate .seal {
          position: absolute !important;
          right: 30px !important;
          bottom: 30px !important;
          width: 100px !important;
          height: 100px !important;
          z-index: 999 !important;
          border: 4px solid #DC143C;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(220, 20, 60, 0.1);
          box-shadow: 0 0 20px rgba(220, 20, 60, 0.3);
        }

        .lv7-certificate .seal-text {
          font-size: 24px;
          font-weight: bold;
          color: #DC143C;
          text-shadow: 0 0 10px rgba(220, 20, 60, 0.5);
        }
      `}</style>

      <div className="lv7-certificate">
        {/* 标题 */}
        <div className="cert-title">网安资质至尊证书</div>
        <div className="cert-subtitle">ULTIMATE CERTIFICATE OF SECURITY QUALIFICATION</div>
        
        <div className="divider"></div>
        
        {/* 网站标识 */}
        <div className="site-brand">Lee信安 · 网络安全知识分享平台</div>
        
        {/* 「兹郑重证明」*/}
        <div className="cert-intro">兹郑重证明</div>
        
        {/* 用户名 */}
        <div className="username">{username}</div>
        <div className="username-line"></div>
        
        {/* 荣获文案 */}
        <div className="honor-text">凭借卓越成就与非凡实力，荣获</div>
        
        {/* Lv7等级 */}
        <div className="level-name">{levelName}</div>
        <div className="level-desc">全网安全由你守护，攻防两端皆有建树，圈内传说级人物</div>
        
        <div className="divider"></div>
        
        {/* 授予时间 */}
        <div className="grant-time">授予时间：{date}</div>
        
        {/* 考试成绩 */}
        {score !== undefined && score > 0 && (
          <div className="exam-score">考试成绩：{score} 分</div>
        )}
        
        {/* 证书编号 */}
        <div className="cert-id">
          证书编号：{certificateId || `LEESEC-07-${username.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`}
        </div>
        
        {/* 底部描述 */}
        <div className="footer-text">本证书由Lee信安网安资质至尊认证中心颁发</div>
        
        {/* 印章 - 固定右下角 */}
        <div className="seal">
          <span className="seal-text">至尊</span>
        </div>
      </div>
    </div>
  );
};

export default Lv7Certificate;
