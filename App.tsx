
import React, { useState, useEffect, useRef } from 'react';
import { GameScene, BuddhaType, BuddhaConfig, AppSettings, BaZiResult } from './types';
import { BUDDHA_LIST } from './constants';
import PixelBuddha from './components/PixelBuddha';
import RhythmGame from './components/RhythmGame';
import IncenseScene from './components/IncenseScene';
import AdminPanel from './components/AdminPanel';
import BirthdayInput from './components/BirthdayInput';
import { BaZiEngine } from './services/BaZiEngine';

const App: React.FC = () => {
  const [scene, setScene] = useState<GameScene>(GameScene.SELECTION);
  const [selectedBuddhaIdx, setSelectedBuddhaIdx] = useState(0);
  const [settings, setSettings] = useState<AppSettings>({
    targetHits: 3,
    customImages: {}
  });
  const [baZiData, setBaZiData] = useState<BaZiResult | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [titleClicks, setTitleClicks] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('CYBER_TEMPLE_SETTINGS');
    if (saved) setSettings(JSON.parse(saved));
  }, []);

  const saveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('CYBER_TEMPLE_SETTINGS', JSON.stringify(newSettings));
  };

  const handleTitleClick = () => {
    const next = titleClicks + 1;
    setTitleClicks(next);
    if (next >= 5) {
      setShowAdmin(true);
      setTitleClicks(0);
    }
  };

  const currentBuddha = BUDDHA_LIST[selectedBuddhaIdx];

  const generateWallpaper = async (data: BaZiResult) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Polaroid Background
    ctx.fillStyle = '#FFFDF5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative Dots
    ctx.fillStyle = '#FFDAC1';
    for(let i=0; i<canvas.width; i+=40) {
      for(let j=0; j<canvas.height; j+=40) {
        ctx.beginPath();
        ctx.arc(i, j, 2, 0, Math.PI*2);
        ctx.fill();
      }
    }

    // Polaroid Frame
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.1)';
    ctx.shadowBlur = 40;
    ctx.fillRect(80, 80, 920, 1440);
    ctx.shadowBlur = 0;

    // Inner Border (Dashed)
    ctx.strokeStyle = '#FFB7B2';
    ctx.lineWidth = 10;
    ctx.setLineDash([20, 20]);
    ctx.strokeRect(120, 120, 840, 1360);
    ctx.setLineDash([]);

    // Buddha Photo Area
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = settings.customImages[currentBuddha.id] || currentBuddha.image;
    
    await new Promise((res) => {
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(160, 160, 760, 760, 40);
        ctx.clip();
        ctx.drawImage(img, 160, 160, 760, 760);
        ctx.restore();
        res(null);
      };
      img.onerror = () => res(null);
    });

    // Content
    ctx.fillStyle = '#6B6B6B';
    ctx.textAlign = 'center';
    
    // Day Pillar
    ctx.font = 'bold 50px "M PLUS Rounded 1c"';
    ctx.fillText(`${data.dayPillar}日 · ${data.type}`, canvas.width/2, 1020);

    // Oracle (Vertical-ish columns)
    ctx.font = 'bold 80px "Serif"';
    const lines = data.oracle.split('\n');
    lines.forEach((line, idx) => {
      ctx.fillText(line, canvas.width/2, 1150 + idx * 100);
    });

    // Advice Seal (Cute Rounded Rect)
    ctx.fillStyle = '#FFB7B2';
    ctx.beginPath();
    ctx.roundRect(canvas.width/2 - 200, 1360, 400, 100, 50);
    ctx.fill();
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 45px "M PLUS Rounded 1c"';
    ctx.fillText(data.advice, canvas.width/2, 1425);

    // Little sparkles/hearts
    ctx.font = '50px "Serif"';
    ctx.fillText('✨', 200, 1000);
    ctx.fillText('💖', 880, 1100);
    ctx.fillText('⭐', 150, 1400);

    setResultImage(canvas.toDataURL('image/png'));
    setScene(GameScene.RESULT);
  };

  const handleBirthdaySubmit = (date: string) => {
    const result = BaZiEngine.getDayPillar(date);
    setBaZiData(result);
    generateWallpaper(result);
  };

  const renderScene = () => {
    switch (scene) {
      case GameScene.SELECTION:
        return (
          <div className="flex flex-col items-center justify-between h-[80vh] p-4">
            <h1 className="text-lg mt-8 text-center font-bold">请选择你的守护神 ✨</h1>
            <div className="relative flex items-center justify-center w-full">
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === 0 ? BUDDHA_LIST.length - 1 : prev - 1))} className="absolute left-0 p-4 z-10 text-2xl opacity-50 hover:opacity-100">&lt;</button>
              <div className="flex flex-col items-center">
                <div className="kawaii-glass w-72 h-72 flex items-center justify-center p-4">
                   <PixelBuddha config={currentBuddha} size="lg" customUrl={settings.customImages[currentBuddha.id]} className="w-full h-full" />
                </div>
                <h2 className="mt-8 text-xl font-bold" style={{ color: currentBuddha.color }}>{currentBuddha.name}</h2>
                <p className="mt-2 text-sm opacity-60 font-bold">{currentBuddha.desc}</p>
              </div>
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === BUDDHA_LIST.length - 1 ? 0 : prev + 1))} className="absolute right-0 p-4 z-10 text-2xl opacity-50 hover:opacity-100">&gt;</button>
            </div>
            <button onClick={() => setScene(GameScene.RHYTHM)} className="kawaii-btn mb-8 px-12 py-5 text-lg">开始收集好运</button>
          </div>
        );
      case GameScene.RHYTHM:
        return <RhythmGame target={settings.targetHits} onWin={() => setScene(GameScene.INCENSE)} buddhaColor={currentBuddha.color} />;
      case GameScene.INCENSE:
        return <IncenseScene buddha={currentBuddha} onFinish={() => setScene(GameScene.BIRTHDAY)} />;
      case GameScene.BIRTHDAY:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] w-full p-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl mb-4 font-bold" style={{ color: currentBuddha.color }}>缘分天空 🌈</h2>
              <p className="text-sm opacity-60">输入生日，看看你的“萌萌元神”是什么吧 ~</p>
            </div>
            <div className="w-full max-w-xs space-y-8">
              <input 
                type="date" 
                defaultValue="1995-01-01"
                onChange={(e) => {/* Handle date */}}
                className="w-full bg-white border-4 border-[#FFB7B2] rounded-3xl p-5 text-[#6B6B6B] focus:outline-none focus:ring-4 focus:ring-pink-100"
              />
              <button 
                onClick={() => handleBirthdaySubmit('1995-01-01')} 
                className="kawaii-btn w-full py-5 text-lg"
              >
                查看缘分
              </button>
            </div>
          </div>
        );
      case GameScene.RESULT:
        return (
          <div className="flex flex-col items-center justify-between min-h-[85vh] p-4">
             <div className="text-center mt-4">
               <h1 className="text-xl text-pink-400 font-bold mb-1">修心圆满 💖</h1>
               <p className="text-xs opacity-50">获得了一张超级可爱的御守壁纸！</p>
             </div>
             <div className="w-full max-w-[280px] bg-white p-3 rounded-[40px] shadow-2xl my-6 rotate-2 hover:rotate-0 transition-transform">
                {resultImage && <img src={resultImage} alt="Wallpaper" className="w-full h-auto rounded-[30px]" />}
             </div>
             <div className="flex flex-col gap-4 w-full px-6 mb-8">
                <a href={resultImage || '#'} download="MyZenStick.png" className="kawaii-btn w-full py-5 text-center text-lg">保存御守</a>
                <button onClick={() => { setScene(GameScene.SELECTION); setResultImage(null); }} className="text-sm opacity-50 hover:opacity-100 transition-opacity font-bold">重新开始之旅</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-lg mx-auto overflow-hidden text-[#6B6B6B]">
      <header className="py-8 px-6 flex justify-between items-center relative z-50">
        <div onClick={handleTitleClick} className="text-xl font-extrabold tracking-tight select-none cursor-pointer flex items-center gap-2">
          🍡 治愈小庙 <span className="text-[10px] opacity-30 font-bold uppercase tracking-widest">Sweet_Zen</span>
        </div>
        <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full border border-white">
          <div className="w-2 h-2 bg-pink-400 animate-pulse rounded-full"></div>
          <span className="text-[10px] opacity-60 font-bold uppercase">Healing</span>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">{renderScene()}</main>
      <footer className="py-6 text-center text-[10px] opacity-30 font-bold italic tracking-widest">
        “命由我作，福自己求” —— 治愈系 · 了凡
      </footer>
      {showAdmin && <AdminPanel settings={settings} onSave={saveSettings} onClose={() => setShowAdmin(false)} />}
    </div>
  );
};

export default App;
