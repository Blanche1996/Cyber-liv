
import React, { useState, useEffect } from 'react';
import { GameScene, BuddhaConfig, AppSettings, BaZiResult } from './types';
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
    canvas.height = 1800; // 3:5 比例适配
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. 底色与角边框
    ctx.fillStyle = '#FDFBF7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const pad = 40;
    const len = 60;
    ctx.strokeStyle = 'rgba(47, 53, 66, 0.1)';
    ctx.lineWidth = 2;
    // Top Left
    ctx.beginPath(); ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad); ctx.stroke();
    // Top Right
    ctx.beginPath(); ctx.moveTo(canvas.width - pad - len, pad); ctx.lineTo(canvas.width - pad, pad); ctx.lineTo(canvas.width - pad, pad + len); ctx.stroke();
    // Bottom Left
    ctx.beginPath(); ctx.moveTo(pad, canvas.height - pad - len); ctx.lineTo(pad, canvas.height - pad); ctx.lineTo(pad + len, canvas.height - pad); ctx.stroke();
    // Bottom Right
    ctx.beginPath(); ctx.moveTo(canvas.width - pad - len, canvas.height - pad); ctx.lineTo(canvas.width - pad, canvas.height - pad); ctx.lineTo(canvas.width - pad, canvas.height - pad - len); ctx.stroke();

    // 2. 意象晕染
    ctx.save();
    const grad = ctx.createRadialGradient(540, 450, 0, 540, 450, 400);
    grad.addColorStop(0, `${currentBuddha.color}33`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.filter = 'blur(50px)';
    ctx.beginPath();
    ctx.arc(540, 450, 450, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. 核心字
    ctx.fillStyle = '#2F3542';
    ctx.textAlign = 'center';
    ctx.font = '360px "Ma Shan Zheng"';
    ctx.globalAlpha = 0.8;
    ctx.fillText(currentBuddha.symbol, 540, 580);

    // 4. 竖排正文
    ctx.globalAlpha = 1;
    ctx.font = 'bold 50px "Noto Serif SC"';
    ctx.letterSpacing = "0.2em";
    ctx.fillText(`${data.dayPillar}日 · ${data.type}`, 540, 850);

    // 箴言
    ctx.font = '90px "Ma Shan Zheng"';
    const lines = data.oracle.split('\n');
    const xBase = 540 + (lines.length > 1 ? 80 : 0);
    lines.forEach((line, idx) => {
      const x = xBase - (idx * 160);
      for(let i=0; i<line.length; i++) {
        ctx.fillText(line[i], x, 1050 + i * 140);
      }
    });

    // 5. 印章
    ctx.save();
    const sealSize = 120;
    ctx.translate(canvas.width - 240, canvas.height - 300);
    ctx.rotate(-0.1);
    ctx.fillStyle = '#D63031';
    ctx.globalAlpha = 0.8;
    ctx.fillRect(0, 0, sealSize, sealSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '32px "Ma Shan Zheng"';
    ctx.textAlign = 'center';
    ctx.fillText('了凡', sealSize/2, 50);
    ctx.fillText('真经', sealSize/2, 90);
    ctx.restore();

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
          <div className="flex flex-col items-center justify-between h-[85vh] py-8">
            <h1 className="text-xl font-calligraphy tracking-[0.3em] opacity-80">小庙清修</h1>
            
            <div className="stationery-card corner-brackets">
              <div className="corner-brackets-inner h-full w-full flex flex-col items-center justify-center relative">
                <div className="absolute top-0 left-0 w-full flex justify-between px-2 text-[10px] opacity-10 tracking-[0.4em] font-serif italic">
                  <span>STATIONERY</span>
                  <span>INK SOUL</span>
                </div>
                
                <PixelBuddha config={currentBuddha} size="lg" className="mb-4" />
                
                <div className="text-center mt-4">
                  <h2 className="text-2xl font-calligraphy tracking-widest opacity-80" style={{ color: currentBuddha.color }}>{currentBuddha.name}</h2>
                  <p className="mt-4 text-xs opacity-40 font-serif leading-loose tracking-[0.1em]">{currentBuddha.desc}</p>
                </div>

                <div className="flex gap-12 mt-12">
                   <button onClick={() => setSelectedBuddhaIdx(prev => (prev === 0 ? BUDDHA_LIST.length - 1 : prev - 1))} className="text-2xl opacity-15 hover:opacity-100">⇠</button>
                   <button onClick={() => setSelectedBuddhaIdx(prev => (prev === BUDDHA_LIST.length - 1 ? 0 : prev + 1))} className="text-2xl opacity-15 hover:opacity-100">⇢</button>
                </div>
              </div>
            </div>

            <button onClick={() => setScene(GameScene.RHYTHM)} className="mt-8 px-12 py-3 border border-black/5 corner-brackets corner-brackets-inner text-lg tracking-[0.5em] hover:bg-black/5 transition-all">入座</button>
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
          <div className="flex flex-col items-center justify-center min-h-[85vh] p-4">
             <div className="stationery-card corner-brackets p-1 bg-white/40 mb-8 transition-transform hover:scale-[1.02]">
                <div className="corner-brackets-inner h-full w-full overflow-hidden">
                   {resultImage && <img src={resultImage} alt="Wallpaper" className="w-full h-full object-cover mix-blend-multiply opacity-90" />}
                </div>
             </div>
             
             <div className="flex flex-col items-center gap-6 w-full max-w-[280px]">
                <a href={resultImage || '#'} download={`HuaJian_${baZiData?.dayPillar}.png`} className="w-full py-4 text-center border border-black/10 corner-brackets corner-brackets-inner tracking-[0.4em] font-calligraphy hover:bg-black/5 transition-all">收执此笺</a>
                <button onClick={() => { setScene(GameScene.SELECTION); setResultImage(null); }} className="text-xs opacity-20 tracking-[0.4em] font-serif hover:opacity-50 transition-all uppercase">re-cycle</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-lg mx-auto flex flex-col items-center">
      <header className="w-full py-10 px-8 flex justify-center relative z-50">
        <div onClick={handleTitleClick} className="text-xl font-calligraphy tracking-[0.6em] select-none cursor-pointer opacity-80">
          灵动小庙
        </div>
      </header>
      <main className="flex-1 w-full flex items-center justify-center">{renderScene()}</main>
      <footer className="py-12 text-[10px] opacity-10 font-serif tracking-[0.8em] uppercase">
        In silence we grow
      </footer>
      {showAdmin && <AdminPanel settings={settings} onSave={saveSettings} onClose={() => setShowAdmin(false)} />}
    </div>
  );
};

export default App;
