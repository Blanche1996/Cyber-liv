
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
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background: Deep Cyber-Zen Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#020202');
    grad.addColorStop(0.3, '#080808');
    grad.addColorStop(0.7, '#0a0015');
    grad.addColorStop(1, '#00040a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle Noise/Texture
    ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
    for(let i=0; i<canvas.height; i+=5) {
      ctx.fillRect(0, i, canvas.width, 1);
    }

    // Main Border
    ctx.strokeStyle = currentBuddha.color;
    ctx.lineWidth = 12;
    ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

    // Metadata Vertical (Left side)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.font = '24px "Press Start 2P"';
    ctx.textAlign = 'left';
    const leftText = "LIU_FAN_WISDOM_CORE";
    for(let i=0; i<leftText.length; i++) {
       ctx.fillText(leftText[i], 100, 150 + i*40);
    }

    // Buddha Image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = settings.customImages[currentBuddha.id] || currentBuddha.image;
    
    await new Promise((res) => {
      img.onload = () => {
        ctx.imageSmoothingEnabled = false;
        ctx.save();
        // Central Glow
        const glow = ctx.createRadialGradient(540, 580, 50, 540, 580, 450);
        glow.addColorStop(0, `${currentBuddha.color}22`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(540, 580, 450, 0, Math.PI*2);
        ctx.fill();

        ctx.beginPath();
        ctx.rect(260, 260, 560, 560);
        ctx.clip();
        ctx.drawImage(img, 260, 260, 560, 560);
        ctx.restore();
        res(null);
      };
      img.onerror = () => res(null);
    });

    // Subtitle Info
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = '42px "Serif"';
    ctx.fillText(`${data.dayPillar}日柱 · ${data.type}`, canvas.width/2, 980);

    // Main Oracle Text (Classical Vertical Script - Right to Left)
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 100px "Serif"';
    const oracleLines = data.oracle.split('\n');
    
    const columnSpacing = 200;
    const startX = canvas.width/2 + (oracleLines.length > 1 ? columnSpacing/2 : 0);
    
    oracleLines.forEach((line, idx) => {
      const x = startX - (idx * columnSpacing);
      const startY = 1120;
      for(let j=0; j<line.length; j++) {
        ctx.fillText(line[j], x, startY + j*120);
      }
    });

    // Advice Seal
    const sealY = 1680;
    ctx.fillStyle = '#990000';
    ctx.fillRect(canvas.width/2 - 180, sealY - 60, 360, 100);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.strokeRect(canvas.width/2 - 175, sealY - 55, 350, 90);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 45px "Serif"';
    ctx.fillText(data.advice, canvas.width/2, sealY + 8);

    // Bottom Metadata
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.font = '22px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText(`CYBER_ZEN_SYSTEM | DATA_PILLAR_ALGO_3.1`, canvas.width/2, canvas.height - 110);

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
          <div className="flex flex-col items-center justify-between h-[80vh] p-4 font-serif">
            <h1 className="text-sm mt-8 text-center text-white/80">诚邀圣佛 · 静心修身</h1>
            <div className="relative flex items-center justify-center w-full">
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === 0 ? BUDDHA_LIST.length - 1 : prev - 1))} className="absolute left-0 p-4 z-10 text-xl text-white/30 hover:text-white transition-colors">&lt;</button>
              <div className="flex flex-col items-center">
                <div className="pixel-border w-64 h-64 overflow-hidden bg-black/50" style={{ borderColor: currentBuddha.color }}>
                   <PixelBuddha config={currentBuddha} size="lg" customUrl={settings.customImages[currentBuddha.id]} className="w-full h-full p-2" />
                </div>
                <h2 className="mt-6 text-base font-bold" style={{ color: currentBuddha.color }}>{currentBuddha.name}</h2>
                <p className="mt-2 text-[11px] opacity-70 tracking-widest">{currentBuddha.desc}</p>
              </div>
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === BUDDHA_LIST.length - 1 ? 0 : prev + 1))} className="absolute right-0 p-4 z-10 text-xl text-white/30 hover:text-white transition-colors">&gt;</button>
            </div>
            <button onClick={() => setScene(GameScene.RHYTHM)} className="mb-8 px-10 py-5 pixel-border border-white hover:bg-white hover:text-black transition-all text-[11px] font-bold tracking-[2px]">开启修心之旅</button>
          </div>
        );
      case GameScene.RHYTHM:
        return <RhythmGame target={settings.targetHits} onWin={() => setScene(GameScene.INCENSE)} buddhaColor={currentBuddha.color} />;
      case GameScene.INCENSE:
        return <IncenseScene buddha={currentBuddha} onFinish={() => setScene(GameScene.BIRTHDAY)} />;
      case GameScene.BIRTHDAY:
        return <BirthdayInput buddha={currentBuddha} onSubmit={handleBirthdaySubmit} />;
      case GameScene.RESULT:
        return (
          <div className="flex flex-col items-center justify-between min-h-[85vh] p-4 font-serif">
             <div className="text-center mt-4">
               <h1 className="text-[12px] text-green-400 mb-2 font-bold tracking-widest">缘起圆满</h1>
               <p className="text-[10px] opacity-60">
                 {baZiData?.dayPillar}日 · {baZiData?.type}
               </p>
             </div>
             <div className="w-full max-w-[280px] pixel-border border-white my-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative transition-transform hover:scale-105">
                {resultImage && <img src={resultImage} alt="Wallpaper" className="w-full h-auto" />}
                <div className="absolute inset-0 pointer-events-none border border-white/5"></div>
             </div>
             <div className="flex flex-col gap-4 w-full px-6 mb-4">
                <a href={resultImage || '#'} download={`CyberZen_${baZiData?.dayPillar}.png`} className="w-full py-4 bg-white text-black text-center text-[11px] pixel-border font-bold shadow-lg">保存修心壁纸</a>
                <button onClick={() => { setScene(GameScene.SELECTION); setResultImage(null); }} className="w-full py-4 border border-white/40 text-white/60 text-[10px] hover:border-white hover:text-white transition-all">再次体悟</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-lg mx-auto overflow-hidden bg-[#0D0D0D] text-white selection:bg-yellow-400 selection:text-black">
      <header className="py-6 px-4 flex justify-between items-center border-b border-white/5 relative z-50 bg-[#0D0D0D]/90 backdrop-blur-md">
        <div onClick={handleTitleClick} className="text-[11px] tracking-widest select-none cursor-pointer font-bold">
          赛博礼佛 <span className="opacity-30 ml-2 text-[8px] font-normal uppercase">Liao_Fan_Protocol</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-green-500 animate-pulse rounded-full shadow-[0_0_8px_green]"></div>
          <span className="text-[7px] opacity-40 uppercase tracking-widest">Zen_Status: High</span>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">{renderScene()}</main>
      <footer className="py-4 text-center text-[9px] opacity-25 border-t border-white/5 font-serif italic tracking-widest">
        “命由我作，福自己求” ——《了凡四训》
      </footer>
      {showAdmin && <AdminPanel settings={settings} onSave={saveSettings} onClose={() => setShowAdmin(false)} />}
    </div>
  );
};

export default App;
