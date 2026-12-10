'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Sparkles, Activity, ShieldCheck, Clock, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Home() {
  const t = useTranslations('Index');
  const locale = useLocale();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="ai-landing-shell">
      <LanguageSwitcher />
      <div className="ai-ambient ai-ambient-one" />
      <div className="ai-ambient ai-ambient-two" />

      <motion.main
        className="ai-landing-card"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="ai-brand-lockup">
          <img
            src="/seoul_n_derma_logo.png"
            alt="서울엔피부과의원 Seoul N Dermatologic Clinic"
            className="ai-brand-logo"
          />
        </motion.div>

        <motion.section variants={item} className="ai-hero-copy">
          <div className="ai-system-pill">
            <Stethoscope size={18} />
            <span>AI 피부 분석 시스템</span>
          </div>
          <h1>
            <span>서울엔피부과의원</span>
            <strong>Skin Analysis System</strong>
          </h1>
          <p>{t('hero_description')}</p>
        </motion.section>

        <motion.section variants={item} className="ai-message-panel">
          <div className="ai-message-icon">
            <ShieldCheck size={26} />
          </div>
          <div>
            <h2>피부 분석 후 맞춤 시술 추천</h2>
            <p>
              AI 설문조사와 피부 분석 결과를 바탕으로 나에게 맞는 시술 방향을 빠르게 확인할 수 있습니다.
              솔직하고 꼼꼼하게 답변해 주실수록 의료진이 더 정확한 추천을 도와드릴 수 있습니다.
            </p>
          </div>
        </motion.section>

        <motion.div variants={item} className="ai-info-row">
          <span>
            <ShieldCheck size={18} />
            개인정보 보호
          </span>
          <span>
            <Clock size={18} />
            약 3분 소요
          </span>
        </motion.div>

        <motion.section variants={item} className="ai-mode-section">
          <h2>시술을 선택해 주세요</h2>

          <div className="ai-actions-grid">
            <Link href={`/${locale}/consult/light`} className="ai-mode-card ai-mode-card-primary">
              <div className="ai-mode-icon">
                <Sparkles size={30} />
              </div>
              <div className="ai-mode-copy">
                <span>{t('mode_light_badge')}</span>
                <h3>{t('mode_light_desc')}</h3>
                <p>{t('card_consultation_desc')}</p>
              </div>
              <div className="ai-mode-action">
                Start Analysis <ArrowRight size={18} />
              </div>
            </Link>

            <Link href={`/${locale}/consult/full/intro`} className="ai-mode-card ai-mode-card-secondary">
              <div className="ai-mode-icon">
                <Activity size={30} />
              </div>
              <div className="ai-mode-copy">
                <span>{t('mode_full_badge')}</span>
                <h3>
                  {t('mode_full_title')}
                  <em>Premium</em>
                </h3>
                <p>{t('mode_full_desc')}</p>
              </div>
              <div className="ai-mode-action">
                Details <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </motion.section>
      </motion.main>
    </div>
  );
}
