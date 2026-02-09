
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

    // Background Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0D0D0D');
    grad.addColorStop(0.5, '#1A0033');
    grad.addColorStop(1, '#001133');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Scanlines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for(let i=0; i<canvas.height; i+=4) {
      ctx.fillRect(0, i, canvas.width, 1);
    }

    // Border
    ctx.strokeStyle = currentBuddha.color;
    ctx.lineWidth = 20;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Header Vertical
    ctx.fillStyle = currentBuddha.color;
    ctx.font = 'bold 80px "Serif"';
    ctx.textAlign = 'right';
    
    const title = "赛博元神";
    for(let i=0; i<title.length; i++) {
       ctx.fillText(title[i], canvas.width - 100, 200 + i*100);
    }

    // Buddha Image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = settings.customImages[currentBuddha.id] || currentBuddha.image;
    
    await new Promise((res) => {
      img.onload = () => {
        ctx.imageSmoothingEnabled = false;
        ctx.save();
        ctx.beginPath();
        ctx.rect(200, 200, 680, 680);
        ctx.clip();
        ctx.drawImage(img, 200, 200, 680, 680);
        ctx.restore();
        res(null);
      };
      img.onerror = () => res(null);
    });

    // Main Content
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.font = '60px "Serif"';
    ctx.fillText(`日柱：${data.dayPillar}`, 120, 1000);
    
    ctx.fillStyle = currentBuddha.color;
    ctx.font = 'bold 70px "Serif"';
    ctx.fillText(data.type, 120, 1120);

    // Vertical Oracle Text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '50px "Serif"';
    const lines = data.oracle.split('\n');
    let xOffset = 0;
    lines.forEach((line) => {
      if (!line.trim()) return;
      for(let j=0; j<line.length; j++) {
        ctx.fillText(line[j], 120 + xOffset, 1250 + j*60);
      }
      xOffset += 120;
    });

    // Footer
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '30px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText(`DAY PILLAR ALGORITHM V2.0 | ${new Date().toLocaleDateString()}`, canvas.width/2, canvas.height - 120);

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
            <h1 className="text-sm mt-8 text-center text-white/80">请选择一位圣佛</h1>
            <div className="relative flex items-center justify-center w-full">
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === 0 ? BUDDHA_LIST.length - 1 : prev - 1))} className="absolute left-0 p-4 z-10 text-xl text-white/50 hover:text-white">&lt;</button>
              <div className="flex flex-col items-center">
                <div className="pixel-border w-64 h-64 overflow-hidden bg-black/50" style={{ borderColor: currentBuddha.color }}>
                   <PixelBuddha config={currentBuddha} size="lg" customUrl={settings.customImages[currentBuddha.id]} className="w-full h-full p-2" />
                </div>
                <h2 className="mt-6 text-sm" style={{ color: currentBuddha.color }}>{currentBuddha.name}</h2>
                <p className="mt-2 text-[10px] opacity-70">{currentBuddha.desc}</p>
              </div>
              <button onClick={() => setSelectedBuddhaIdx(prev => (prev === BUDDHA_LIST.length - 1 ? 0 : prev + 1))} className="absolute right-0 p-4 z-10 text-xl text-white/50 hover:text-white">&gt;</button>
            </div>
            <button onClick={() => setScene(GameScene.RHYTHM)} className="mb-8 px-8 py-5 pixel-border border-white hover:bg-white hover:text-black transition-all text-[10px]">开始诚心礼拜</button>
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
          <div className="flex flex-col items-center justify-between min-h-[85vh] p-4">
             <div className="text-center mt-4">
               <h1 className="text-[10px] text-green-400 mb-2">得道圆满</h1>
               <p className="text-[8px] opacity-50">日柱：{baZiData?.dayPillar} | {baZiData?.dayMaster}木元神</p>
             </div>
             <div className="w-full max-w-[300px] pixel-border border-white my-6 shadow-2xl">
                {resultImage && <img src={resultImage} alt="Wallpaper" className="w-full h-auto" />}
             </div>
             <div className="flex flex-col gap-4 w-full px-4 mb-4">
                <a href={resultImage || '#'} download={`CyberOracle_${baZiData?.dayPillar}.png`} className="w-full py-4 bg-white text-black text-center text-[10px] pixel-border font-bold">下载电子壁纸</a>
                <button onClick={() => { setScene(GameScene.SELECTION); setResultImage(null); }} className="w-full py-4 border border-white text-white text-[10px]">再次求佛</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-lg mx-auto overflow-hidden bg-[#0D0D0D] text-white selection:bg-yellow-400 selection:text-black">
      <header className="py-6 px-4 flex justify-between items-center border-b border-white/10 relative z-50">
        <div onClick={handleTitleClick} className="text-[12px] tracking-tighter select-none cursor-pointer">赛博礼佛 <span className="opacity-40 ml-2">CYBER TEMPLE</span></div>
        <div className="flex items-center gap-2">
          <span className="text-[6px] opacity-50 uppercase tracking-widest">Live Connect</span>
          <div className="w-1.5 h-1.5 bg-red-500 animate-pulse rounded-full shadow-[0_0_5px_red]"></div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">{renderScene()}</main>
      <footer className="py-4 text-center text-[8px] opacity-30 border-t border-white/5 uppercase tracking-widest">© 202X CYBER_ZEN_ENGINE_PRO.8BIT</footer>
      {showAdmin && <AdminPanel settings={settings} onSave={saveSettings} onClose={() => setShowAdmin(false)} />}
    </div>
  );
};

export default App;
