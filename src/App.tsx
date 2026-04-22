/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, ReactNode } from 'react';
import { 
  Menu, 
  Home, 
  Zap, 
  Globe, 
  FileText, 
  User, 
  School, 
  Factory, 
  Languages, 
  Users,
  Calendar,
  MousePointer2,
  Cpu,
  ChevronRight,
  Info,
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Container = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle, bgText }: { title: string, subtitle: string, bgText: string }) => (
  <div className="relative mb-12">
    <div className="absolute -top-10 left-0 text-7xl md:text-9xl font-display text-primary/5 tracking-tighter whitespace-nowrap select-none">
      {bgText}
    </div>
    <div className="relative pt-4">
      <h2 className="text-3xl md:text-5xl font-display font-bold text-primary tracking-tight">
        {title} <span className="text-primary-container text-xl md:text-2xl font-body ml-4 opacity-80">{subtitle}</span>
      </h2>
    </div>
  </div>
);

const CornerBox = ({ children, className = "", highlight = true }: { children: ReactNode, className?: string, highlight?: boolean, key?: React.Key }) => (
  <div className={`relative bg-surface-container p-6 group transition-all duration-300 ${highlight ? 'corner-highlight-tl corner-highlight-br' : ''} ${className}`}>
    {children}
  </div>
);

// --- Sections ---

const AppHome = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-16"
    >
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center overflow-hidden border-b border-outline-variant/20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAarThVTj_KkQ9jXaqf6sh7mPHHiM5f7awlMT9McxceWUKigPE1pdl_GCw77FmlcT4ziC-gkq8phvGdakEthcw2AUzLVtE5KicA7S4F5fb2lrJ2p7wpn_-57Oq2MPICvVvgqPgXzdwb6b00HHNf-hgH6P7w8carBaB5VkS2UWl2gXgjMM7hfIrUe2DcVX8UyQtQxCao3t1axFncdLqmyv8-xp_tQNt2tCv5E2qbrmgg7p4gIozThpjIPRJEn9AeqmSTDXgLnFa9Fw" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 glow-bg"></div>
        </div>

        <Container className="relative z-10 w-full pt-16">
          <div className="relative mb-8">
            <div className="absolute -top-12 left-0 text-8xl md:text-9xl font-display text-primary/5 tracking-tighter whitespace-nowrap select-none overflow-hidden">
              CAMP 2024
            </div>
            <h1 className="font-display font-bold text-4xl md:text-7xl text-primary tracking-tight leading-tight mb-4">
              Smart Chongqing International Youth<br />
              <span className="text-primary-container">Science Technology & Culture Camp</span>
            </h1>
            <h2 className="font-body text-xl md:text-2xl text-on-surface-variant font-semibold tracking-wide">
              智造重庆·国际青年科技文化营
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-4 bg-surface-container-highest/20 backdrop-blur-md p-4 border border-outline-variant/30">
            {['高校学习', '名企参访', '魅力重庆', '国际交友'].map((tag, i) => (
              <div key={tag} className="flex items-center gap-3">
                <span className="font-label text-sm text-primary tracking-widest uppercase">{tag}</span>
                {i < 3 && <div className="w-1 h-1 bg-primary-container"></div>}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Highlights Section */}
      <section className="py-12">
        <Container>
          <SectionHeader title="核心亮点" subtitle="Core Highlights" bgText="HIGHLIGHTS" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                id: 'TECH',
                title: '硬核科技',
                subtitle: 'Cutting-Edge Technology',
                desc: '从高校到产业的全链条体验 / Full-chain experience from universities to industry',
                imgs: [
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCkflCKYydNXtmvuLxOOqgKGxBjX0r_CoYCvYXiXnCf-XfRHX4JZ3NpXrObGYr-j1YvCCGzSqS7HUbSn810z0Ah1-QgC-4z377oLul6aVh5XoVUDXqh7LYE-ZjE9JXtV9TfwL6030l2rAGuHUC3ETK6OjV2Lv_RqCNfBtJNgnjH8E6_JAY6QfUYx7NE9mwUJ_DUB9TR5mpm-VPhC4hdhB4ufiXrLhq8h3HMU8dzgwMq8JxKDUmGNo5AvcGOEEjjkoxwbZN5KJB9BA',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuDsd5UHmrqexK_XMly4WX_xxn682g2WLhhmM2tkPwDBJIzKyTVUF8-Bof0ahv8Lxes70rxEjhgWySZJjvnaDc5iMJJpwN09JLMjygx5X3jy9l0Aw_cXts1q5EsiP-GIJ1ImgwpmllcVYm4kD-2LSxX2wtB1jBy_Tyyh2AUtCJhQmeJxcKwEneCUK99ioqyLejdEurQGrTEWeWhrmoP5gnTCV7tQsdAzBnnpUwEGKNIopA9XqD38ITAxLDAhhM5kxMhv5gPwOKwO5g'
                ]
              },
              {
                id: 'CULTURE',
                title: '山城文化沉浸',
                subtitle: "ChongQing's Cultural Immersion",
                desc: '科技与烟火气的双重碰撞 / Dual fusion of technology and authentic local life',
                imgs: [
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCzOwl8kWJ8RTFvWGx4EQT48PksjUU371Xqis-WMklUpNCydAAxnDFh1kCThqE8qnvWJW-GqmMonfQDR9ssaM5TSEfd6keIPMf59PMytXs0Z--bWvuQ89r1ypTkFwSApC77JTVszSFG6HVQXI6OJiCSSCEEpVQcUXZvMSSIyAjOKioED6m85DH8KSoG3J_QawJwPNi0qjn9FMkCYpg5L-UCKa1k53wet9N6JneE6Jarl7OVkZ6SlP91b-HJYDD43LfyAWjYlWCF7A',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuACLp_EZDzWvHegNfQVnAdp8cLzvTYzwkyJCQfUXifxKz3HZXzgtMMRNYKl53U4QitvZ9rmy7vu-BV0LbNUv12faQN4l2NdGLFW9OCx0S6gSPB7ezN08e8PiHXd4CwSfcwxV_cDyWB0y7LVaKdXX58PMcK2isqJfVlqIBpWkOwbGTnuwfaNjNmr37tixpATm6dgJsim6VzIANjjLfBblw09wEVE0yXK67DplMkw4q-Yd9mKJFp-CnFj5hEnx-morvKv4P8jfhwIaA'
                ]
              },
              {
                id: 'GLOBAL',
                title: '国际友好设计',
                subtitle: 'International-Friendly Design',
                desc: '专为来华留学生定制 / Customized for international students in China',
                imgs: [
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuB8H-Z4j4yGGZFTEavfuyODaqOqZhwnJsmjzbazUqPcr1JHPsDJLcN1k4lZJ4_g0RgvSJt1vUZIi6caT2sxm_ZQY5AtGM55ElDgedSSeS8u16bNwfqxy4snJ_OK9TL4ey9BX2zQBxipQuRqy4_aC0zbLCAohGvbJ6yuqJbWu7AwY-K1wG-QPpkJnxW4gtKk5id9nUkNNghUfxWVXIcdVQiS8bkVG8UkLTbnMpx5wEv2NyIDq7PEU3cm2zgJri5w2Oj4k0ITUuCdPg',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBhd7CU5MVfN40KX5UoUfD1JEkKDmgHE1vwoBJBUiSgzANz-HzQmURtkgZAMG8y69FNg2jvRz2LG2P8aCwU5lRdnFEnZ0SGxdDuGp-GdccVaz_Fn7_Gb40PK4T15dAkFPyG9xkgZrU0HzKNfbFI6b2THOU9LHuYVUi-gd2I7oVJYm-uMCdBv8l8EjBPXsT07D3nouH40xZDMhejCOgoZdbln7-jwBM8gTbpWeYMs6gdzSVrnP-ccaA0CuTGPpuQN2Hick22-vE5OA'
                ]
              }
            ].map((card) => (
              <CornerBox key={card.id} className="hover:bg-surface-container-high cursor-default transition-all duration-500">
                <div className="relative mb-6">
                  <div className="bilingual-header-bg text-6xl opacity-[0.03] -top-6 -left-2">{card.id}</div>
                  <h3 className="text-xl font-bold text-primary relative z-10">{card.title}</h3>
                  <p className="text-sm font-label text-primary-container relative z-10">{card.subtitle}</p>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6 h-12">
                  {card.desc}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {card.imgs.map((src, idx) => (
                    <div key={idx} className="aspect-[4/3] overflow-hidden border border-primary-container/10">
                      <img 
                        src={src} 
                        alt="Highlight" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                    </div>
                  ))}
                </div>
              </CornerBox>
            ))}
          </div>
        </Container>
      </section>
    </motion.div>
  );
};

const AppAdvantages = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-12 py-12"
    >
      <Container>
        <SectionHeader title="核心优势" subtitle="Core Advantages" bgText="ADVANTAGES" />

        <div className="space-y-8">
          {[
            {
              title: '顶尖高校资源-西南大学',
              subtitle: 'Top University Resources - Southwest University',
              icon: <School className="w-8 h-8 text-primary-container" />,
              desc: '西南大学是教育部直属重点综合大学，我们将带领学生深入这所百年学府，感受浓厚的学术氛围，共享优质教育资源。',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfaSO7uw5tMjcI6hwE8pd60G04vTng3Vj_I0GeFbIdtvypi2gC3uDGnx-2YFJg6oGYNS4pAk5nZ3orwJUv90LCG52-AionmtU84ZDMFem4UUiOarKRWNm5oIqYkyVe2hWoaq5ou4MXWB78CEFr4m8SPl0hg4p7ULC4go_cqvDYvgofDMZqtWIQcIcZ4G72JgD5fQBhQnEBEJoI8YRd_k1RgQIx12xuT5KuPahG7f-OMBOzAtMZAIgyo3SJ99nqjDQ8glcxcJaqLg',
              tag: 'UNIVERSITY'
            },
            {
              title: '标杆企业探访-长安、京东方',
              subtitle: 'Benchmark Enterprise Visits - Changan, BOE',
              icon: <Factory className="w-8 h-8 text-primary-container" />,
              desc: '走进中国汽车工业代表企业长安汽车和全球半导体显示领军企业京东方，近距离了解前沿科技应用，拓宽行业视野。',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcqeiTctP0rXS-Eq1h7HUCuvbNIrvfup4N__HS-ZKYbUgxA-8yUKWzdefguDz_jo06TMTYO71SIV6GkaaMbPpkzz6maYXUPxBzwJXx89cmqvfezkD2cD9yNRozsStCD7HSEPyP-CNZlTYiHTGWP3t4hAMUFFq7e4HAtLVdEj4XS48URdDEK9qBWLrByNp0DXoXebRLpbzHK-DKL9jp3DOc9hEfxVIKAWFcrX3Z06nh7hHJDTytOviI1xWT2Ur6y6ufqKFzNYAnJA',
              tag: 'ENTERPRISE',
              reverse: true
            },
            {
              title: '双语行程保障',
              subtitle: 'Bilingual Itinerary Support',
              icon: <Languages className="w-8 h-8 text-primary-container" />,
              desc: '全程提供中英双语服务，打破语言障碍，确保国际留学生与中国学生能够无缝沟通、深度交流。',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg3o2BzceQFWdnAXh4k_KClz8kuSfd90-L0JAEUWPeDh1CnTfqkvL5Be89ZaJ9ACQ8offxI-ArJCVVYfa7JVGs3_vM51LbFPYZQXMZd9oPO-kspV0osijyNgf4pgu7TKSG-2Ehjo0YuspueXwryjFyYdzpgNjYM2pOP7q8L3yHlhVqq3tkdICjDRrC69huekgfAn9kAzUuF1DXxcVT3cMxeznjHLPrbWfYISwqZ27fqWsZsSFp_2fxF-i-WR4x6uIniw5Hiak3rQ',
              tag: 'BILINGUAL'
            }
          ].map((item, i) => (
            <div 
              key={i}
              className={`flex flex-col md:flex-row ${item.reverse ? 'md:flex-row-reverse' : ''} bg-surface-container overflow-hidden group corner-highlight-tl corner-highlight-br transition-colors hover:bg-surface-container-high`}
            >
              <div className="w-full md:w-2/5 h-48 md:h-auto overflow-hidden shrink-0 relative">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-${item.reverse ? 'l' : 'r'} from-surface-container via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity`}></div>
              </div>
              <div className="p-8 flex-1 relative flex flex-col justify-center">
                <div className={`bilingual-header-bg text-6xl ${item.reverse ? 'right-0 left-auto translate-x-4' : '-translate-x-4'}`}>{item.tag}</div>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  {item.icon}
                  <div>
                    <h3 className="text-xl font-bold text-primary font-display">{item.title}</h3>
                    <p className="text-xs text-on-surface-variant font-label uppercase tracking-widest">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-on-surface leading-relaxed relative z-10 opacity-90 max-w-lg">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mt-12">
          {/* Info Section */}
          <div className="lg:w-7/12 bg-surface-container-low p-8 relative overflow-hidden border border-outline-variant/10">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary-container/10 to-transparent pointer-events-none"></div>
            <div className="space-y-6">
              {[
                { label: '招募对象', sub: 'Target Participants', icon: <Users className="w-4 h-4" />, val: '18+在华国际留学生、中国学生 / International students in China aged 18+, Chinese students' },
                { label: '研学时长', sub: 'Program Duration', icon: <Clock className="w-4 h-4" />, val: '3天2晚 / 3 D 2 N' },
                { label: '课程语言', sub: 'Course Language', icon: <Languages className="w-4 h-4" />, val: '中英双语 / Chinese & English' }
              ].map((row, idx) => (
                <div key={idx} className={`flex flex-col sm:flex-row sm:items-center gap-4 ${idx < 2 ? 'border-b border-outline-variant/10 pb-6' : ''}`}>
                  <div className="w-48 shrink-0 flex items-center gap-2">
                    <span className="text-on-surface-variant">{row.icon}</span>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-primary tracking-wider">{row.label}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase font-label">{row.sub}</span>
                    </div>
                  </div>
                  <div className="text-sm text-on-surface opacity-80">{row.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule Section */}
          <div className="lg:w-5/12 bg-surface-container-high p-8 corner-highlight-tl corner-highlight-br shadow-xl">
            <h3 className="text-2xl font-display font-bold text-primary mb-1">课程营期</h3>
            <p className="text-sm font-label text-primary-container mb-8 tracking-widest uppercase">Camp Schedule</p>
            <div className="space-y-4">
              {[
                { session: '1st Session', date: '5.15-5.17', active: true },
                { session: '2nd Session', date: '6.12-6.14', active: false }
              ].map((s, i) => (
                <div key={i} className={`flex items-center p-5 bg-background/40 border-l-2 ${s.active ? 'border-primary-fixed' : 'border-outline-variant/30 opacity-60'} transition-all hover:bg-background/60`}>
                  <div className="flex-1">
                    <p className="text-[10px] text-on-surface-variant font-label uppercase tracking-[0.2em] mb-1">{s.session}</p>
                    <p className={`text-2xl font-display font-bold tracking-widest ${s.active ? 'text-primary' : 'text-on-surface-variant'}`}>{s.date}</p>
                  </div>
                  <Calendar className={`w-8 h-8 ${s.active ? 'text-primary-container' : 'text-outline-variant'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </motion.div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main Content */}
      <main className="flex-1 relative bg-background pb-32">
        {/* Top Header */}
        <header className="fixed top-0 right-0 left-0 z-[60] bg-background/80 backdrop-blur-xl border-b border-outline-variant/10">
          <Container className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-primary-container/10 border border-primary-container/30">
                <Cpu className="w-5 h-5 text-primary-container" />
              </div>
              <span className="text-lg font-bold text-primary tracking-tighter font-display uppercase">SCIYTC 2024</span>
            </div>
            
            <button className="bg-gradient-to-br from-secondary-container to-on-secondary-container text-primary font-display font-bold text-[10px] uppercase tracking-widest px-4 py-2 shadow-[0_0_15px_rgba(1,81,255,0.3)] hover:brightness-110 active:scale-95 transition-all">
              JOIN NOW
            </button>
          </Container>
        </header>

        {/* Content Area */}
        <div className="relative pt-16">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && <AppHome key="home" />}
            {(activeTab === 'tech' || activeTab === 'advantages') && <AppAdvantages key="advantages" />}
          </AnimatePresence>
        </div>

        {/* Mobile Nav - Optimized for H5 */}
        <nav className="fixed bottom-0 left-0 w-full h-20 z-[70] bg-background/90 backdrop-blur-2xl border-t border-outline-variant/10 px-12 flex justify-around items-center shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
          {[
            { id: 'home', label: 'HOME', icon: <Home className="w-6 h-6" /> },
            { id: 'tech', label: 'TECH', icon: <Cpu className="w-6 h-6" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id === 'tech' ? 'advantages' : item.id)}
              className={`flex flex-col items-center gap-1.5 transition-all p-2 flex-1
                ${activeTab === item.id || (activeTab === 'advantages' && item.id === 'tech') ? 'text-primary-container scale-110' : 'text-on-surface-variant'}
              `}
            >
              <div className="relative">
                {item.icon}
                {(activeTab === item.id || (activeTab === 'advantages' && item.id === 'tech')) && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-container shadow-[0_0_8px_var(--color-primary-container)]"
                  />
                )}
              </div>
              <span className="text-[9px] font-bold tracking-[0.25em] font-label opacity-80">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
