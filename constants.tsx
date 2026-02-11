
import { BuddhaType, BuddhaConfig } from './types';

export const BUDDHA_LIST: BuddhaConfig[] = [
  {
    id: BuddhaType.LOVE,
    name: '桃夭小仙',
    desc: '灼灼其华 · 缘定三生',
    color: '#F47983',
    glowClass: 'shadow-[0_0_30px_rgba(244,121,131,0.2)]',
    symbol: '缘',
    image: 'https://picsum.photos/seed/watercolor_love/400/400'
  },
  {
    id: BuddhaType.STUDY,
    name: '鹅黄童子',
    desc: '锦绣前程 · 妙笔生花',
    color: '#E6B422', // 稍微加深一点鹅黄以便阅读
    glowClass: 'shadow-[0_0_30px_rgba(230,180,34,0.2)]',
    symbol: '智',
    image: 'https://picsum.photos/seed/watercolor_study/400/400'
  },
  {
    id: BuddhaType.CAREER,
    name: '天青居士',
    desc: '雨过天青 · 云程发轫',
    color: '#44CEF6',
    glowClass: 'shadow-[0_0_30px_rgba(68,206,246,0.2)]',
    symbol: '稳',
    image: 'https://picsum.photos/seed/watercolor_career/400/400'
  },
  {
    id: BuddhaType.HEALTH,
    name: '竹青福星',
    desc: '松柏长青 · 四季平安',
    color: '#16A951',
    glowClass: 'shadow-[0_0_30px_rgba(22,169,81,0.2)]',
    symbol: '安',
    image: 'https://picsum.photos/seed/watercolor_health/400/400'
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
