/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Ticket, Globe, Zap, Music, MapPin, Menu, X, Calendar, Play, ChevronLeft, ChevronRight, GraduationCap, Award, BookOpen, Users, Copy, Check, Loader2 } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ArtistCard from './components/ArtistCard';
// import AIChat from './components/AIChat';
import { Artist } from './types';

// ==========================================
// Logo 加载逻辑 (适配 Zeabur / 生产环境)
// ==========================================
// 1. 本地路径：直接指向根目录下的 logo.png
const LOCAL_LOGO = "/logo.png";
// 2. 远程备份：如果本地找不到，将使用此 Google Drive 直连地址，确保 Logo 永不掉线
const REMOTE_LOGO = "https://lh3.googleusercontent.com/d/1ehWuP-EWRikGXLvprNXuLiunjaQmZ_Qv";



// ==========================================
// Translations / 翻译内容
// ==========================================
const TRANSLATIONS = {
  zh: {
    nav: {
      portfolio: '作品集',
      philosophy: '教学理念',
      courses: '课程体系',
      contact: '联系我',
    },
    hero: {
      est: 'Est. 2018',
      title: 'YUNZI MUSIC STUDIO',
      subtitle: '以琴键编织梦想，探索艺术之魂',
      cta: '探索更多',
    },
    portfolio: {
      number: '01',
      title: '作品集',
      items: [
        {
          id: '6',
          name: '工作室简介',
          genre: 'Studio Profile',
          day: 'Team',
          description: '云自音乐工作室由Teresa Wu与知名制作人Ouzes共同领衔。我们汇聚了来自白俄罗斯国家音乐学院的严谨学院派与国际前沿的商业音乐制作经验，致力于打造高品质的音乐教育与制作平台。',
          tooltip: '【创始人：Teresa Wu】\n硕士研究生学位\n师从于白俄罗斯国家剧院首席钢琴家亚历山大·德米特里维奇·穆列康托夫。\n曾师从于南昌大学李铭教授，浙江师范大学赖朝朝教授同时研修教育学、音乐表演，音乐教育学士学位，艺术学硕士学位。\n\n【合伙人：Ouzes】\n土耳其知名音乐制作人，毕业于Ayvansaray大学 (商业音乐, 歌词, 说唱, 混音 & 母带)。\n\n商业合作:\n• Puma (土耳其国家篮球队球衣宣传片 - 全案音乐/音效/混音)\n• Ikea (5支广告音乐/音效)\n• Nike (音效/混音)\n\n合作厂牌: Universal Music, DMC, Sony Music等\n合作艺人: Can Kazaz, Sansar Salvo, Server Uraz等。'
        },
        {
          id: '2',
          name: '荣誉奖项',
          genre: 'Awards',
          day: 'Gold',
          description: '曾获全国德艺双馨青年钢琴组金奖、江西省大学生展演器乐类二等奖、第九届青少年艺术节成年组银奖。本科期间获国家奖学金。在白俄留学期间成绩优异，深钻俄罗斯作品与钢琴演奏技法。',
          tooltip: '【个人荣誉】\n全国德艺双馨青年钢琴组金奖\n江西省大学生展演器乐类二等奖\n第九届青少年艺术节成年组银奖\n多次受邀参加江西省高雅艺术进校园巡演活动\n本科期间获国家奖学金\n\n【学术成就】\n23岁以高分成绩获白俄罗斯国立音乐学院硕士学位，深钻俄罗斯作品与钢琴演奏技法。\n\n【教学硕果】\n求学期间不断参与教学工作，拥有丰富经验。多次组织学生在浙江音乐厅、浙江音乐学院音乐厅、三毛琴行斯坦威厅、西子音乐厅等进行独奏及重奏表演。\n\n学生在历届国际青少年钢琴家比赛、青少年艺术节、Kawai亚洲钢琴大赛、星海杯、华艺杯等国内外赛事中均有斩获。'
        },
        {
          id: '3',
          name: '教学成果',
          genre: 'Teaching',
          day: 'Expert',
          description: '其学生在浙江音乐厅、浙江音乐学院音乐厅、三毛琴行斯坦威厅、西子音乐厅等进行独奏及重奏表演。在历届国际青少年钢琴家比赛、青少年艺术节、Kawai亚洲钢琴大赛、星海杯、华艺杯等国内外赛事中获得佳绩。',
          tooltip: '【教学成果】\n具备多年一线教学与课程研发经验。多次组织学生在浙江音乐厅、浙江音乐学院音乐厅、三毛琴行斯坦威厅、西子音乐厅等专业场馆进行独奏及重奏表演。\n\n【赛事荣誉】\n学生在历届国际青少年钢琴家比赛、青少年艺术节、Kawai亚洲钢琴大赛、星海杯、华艺杯等国内外赛事中均有斩获。英皇（ABRSM）、国音考级通过率保持在99%以上。'
        },
        {
          id: '4',
          name: '项目经历',
          genre: 'Projects',
          day: 'Leader',
          description: '深耕音乐创作与声音设计领域，合作外教为Spotify百万播放级音乐人，共同参与Puma、Nike、环球音乐等品牌商业项目。涵盖企业音乐定制、游戏与玩具音效设计、混音母带等。',
          tooltip: '【商业合作与项目】\n• 品牌项目：Puma (土耳其国家篮球队球衣宣传片全案)、Nike (音效/混音)、Ikea等。\n• 合作团队：与Spotify百万播放级外教合作，对接环球音乐 (Universal Music) 等国际厂牌。\n• 业务领域：企业音乐定制、游戏与玩具音效设计、混音母带 (Mix & Mastering)。\n• 社会公益：曾任良渚文化村志愿者讲师，负责《音乐科普》、《钢琴弹唱》等课程。'
        },
        {
          id: '5',
          name: '工作履历',
          genre: 'Experience',
          day: 'Career',
          description: '曾任杭州top3音乐培训机构高阶音乐教师（教案设计、双语教学）；杭州新华教育集团学校教师（音乐教学、教改科研、招生）；杭州老干部大学钢琴教师。具备多年一线教学与课程研发经验。',
          tooltip: '【杭州top3音乐培训机构 - 高阶音乐教师】\n1. 负责钢琴教案设计及教学（含集体授课、一对一授课、及线上线下授课）\n2. 同俄罗斯、波兰等各国外教教研、沟通教学经验\n3. 组织学生每个月参加音乐分享会和沙龙，每年定期参加各类大型音乐会\n\n【杭州新华教育集团】\n从事音乐教学、教改科研及招生工作。\n\n【杭州老干部大学】\n担任钢琴教师，负责成人/老年钢琴教育。'
        },
        {
          id: '7',
          name: '商业合作',
          genre: 'Production',
          day: 'Global',
          description: '混音与母带处理：节拍 | 编曲 | 广告音乐 | 歌词 | 作曲 | 音效设计。致力于按全球最高标准输出高品质音频作品。',
          tooltip: '【工作室合作】\n主营业务：\n• 混音与母带处理 (Mix & Mastering)\n• 节拍制作 (Beats) & 编曲 (Arrangement)\n• 广告音乐与音效设计 (Commercial Score & SFX)\n• 歌词创作与作曲 (Lyrics & Composition)\n\n🌍 按全球标准制作\n\n#musicproducer #beatmaker #mixandmastering #musicstudio #producerlife #homeproducer #音乐制作 #制作人 #录音棚',
          externalLink: 'https://social.tunecore.com/linkShare?linkid=QAD1LT4iHsk-VZOjGOGdQA'
        }
      ],
      jumpHint: '点击跳转查看更多项目作品'
    },
    philosophy: {
      number: '02',
      title: '教学理念',
      p1: <>在 <strong className="text-white font-heading">云自音乐工作室</strong>，我们秉持“以乐育人”的教育理念。我们相信，音乐不仅是一门技艺，更是一种感知世界、表达自我的深刻方式。</>,
      p2: <>我们的教学体系融合了<span className="text-brand-highlight italic">俄罗斯钢琴学派</span>的严谨技法与现代创新教学法。无论是初学者还是进阶大师，我们致力于发掘每一位学生的独特艺术潜力。</>,
      stat1_val: '99%',
      stat1_label: '考级通过率',
      stat2_val: '10+',
      stat2_label: '教学经验',
    },
    courses: {
      number: '03',
      title: '课程体系',
      items: [
        { title: '钢琴演奏', desc: '一对一专业指导，涵盖古典、流行及即兴伴奏。', price: '定制' },
        { title: '乐理视唱', desc: '英皇/音乐学院考级专项强化，夯实音乐理论基础。', price: '小组/独奏' },
        { title: '音乐创作坊', desc: '电影/游戏配乐深度赏析与创作，跨界艺术感悟。', price: '项目' },
        { title: '练琴方法论', desc: '科学分解难点，培养高效学习习惯，专治“练琴低效”。', price: '讲座/课' },
        { title: '编曲与练习', desc: '流行/摇滚乐队编曲指导，高效排练与实战提升。', price: '小组' }
      ],
      inquire: '咨询',
    },
    footer: {
      rights: `© ${new Date().getFullYear()} 云自音乐工作室. 保留所有权利.`,
    },
    contact: {
      title: '联系我们',
      desc: '如需咨询课程或合作，请与云自音乐工作室联系。',
      copyTip: '点击图标复制邮箱地址',
    },
    booking: {
      cta: '预约体验课',
      title: '预约音乐体验课',
      subtitle: '填写信息，开启您的艺术之旅',
      name: '您的姓名',
      phone: '联系方式 (电话/邮箱)',
      date: '预约日期',
      month: '月',
      day: '日',
      course: '课程选择',
      courseOptions: ['钢琴演奏', '乐理视唱', '音乐创作', '编曲练习'],
      submit: '提交预约',
      success: '预约已收到！我们会尽快联系您。',
    }
  },
  en: {
    nav: {
      portfolio: 'Portfolio',
      philosophy: 'Philosophy',
      courses: 'Courses',
      contact: 'Contact Me',
    },
    hero: {
      est: 'Est. 2018',
      title: 'YUNZI MUSIC STUDIO',
      subtitle: 'Weaving Dreams with Keys & Exploring the Soul of Art',
      cta: 'Discover More',
    },
    portfolio: {
      number: '01',
      title: 'PORTFOLIO',
      items: [
        {
          id: '6',
          name: 'Studio Profile',
          genre: 'Introduction',
          day: 'Team',
          description: 'Led by Teresa Wu & Producer Ouzes. Bridging the rigorous academic tradition of the Belarusian State Academy of Music with cutting-edge international commercial music production.',
          tooltip: '【Founder: Teresa Wu】\nM.F.A. graduate from Belarusian State Academy of Music, studied under Chief Pianist Alexander Demitrivich Snelikontov.\nBachelor degrees from Nanchang University & Zhejiang Normal University.\n\n【Partner: Ouzes】\nAcclaimed Turkish Music Producer, Ayvansaray University Graduate (Commercial Music, Lyrics, Rap, Mixing & Mastering).\n\nCommercial Works:\n• Puma (Türkiye National Basketball Team jersey - All music/sound/mix)\n• Ikea (5 commercials)\n• Nike (Sound design/Mix)\n\nLabels: Universal Music, DMC, Sony Music\nArtists: Can Kazaz, Sansar Salvo, etc.'
        },
        {
          id: '2',
          name: 'Honors',
          genre: 'Awards',
          day: 'Gold',
          description: 'Gold Award in National Youth Piano Competition. Silver Award in 9th Youth Arts Festival. National Scholarship recipient. Specialized in Russian repertoire and technique during studies in Belarus.',
          tooltip: '【Honors】\nGold Award in National Youth Piano Competition\n2nd Prize in Jiangxi University Student Art Exhibition\nSilver Award in 9th Youth Arts Festival (Adult Group)\nInvited performer for Jiangxi "High Art on Campus" tours\nNational Scholarship recipient\n\n【Academic】\nEarned Master\'s degree with high distinction at age 23 from Belarusian State Academy of Music.\n\n【Teaching Achievements】\nExtensive teaching experience. Organized student recitals at Zhejiang Concert Hall, Zhejiang Conservatory Concert Hall, Steinway Hall, etc.\nStudents have won awards in International Youth Pianist Competition, Kawai Asian Piano Competition, Xinghai Cup, Huayi Cup, and other domestic and international events.'
        },
        {
          id: '3',
          name: 'Teaching',
          genre: 'Results',
          day: 'Expert',
          description: 'Students perform at prestigious venues (Zhejiang Concert Hall, Steinway Hall) and win awards at international competitions including Kawai, Xinghai Cup, and Huayi Cup.',
          tooltip: '【Achievements】\nExtensive teaching experience. Organized student recitals at prime venues: Zhejiang Concert Hall, ZJCM Concert Hall, Steinway Hall, and Xizi Concert Hall.\n\n【Honors】\nStudents have garnered awards in the International Youth Pianist Competition, Youth Arts Festival, Kawai Asian Piano Competition, Xinghai Cup, and Huayi Cup. 99%+ pass rate for ABRSM/Conservatory exams.'
        },
        {
          id: '4',
          name: 'Projects',
          genre: 'Leadership',
          day: 'Public',
          description: 'Music production & sound design Specialist. Collaborating with million-stream Spotify artists on projects for Puma, Nike, and Universal Music. Expertise in custom corporate music and game SFX.',
          tooltip: '【Commercial Projects】\n• Brands: Puma (Türkiye National Team campaign), Nike (Sound/Mix), Ikea, etc.\n• Collaboration: Partnership with top Spotify artists & international labels (Universal Music).\n• Services: Mix & Mastering, Beat making, Arrangement, Jingle, Lyrics, Sound Design.\n• Public: Volunteer lecturer at Liangzhu Culture Village; Pianist for Qingyun Choir tours.'
        },
        {
          id: '5',
          name: 'Career',
          genre: 'Experience',
          day: 'Pro',
          description: 'Former Senior Music Teacher at Top 3 Music School in Hangzhou (Bilingual teaching). Music Teacher & Researcher at Hangzhou Xinhua Education Group. Piano Teacher at Hangzhou Senior University.',
          tooltip: '【Top 3 Music School in Hangzhou - Senior Music Teacher】\n1. Responsible for piano lesson planning and teaching (group, 1-on-1, online & offline).\n2. Conducted teaching research and exchange with foreign teachers from Russia, Poland, etc.\n3. Organized monthly student music sharing sessions/salons and annual large-scale concerts.\n\n【Hangzhou Xinhua Education Group】\nMusic teaching, educational reform research, and recruitment.\n\n【Hangzhou Senior University】\nPiano instructor for adult/senior education.'
        },
        {
          id: '7',
          name: 'Commercial',
          genre: 'Production',
          day: 'Global',
          description: 'Mixing & Mastering: Beats | Arrangement | Ad Music | Lyrics | Composition | Sound Design. High-quality production by global standards.',
          tooltip: '【Studio Production Services】\nMain Services:\n• Mixing & Mastering\n• Beat Making & Arrangement\n• Commercial Music & Sound Design\n• Lyrics & Composition\n\n🌍 Produced by global standards\n\n#musicproducer #beatmaker #mixandmastering #musicstudio #producerlife #homeproducer #musicproduction #producer #studio',
          externalLink: 'https://social.tunecore.com/linkShare?linkid=QAD1LT4iHsk-VZOjGOGdQA'
        }
      ],
      jumpHint: 'Click to view more projects'
    },
    philosophy: {
      number: '02',
      title: 'PHILOSOPHY',
      p1: <>At <strong className="text-white font-heading">Yunzi Music Studio</strong>, we uphold the philosophy of "Education through Music". We believe music is not merely a skill, but a profound way to perceive the world and express the self.</>,
      p2: <>Our methodology blends the rigorous technique of the <span className="text-brand-highlight italic">Russian Piano School</span> with modern innovative pedagogy. Whether serving beginners or advanced masters, we are dedicated to unlocking each student's unique artistic potential.</>,
      stat1_val: '99%',
      stat1_label: 'Exam Pass Rate',
      stat2_val: '10+',
      stat2_label: 'Years Experience',
    },
    courses: {
      number: '03',
      title: 'COURSES',
      items: [
        { title: 'Solo Piano', desc: 'Private guidance covering classical, pop, and improvisation.', price: 'Custom' },
        { title: 'Music Theory', desc: 'Intensive training for ABRSM/Conservatory examinations.', price: 'Group/Solo' },
        { title: 'Composition', desc: 'Film & Game music appreciation and creative workshops.', price: 'Project' },
        { title: 'Methodology', desc: 'Scientific practice habits to solve "inefficient practice" issues.', price: 'Class' },
        { title: 'Arrangement', desc: 'Pop/Rock band arrangement and efficient rehearsal guidance.', price: 'Group' }
      ],
      inquire: 'Inquire',
    },
    footer: {
      rights: `© ${new Date().getFullYear()} Yunzi Music Studio. All Rights Reserved.`,
    },
    contact: {
      title: 'Contact Us',
      desc: 'Get in touch with Yunzi Music Studio for inquiries about courses and collaborations.',
      copyTip: 'Click the copy icon to copy the email address',
    },
    booking: {
      cta: 'Book Trial Lesson',
      title: 'Book a Trial Lesson',
      subtitle: 'Fill in your info to start your musical journey',
      name: 'Your Name',
      phone: 'Contact (Phone/Email)',
      date: 'Preferred Date',
      month: 'Month',
      day: 'Day',
      course: 'Course',
      courseOptions: ['Solo Piano', 'Music Theory', 'Composition', 'Arrangement'],
      submit: 'Book Now',
      success: 'Booking received! We will contact you soon.',
    }
  },
  ru: {
    nav: {
      portfolio: 'Портфолио',
      philosophy: 'Философия',
      courses: 'Курсы',
      contact: 'Контакты',
    },
    hero: {
      est: 'Осн. 2018',
      title: 'YUNZI MUSIC STUDIO',
      subtitle: 'Воплощая мечты в музыке, раскрывая душу искусства',
      cta: 'Узнать больше',
    },
    portfolio: {
      number: '01',
      title: 'ПОРТФОЛИО',
      items: [
        {
          id: '6',
          name: 'О Студии',
          genre: 'Профиль',
          day: 'Команда',
          description: 'Студия под руководством Teresa Wu и продюсера Ouzes. Сочетание строгой академической традиции Белорусской государственной академии музыки и передового опыта коммерческого музыкального продюсирования.',
          tooltip: '【Основатель: Teresa Wu】\nМагистр искусств (БГАМ), класс А.Д. Снеликонтова.\nБакалавр Наньчанского и Чжэцзянского педагогического университетов.\n\n【Партнер: Ouzes】\nИзвестный турецкий музыкальный продюсер, выпускник Ayvansaray University.\nКоммерческие проекты:\n• Puma (Турция: Баскетбол - Музыка/Звук)\n• Ikea (5 реклам)\n• Nike (Звук/Микс)\nЛейблы: Sony Music, Universal и др.'
        },
        {
          id: '2',
          name: 'Награды',
          genre: 'Золото',
          day: 'Приз',
          description: 'Золотая награда на Национальном молодежном конкурсе фортепиано. Серебро на 9-м Молодежном фестивале искусств. Национальная стипендия. Специализация на русской фортепианной школе.',
          tooltip: '【Награды】\nЗолото на Национальном молодежном конкурсе\n2-е место на Выставке искусств студентов Цзянси\nСеребро на 9-м Молодежном фестивале искусств\nУчастник туров "Высокое искусство в кампусе" (Цзянси)\nНациональная стипендия\n\n【Академические успехи】\nПолучила степень магистра с отличием в 23 года в БГАМ.\n\n【Преподавание】\nБогатый опыт. Организация концертов учеников в Концертном зале Чжэцзян, Зале консерватории Чжэцзян, Steinway Hall и др.\nУченики — лауреаты конкурсов: Kawai Asian Piano Competition, Кубок Синхай, Кубок Хуайи и др.'
        },
        {
          id: '3',
          name: 'Обучение',
          genre: 'Успехи',
          day: 'Опыт',
          description: 'Ученики выступают в залах (Zhejiang Concert Hall, Steinway Hall) и завоевывают награды на конкурсах Kawai, Кубок Синхай и Кубок Хуайи.',
          tooltip: '【Достижения】\nБогатый преподавательский опыт. Организация выступлений учеников в Концертном зале Чжэцзян, Steinway Hall и других профессиональных залах.\n\n【Награды】\nУченики — призеры Международного конкурса юных пианистов, Kawai Asian Piano Competition, Кубка Синхай и Кубка Хуайи. 99% успешность сдачи ABRSM.'
        },
        {
          id: '4',
          name: 'Проекты',
          genre: 'Лидер',
          day: 'Сцена',
          description: 'Лектор-волонтер в Liangzhu Culture Village. Организатор общественных музыкальных мероприятий. Пианист и худрук хора Qingyun, гастроли и репетиции в Цзянси.'
        },
        {
          id: '5',
          name: 'Карьера',
          genre: 'Опыт',
          day: 'Профи',
          description: 'Бывший старший преподаватель (двуязычное обучение) в Top 3 Music School in Hangzhou. Педагог и исследователь в Hangzhou Xinhua Education Group. Педагог в Университете для пожилых людей Ханчжоу.',
          tooltip: '【Top 3 Music School in Hangzhou - Старший преподаватель】\n1. Разработка планов и преподавание (групповые, индивидуальные, онлайн/офлайн уроки).\n2. Обмен опытом с преподавателями из России, Польши и других стран.\n3. Организация ежемесячных музыкальных салонов и ежегодных крупных концертов.\n\n【Hangzhou Xinhua Education Group】\nМузыкальное обучение, исследования и набор студентов.\n\n【Hangzhou Senior University】\nПреподаватель фортепиано для взрослых.'
        },
        {
          id: '7',
          name: 'Сотрудничество',
          genre: 'Продакшн',
          day: 'Global',
          description: 'Сведение и мастеринг: Биты | Аранжировка | Рекламная музыка | Тексты | Композиция | Звуковой дизайн. Мировые стандарты качества.',
          tooltip: '【Studio Production Services】\nОсновные услуги:\n• Сведение и мастеринг\n• Создание битов и аранжировка\n• Рекламная музыка и саунд-дизайн\n• Написание текстов и композиция\n\n🌍 Продакшн по мировым стандартам\n\n#musicproducer #beatmaker #mixandmastering #musicstudio #producerlife #homeproducer #musicproduction #producer #studio',
          externalLink: 'https://social.tunecore.com/linkShare?linkid=QAD1LT4iHsk-VZOjGOGdQA'
        }
      ],
      jumpHint: 'Нажмите, чтобы увидеть проекты'
    },
    philosophy: {
      number: '02',
      title: 'ФИЛОСОФИЯ',
      p1: <>В <strong className="text-white font-heading">Yunzi Music Studio</strong> мы придерживаемся философии «Образование через музыку». Мы верим, что музыка — это не просто навык, а глубокий способ познания мира и самовыражения.</>,
      p2: <>Наш метод сочетает в себе строгую технику <span className="text-brand-highlight italic">Русской фортепианной школы</span> с современной педагогикой. Мы стремимся раскрыть уникальный творческий потенциал каждого ученика.</>,
      stat1_val: '99%',
      stat1_label: 'Успешность сдачи',
      stat2_val: '10+',
      stat2_label: 'Лет опыта',
    },
    courses: {
      number: '03',
      title: 'КУРСЫ',
      items: [
        { title: 'Фортепиано', desc: 'Индивидуальные занятия для вашего творческого пути.', price: 'Индив.' },
        { title: 'Сольфеджио', desc: 'Интенсивная подготовка к экзаменам ABRSM / Консерватории.', price: 'Группа' },
        { title: 'Арт-дирекция', desc: 'Профессиональный аккомпанемент и репетиции для хоров.', price: 'Проект' }
      ],
      inquire: 'Спросить',
    },
    footer: {
      rights: `© ${new Date().getFullYear()} Yunzi Music Studio. Все права защищены.`,
    },
    contact: {
      title: 'Свяжитесь с нами',
      desc: 'Свяжитесь со студией Yunzi Music для вопросов о курсах и сотрудничестве.',
      copyTip: 'Нажмите, чтобы скопировать email',
    },
    booking: {
      cta: 'Записаться на урок',
      title: 'Пробный урок',
      subtitle: 'Оставьте заявку, чтобы начать обучение',
      name: 'Ваше имя',
      phone: 'Контакт (Телефон/Email)',
      date: 'Дата занятия',
      month: 'Месяц',
      day: 'День',
      course: 'Курс',
      courseOptions: ['Фортепиано', 'Сольфеджио', 'Арт-дирекция'],
      submit: 'Записаться',
      success: 'Заявка принята! Мы скоро с вами свяжемся.',
    }
  }
};

const IMAGES = [
  ['/ceo_teresa.jpg', '/studio_ouzes.jpg'], // Multiple images for Studio Profile
  'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?q=80&w=1000&auto=format&fit=crop', // Awards
  'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=1000&auto=format&fit=crop', // Teaching
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop', // Projects
  '/career_bg.jpg', // Career
  '/commercial_bg.jpg', // Commercial Production
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [wechatModalOpen, setWechatModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bookingResponse, setBookingResponse] = useState({ name: '', phone: '', date: '', course: '' });
  const [isBookingSubmitted, setIsBookingSubmitted] = useState(false);
  const [isBookingLoading, setIsBookingLoading] = useState(false);

  // Language State
  const [lang, setLang] = useState<'zh' | 'en' | 'ru'>('zh');
  const t = TRANSLATIONS[lang];

  // ==========================================
  // 钢琴音效逻辑 (Web Audio API)
  // ==========================================
  useEffect(() => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const audioCtx = new AudioContextClass();

    // C4 调式音阶 (C, D, E, F, G, A, B, C5)
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
    let noteIndex = 0;

    const playPianoNote = () => {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // 混合波形以模拟钢琴的泛音
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[noteIndex], audioCtx.currentTime);

      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);

      // 循环播放音阶
      noteIndex = (noteIndex + 1) % notes.length;
    };

    const handleGlobalClick = (e: MouseEvent) => {
      // 排除一些特定的交互元素以免干扰主要功能感官（可选）
      // 这里保持全局触发，正如用户要求
      playPianoNote();
    };

    window.addEventListener('mousedown', handleGlobalClick);
    return () => {
      window.removeEventListener('mousedown', handleGlobalClick);
      audioCtx.close();
    };
  }, []);

  // Derive Portfolio Items based on current language
  const currentPortfolioItems: Artist[] = t.portfolio.items.map((item, index) => {
    const img = IMAGES[index];
    return {
      ...item,
      image: Array.isArray(img) ? img[0] : img,
      images: Array.isArray(img) ? img : [img as string]
    };
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('lotk@foxmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendBooking = async () => {
    if (!bookingResponse.name || !bookingResponse.phone) return;

    setIsBookingLoading(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // 如果未配置 ID，则仅模拟成功并提示用户
    if (serviceId === 'your_service_id') {
      console.warn("EmailJS not configured. Simulated success.");
      setTimeout(() => {
        setIsBookingLoading(false);
        setIsBookingSubmitted(true);
      }, 1500);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: bookingResponse.name,
          contact_info: bookingResponse.phone,
          booking_date: bookingResponse.date,
          selected_course: bookingResponse.course,
          to_email: 'lotk@foxmail.com',
        },
        publicKey
      );
      setIsBookingSubmitted(true);
    } catch (error) {
      console.error("Failed to send booking:", error);
      alert("预约提交失败，请再次检查您的 EmailJS 配置或直接联系微信。");
    } finally {
      setIsBookingLoading(false);
    }
  };

  const toggleLanguage = () => {
    if (lang === 'zh') setLang('en');
    else if (lang === 'en') setLang('ru');
    else setLang('zh');
  };

  const getLangLabel = () => {
    if (lang === 'zh') return 'EN'; // Next is EN
    if (lang === 'en') return 'РУС'; // Next is RU
    return '中文'; // Next is ZH
  };

  // Logo 状态管理
  const [logoSrc, setLogoSrc] = useState(LOCAL_LOGO);
  const [isUsingRemote, setIsUsingRemote] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const [purchasingIndex, setPurchasingIndex] = useState<number | null>(null);
  const [purchasedIndex, setPurchasedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedArtist) return;
      if (e.key === 'ArrowLeft') navigateArtist('prev');
      if (e.key === 'ArrowRight') navigateArtist('next');
      if (e.key === 'Escape') setSelectedArtist(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArtist]);

  const handleLogoError = () => {
    // 只有在尝试本地路径失败时才切换到远程
    if (!isUsingRemote) {
      console.log("Local logo.png not found at root, switching to remote backup.");
      setLogoSrc(REMOTE_LOGO);
      setIsUsingRemote(true);
    } else {
      // 如果远程也失败了，最终回退到文字显示
      console.log("All logo sources failed.");
      setLogoError(true);
    }
  };

  const handlePurchase = (index: number) => {
    setPurchasingIndex(index);
    setTimeout(() => {
      setPurchasingIndex(null);
      setPurchasedIndex(index);
    }, 2000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateArtist = (direction: 'next' | 'prev') => {
    if (!selectedArtist) return;
    const currentIndex = currentPortfolioItems.findIndex(a => a.id === selectedArtist.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % currentPortfolioItems.length;
    } else {
      nextIndex = (currentIndex - 1 + currentPortfolioItems.length) % currentPortfolioItems.length;
    }
    setSelectedArtist(currentPortfolioItems[nextIndex]);
  };

  return (
    <div className={`relative min-h-screen text-white selection:bg-sky-400 selection:text-black cursor-auto md:cursor-none overflow-x-hidden bg-[#111226] ${lang === 'zh' ? 'font-zh' : ''}`}>
      <CustomCursor />
      <FluidBackground />
      {/* <AIChat /> */}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-6 bg-black/50 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="font-heading text-xl md:text-2xl font-bold tracking-widest text-white cursor-default drop-shadow-md">YUNZI MUSIC STUDIO</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12 text-[11px] font-bold tracking-[0.25em] uppercase text-white/80">
          {[
            { id: 'portfolio', label: t.nav.portfolio },
            { id: 'philosophy', label: t.nav.philosophy },
            { id: 'courses', label: t.nav.courses }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`hover:text-brand-highlight transition-all duration-300 relative group py-2 ${lang === 'zh' ? 'text-sm tracking-[0.1em]' : ''}`}
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-highlight transition-all duration-300 group-hover:w-full" />
            </button>
          ))}

          <button
            onClick={toggleLanguage}
            className="hover:text-brand-highlight transition-colors w-12 text-center"
          >
            {getLangLabel()}
          </button>

          <button
            onClick={() => setBookingModalOpen(true)}
            className="border border-brand-highlight/30 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-brand-highlight/10 text-brand-highlight hover:bg-brand-highlight hover:text-black transition-all duration-300 rounded-sm"
          >
            {t.booking.cta}
          </button>

          <button
            onClick={() => setWechatModalOpen(true)}
            className="border border-white/30 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 hover:border-white rounded-sm"
          >
            {t.nav.contact}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleLanguage}
            className="text-xs font-bold uppercase tracking-widest hover:text-brand-highlight transition-colors"
          >
            {getLangLabel()}
          </button>
          <button
            className="text-white relative w-10 h-10 flex items-center justify-center z-[110]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0f]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {[
              { id: 'portfolio', label: t.nav.portfolio },
              { id: 'philosophy', label: t.nav.philosophy },
              { id: 'courses', label: t.nav.courses }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-3xl font-heading font-bold tracking-widest uppercase text-white hover:text-brand-highlight transition-colors"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => { setBookingModalOpen(true); setMobileMenuOpen(false); }}
              className="text-2xl font-heading font-bold tracking-widest uppercase text-brand-highlight border border-brand-highlight/30 px-8 py-3 bg-brand-highlight/10 mt-4"
            >
              {t.booking.cta}
            </button>

            <button
              onClick={() => { setWechatModalOpen(true); setMobileMenuOpen(false); }}
              className="text-lg font-bold tracking-[0.2em] uppercase text-white/60 hover:text-white"
            >
              {t.nav.contact}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center z-10 pt-20">
        <motion.div
          style={{ y, opacity }}
          className="flex flex-col items-center gap-8"
        >
          {/* Logo Section */}
          <motion.div
            className="w-[20rem] h-[20rem] md:w-[35rem] md:h-[35rem] flex items-center justify-center mb-8 relative"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="absolute inset-0 bg-brand-highlight/5 rounded-full blur-[100px] animate-pulse" />
            {!logoError ? (
              <img
                src={logoSrc}
                alt="Yunzi Music Studio Logo"
                className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(79,183,179,0.3)] filter brightness-110 contrast-110"
                onError={handleLogoError}
              />
            ) : (
              <Music className="w-40 h-40 text-white/80" />
            )}
          </motion.div>

          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-heading font-normal tracking-wider text-white">
              <span className="block text-sm md:text-lg tracking-[0.5em] text-brand-highlight mb-4 uppercase font-body font-bold opacity-80">{t.hero.est}</span>
              {t.hero.title}
            </h1>
            <p className={`text-sm md:text-lg uppercase text-white/60 max-w-xl mx-auto font-light leading-loose ${lang === 'zh' ? 'text-base md:text-xl tracking-[0.1em]' : 'tracking-[0.2em]'}`}>
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mt-8">
            <button
              onClick={() => setBookingModalOpen(true)}
              className="group relative px-10 py-4 border border-brand-highlight/50 bg-brand-highlight/10 backdrop-blur-sm overflow-hidden"
            >
              <span className={`relative z-10 font-bold uppercase group-hover:text-black transition-colors duration-500 text-brand-highlight ${lang === 'zh' ? 'text-sm tracking-[0.15em]' : 'text-[10px] tracking-[0.3em]'}`}>{t.booking.cta}</span>
              <div className="absolute inset-0 bg-brand-highlight scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
            </button>

            <button
              onClick={() => scrollToSection('portfolio')}
              className="group relative px-10 py-4 border border-white/20 hover:border-brand-highlight/50 transition-all duration-500 overflow-hidden bg-white/5 backdrop-blur-sm"
            >
              <span className={`relative z-10 font-bold uppercase group-hover:text-black transition-colors duration-500 ${lang === 'zh' ? 'text-sm tracking-[0.15em]' : 'text-[10px] tracking-[0.3em]'}`}>{t.hero.cta}</span>
              <div className="absolute inset-0 bg-brand-highlight scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="relative z-10 py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex items-end gap-6 mb-24 border-b border-white/10 pb-8">
          <span className="hidden md:block text-8xl font-heading font-bold text-white/5 leading-[0.7]">{t.portfolio.number}</span>
          <h2 className="text-4xl md:text-6xl font-heading font-normal tracking-wide mb-2">{t.portfolio.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {currentPortfolioItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.externalLink) {
                  window.open(item.externalLink, '_blank');
                } else {
                  setSelectedArtist(item);
                }
              }}
            >
              <ArtistCard
                artist={item}
                jumpHint={item.externalLink ? t.portfolio.jumpHint : undefined}
                onClick={() => {
                  if (item.externalLink) {
                    window.open(item.externalLink, '_blank');
                  } else {
                    setSelectedArtist(item);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="relative z-10 py-32 px-6 md:px-12 bg-gradient-to-b from-[#0a0a0f] to-[#12121a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-end gap-6 mb-24 justify-end border-b border-white/10 pb-8"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-normal tracking-wide text-right">{t.philosophy.title}</h2>
            <span className="hidden md:block text-8xl font-heading font-bold text-white/5 leading-[0.7]">{t.philosophy.number}</span>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`space-y-10 leading-loose text-gray-400 font-light ${lang === 'zh' ? 'text-xl' : 'text-lg'}`}
            >
              <p>{t.philosophy.p1}</p>
              <p>{t.philosophy.p2}</p>
              <div className="grid grid-cols-2 gap-12 pt-8">
                <div className="border-l border-brand-highlight/50 pl-8">
                  <div className="text-5xl font-heading text-white mb-2">{t.philosophy.stat1_val}</div>
                  <div className={`text-[10px] uppercase text-gray-500 ${lang === 'zh' ? 'text-xs tracking-[0.1em]' : 'tracking-[0.3em]'}`}>{t.philosophy.stat1_label}</div>
                </div>
                <div className="border-l border-brand-highlight/50 pl-8">
                  <div className="text-5xl font-heading text-white mb-2">{t.philosophy.stat2_val}</div>
                  <div className={`text-[10px] uppercase text-gray-500 ${lang === 'zh' ? 'text-xs tracking-[0.1em]' : 'tracking-[0.3em]'}`}>{t.philosophy.stat2_label}</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] p-2 glass-panel rotate-2 group hover:rotate-0 transition-transform duration-700"
            >
              <img
                src="/philosophy_bg.jpg"
                alt="Teaching Philosophy"
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-highlight/10 backdrop-blur-md z-[-1] rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-end gap-6 mb-24 border-b border-white/10 pb-8">
          <span className="hidden md:block text-8xl font-heading font-bold text-white/5 leading-[0.7]">{t.courses.number}</span>
          <h2 className="text-4xl md:text-6xl font-heading font-normal tracking-wide mb-2">{t.courses.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Music />, iconComp: Music },
            { icon: <BookOpen />, iconComp: BookOpen },
            { icon: <Users />, iconComp: Users }
          ].map((meta, idx) => {
            const course = t.courses.items[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-panel p-10 hover:bg-white/10 transition-colors duration-500 group"
              >
                <div className="w-14 h-14 bg-brand-highlight/10 rounded-full flex items-center justify-center text-brand-highlight mb-8 group-hover:scale-110 transition-transform">
                  {React.cloneElement(meta.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-6 text-white group-hover:text-brand-highlight transition-colors">{course.title}</h3>
                <p className={`text-gray-400 mb-10 text-sm leading-relaxed min-h-[4rem] ${lang === 'zh' ? 'text-base' : ''}`}>{course.desc}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">{course.price}</span>
                  <button
                    onClick={() => setWechatModalOpen(true)}
                    className="text-xs font-bold border-b border-brand-highlight/50 pb-1 hover:text-brand-highlight hover:border-brand-highlight transition-all uppercase tracking-widest"
                  >
                    {t.courses.inquire}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/10 bg-black/20 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="font-heading text-2xl font-bold tracking-tighter">YUNZI MUSIC STUDIO</div>
          <div className="flex gap-6 text-sm text-gray-400">
            <button
              onClick={() => setWechatModalOpen(true)}
              className="hover:text-white transition-colors"
            >
              WeChat
            </button>
            <button
              onClick={() => setContactModalOpen(true)}
              className="hover:text-white transition-colors"
            >
              Email
            </button>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
          <p className="text-xs text-gray-600 uppercase tracking-widest">
            {t.footer.rights}
          </p>
        </div>
      </footer>

      {/* Artist/Portfolio Modal */}
      <AnimatePresence>
        {selectedArtist && (
          <ArtistCard
            artist={selectedArtist}
            onClose={() => setSelectedArtist(null)}
          />
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {contactModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setContactModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#1a1b3b] border border-white/10 p-8 md:p-12 overflow-y-auto max-h-[90vh] custom-scrollbar shadow-2xl shadow-sky-500/10"
            >
              <button
                onClick={() => setContactModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-16 h-16 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400 mb-2">
                  <Music size={32} />
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white">{t.contact.title}</h3>
                <p className="text-gray-400">
                  {t.contact.desc}
                </p>

                <div className="w-full bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-4 mt-4 group hover:border-sky-500/50 transition-colors">
                  <span className="text-lg font-mono text-sky-300">lotk@foxmail.com</span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
                    title="Copy Email"
                  >
                    {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} className="text-gray-400 group-hover:text-white" />}
                  </button>
                </div>

                <div className="text-xs text-gray-500 mt-2">
                  {t.contact.copyTip}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WeChat Modal */}
      <AnimatePresence>
        {wechatModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setWechatModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-[#1a1b3b] border border-white/10 p-8 md:p-12 overflow-y-auto max-h-[90vh] custom-scrollbar shadow-2xl flex flex-col items-center gap-6"
            >
              <button
                onClick={() => setWechatModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mb-2">
                <Users size={32} />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white">WeChat QR Code</h3>

              <div className="w-full aspect-square bg-white p-4 rounded-lg overflow-hidden shadow-inner flex items-center justify-center">
                <img
                  src="/wechat_qr.jpg"
                  alt="WeChat QR Code"
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-gray-400 text-sm">
                扫一扫二维码，与我联系
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trial Lesson Booking Modal */}
      <AnimatePresence>
        {bookingModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center px-4 bg-black/90 backdrop-blur-md"
            onClick={() => { setBookingModalOpen(false); setIsBookingSubmitted(false); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl bg-[#1a1b3b] border border-white/10 p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] custom-scrollbar rounded-sm"
            >
              <button
                onClick={() => { setBookingModalOpen(false); setIsBookingSubmitted(false); }}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-highlight/0 via-brand-highlight to-brand-highlight/0" />

              {!isBookingSubmitted ? (
                <div className="space-y-8">
                  <div className="text-center md:text-left">
                    <h3 className="text-3xl font-heading font-bold text-white mb-2">{t.booking.title}</h3>
                    <p className="text-gray-400 text-sm">{t.booking.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{t.booking.name}</label>
                      <input
                        type="text"
                        placeholder="Name"
                        className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-brand-highlight/50 transition-colors"
                        onChange={(e) => setBookingResponse({ ...bookingResponse, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{t.booking.phone}</label>
                      <input
                        type="text"
                        placeholder="Phone / Email"
                        className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-brand-highlight/50 transition-colors"
                        onChange={(e) => setBookingResponse({ ...bookingResponse, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{t.booking.date}</label>
                      <div className="flex gap-4">
                        <div className="flex-1 relative">
                          <select
                            className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-brand-highlight/50 transition-colors appearance-none"
                            onChange={(e) => {
                              const month = e.target.value;
                              const currentDay = bookingResponse.date.split('-')[1] || '';
                              setBookingResponse({ ...bookingResponse, date: `${month}-${currentDay}` });
                            }}
                          >
                            <option value="">{t.booking.month}</option>
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                              <option key={m} value={m} className="bg-[#1a1b3b]">{m}{lang === 'zh' ? '月' : ''}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex-1 relative">
                          <select
                            className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-brand-highlight/50 transition-colors appearance-none"
                            onChange={(e) => {
                              const day = e.target.value;
                              const currentMonth = bookingResponse.date.split('-')[0] || '';
                              setBookingResponse({ ...bookingResponse, date: `${currentMonth}-${day}` });
                            }}
                          >
                            <option value="">{t.booking.day}</option>
                            {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                              <option key={d} value={d} className="bg-[#1a1b3b]">{d}{lang === 'zh' ? '日' : ''}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{t.booking.course}</label>
                      <select
                        className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-brand-highlight/50 transition-colors appearance-none"
                        onChange={(e) => setBookingResponse({ ...bookingResponse, course: e.target.value })}
                      >
                        <option value="">Select Course</option>
                        {t.booking.courseOptions.map((opt: string) => (
                          <option key={opt} value={opt} className="bg-[#1a1b3b]">{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleSendBooking}
                    disabled={isBookingLoading || !bookingResponse.name || !bookingResponse.phone}
                    className="w-full py-5 bg-brand-highlight text-black font-bold uppercase tracking-[0.2em] hover:bg-[#a8fbd3] transition-colors shadow-[0_0_30px_rgba(79,183,179,0.3)] mt-4 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isBookingLoading ? <Loader2 size={20} className="animate-spin" /> : null}
                    {t.booking.submit}
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-brand-highlight/20 rounded-full flex items-center justify-center text-brand-highlight mx-auto mb-4">
                    <Check size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-wide">{t.booking.success}</h3>
                  <button
                    onClick={() => { setBookingModalOpen(false); setIsBookingSubmitted(false); }}
                    className="text-white/40 hover:text-white text-xs uppercase tracking-widest underline decoration-white/20 underline-offset-8"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;