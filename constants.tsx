
import { BuddhaType, BuddhaConfig } from './types';

export const BUDDHA_LIST: BuddhaConfig[] = [
  {
    id: BuddhaType.LOVE,
    name: '贴贴守护神',
    desc: '让世界充满粉红泡泡 ~',
    color: '#FFB7B2',
    glowClass: 'shadow-[0_0_20px_#FFB7B2]',
    image: 'https://picsum.photos/seed/kawaii_love/400/400'
  },
  {
    id: BuddhaType.STUDY,
    name: '聪聪小童子',
    desc: '头脑像棉花糖一样轻快',
    color: '#FFDAC1',
    glowClass: 'shadow-[0_0_20px_#FFDAC1]',
    image: 'https://picsum.photos/seed/kawaii_study/400/400'
  },
  {
    id: BuddhaType.CAREER,
    name: '顺顺小团子',
    desc: '万事顺心，Q弹丝滑',
    color: '#B5EAD7',
    glowClass: 'shadow-[0_0_20px_#B5EAD7]',
    image: 'https://picsum.photos/seed/kawaii_career/400/400'
  },
  {
    id: BuddhaType.HEALTH,
    name: '健健小福星',
    desc: '吃好睡好，天天开心',
    color: '#C7CEEA',
    glowClass: 'shadow-[0_0_20px_#C7CEEA]',
    image: 'https://picsum.photos/seed/kawaii_health/400/400'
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
