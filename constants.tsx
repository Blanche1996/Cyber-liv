
import { BuddhaType, BuddhaConfig } from './types';

export const BUDDHA_LIST: BuddhaConfig[] = [
  {
    id: BuddhaType.LOVE,
    name: '爱情佛',
    desc: '桃花旺盛 / 结良缘',
    color: '#FF00FF',
    glowClass: 'neon-glow-pink',
    image: 'https://picsum.photos/seed/love_buddha/400/400'
  },
  {
    id: BuddhaType.STUDY,
    name: '学业佛',
    desc: '逢考必过 / 考神附体',
    color: '#FFD700',
    glowClass: 'neon-glow-gold',
    image: 'https://picsum.photos/seed/study_buddha/400/400'
  },
  {
    id: BuddhaType.CAREER,
    name: '事业佛',
    desc: '代码无BUG / 职场高升',
    color: '#00FFFF',
    glowClass: 'neon-glow-blue',
    image: 'https://picsum.photos/seed/career_buddha/400/400'
  },
  {
    id: BuddhaType.HEALTH,
    name: '健康佛',
    desc: '发量浓密 / 精神焕发',
    color: '#00FF00',
    glowClass: 'neon-glow-green',
    image: 'https://picsum.photos/seed/health_buddha/400/400'
  }
];

// Reordered GANZHI to start with 甲辰 as index 0 (matching 1900-01-31)
export const GANZHI = [
  "甲辰", "乙巳", "丙午", "丁未", "戊申", "己酉", "庚戌", "辛亥", "壬子", "癸丑",
  "甲寅", "乙卯", "丙辰", "丁巳", "戊午", "己未", "庚申", "辛酉", "壬戌", "癸亥",
  "甲子", "乙丑", "丙寅", "丁卯", "戊辰", "己巳", "庚午", "辛未", "壬申", "癸酉",
  "甲戌", "乙亥", "丙子", "丁丑", "戊寅", "己卯", "庚辰", "辛巳", "壬午", "癸未",
  "甲申", "乙酉", "丙戌", "丁亥", "戊子", "己丑", "庚寅", "辛卯", "壬辰", "癸巳",
  "甲午", "乙未", "丙申", "丁酉", "戊戌", "己亥", "庚子", "辛丑", "壬寅", "癸卯"
];

export const DAY_MASTER_DESTINY: Record<string, { type: string, trait: string, cyber_oracle: string }> = {
  "甲": { 
      type: "参天巨木·服务器级", 
      trait: "仁爱/正直/刚健", 
      cyber_oracle: "你是赛博世界的根服务器。\n承载万物，抗压能力极强。\n适合做架构，不适合做微调。\n\n宜：部署核心代码\n忌：频繁热更新" 
  },
  "乙": { 
      type: "蔓藤花草·神经网络级", 
      trait: "灵动/适应/柔韧", 
      cyber_oracle: "你是灵活的神经网络算法。\n虽无巨木之强，但能绕过防火墙。\n适应力满分，善于解决Bug。\n\n宜：迭代优化\n忌：硬碰硬" 
  },
  "丙": { 
      type: "太阳之火·核聚变级", 
      trait: "热情/急躁/光芒", 
      cyber_oracle: "你是高功率的光量子处理器。\n自带散热风扇，走到哪亮到哪。\n但也容易CPU过热，注意情绪。\n\n宜：开源分享\n忌：低电量模式" 
  },
  "丁": { 
      type: "灯烛之火·激光级", 
      trait: "细腻/专注/敏感", 
      cyber_oracle: "你是精密的激光刻蚀机。\n不像丙火那般耀眼，但能洞察微观。\n代码洁癖，逻辑缜密。\n\n宜：Code Review\n忌：内存泄漏" 
  },
  "戊": { 
      type: "高山厚土·区块链级", 
      trait: "稳重/守信/固执", 
      cyber_oracle: "你是不可篡改的区块链账本。\n信用值Max，一旦承诺绝不回滚。\n由于太稳重，有时加载速度慢。\n\n宜：数据存储\n忌：快速迁移" 
  },
  "己": { 
      type: "田园湿土·云存储级", 
      trait: "包容/细心/多疑", 
      cyber_oracle: "你是海纳百川的云端存储。\n能孕育万物，能兼容各种屎山代码。\n内心戏多，容易产生缓存碎片。\n\n宜：资源整合\n忌：磁盘碎片过多" 
  },
  "庚": { 
      type: "刀剑坚金·杀毒软件级", 
      trait: "刚毅/革新/好胜", 
      cyber_oracle: "你是底层的杀毒驱动内核。\n为了正义，宁可误杀不可放过。\n锋芒太露，容易误伤友军进程。\n\n宜：重构系统\n忌：兼容老版本" 
  },
  "辛": { 
      type: "珠玉首饰·芯片级", 
      trait: "精致/虚荣/犀利", 
      cyber_oracle: "你是4nm制程的高端芯片。\n外表光鲜，算力惊人，但怕摔怕热。\n追求极致的优雅与性能。\n\n宜：UI/UX设计\n忌：粗糙封装" 
  },
  "壬": { 
      type: "江河湖海·大数据流级", 
      trait: "智慧/奔放/多变", 
      cyber_oracle: "你是奔涌不息的大数据流。\n甚至能淹没服务器，智慧深不可测。\n太自由了，容易导致内存溢出。\n\n宜：算法模型\n忌：固定带宽" 
  },
  "癸": { 
      type: "雨露之水·加密算法级", 
      trait: "内敛/温柔/阴沉", 
      cyber_oracle: "你是渗透力极强的加密算法。\n润物细无声，能在后台静默运行。\n心思缜密，让人捉摸不透。\n\n宜：后端逻辑\n忌：公开密钥" 
  }
};
