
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

export const GANZHI = [
  "甲辰", "乙巳", "丙午", "丁未", "戊申", "己酉", "庚戌", "辛亥", "壬子", "癸丑",
  "甲寅", "乙卯", "丙辰", "丁巳", "戊午", "己未", "庚申", "辛酉", "壬戌", "癸亥",
  "甲子", "乙丑", "丙寅", "丁卯", "戊辰", "己巳", "庚午", "辛未", "壬申", "癸酉",
  "甲戌", "乙亥", "丙子", "丁丑", "戊寅", "己卯", "庚辰", "辛巳", "壬午", "癸未",
  "甲申", "乙酉", "丙戌", "丁亥", "戊子", "己丑", "庚寅", "辛卯", "壬辰", "癸巳",
  "甲午", "乙未", "丙申", "丁酉", "戊戌", "己亥", "庚子", "辛丑", "壬寅", "癸卯"
];

export const DAY_MASTER_DESTINY: Record<string, { type: string, oracle: string, advice: string }> = {
    "甲": { 
        type: "参天巨木·仁", 
        oracle: "命由我作\n福自己求",
        advice: "宜：立命修身" 
    },
    "乙": { 
        type: "蔓藤花草·柔", 
        oracle: "满招损\n谦受益",
        advice: "宜：虚心屈己" 
    },
    "丙": { 
        type: "太阳之火·礼", 
        oracle: "积善之家\n必有余庆", 
        advice: "宜：成人之美" 
    },
    "丁": { 
        type: "灯烛之火·明", 
        oracle: "一切福田\n不离方寸", 
        advice: "宜：时时省察" 
    },
    "戊": { 
        type: "高山厚土·信", 
        oracle: "厚德载物\n雅量容人", 
        advice: "宜：敦伦尽分" 
    },
    "己": { 
        type: "田园湿土·容", 
        oracle: "有容乃大\n无欲则刚", 
        advice: "宜：宽容待人" 
    },
    "庚": { 
        type: "刀剑坚金·义", 
        oracle: "从前种种\n譬如昨日死", 
        advice: "宜：勇于改过" 
    },
    "辛": { 
        type: "珠玉首饰·洁", 
        oracle: "过由心造\n亦由心转", 
        advice: "宜：主敬存诚" 
  },
  "壬": { 
      type: "江河湖海·智", 
      oracle: "行善不倦\n天必佑之", 
      advice: "宜：顺其自然" 
  },
  "癸": { 
      type: "雨露之水·润", 
      oracle: "为善不兴\n人所不知", 
      advice: "宜：积金遗玉" 
  }
};
