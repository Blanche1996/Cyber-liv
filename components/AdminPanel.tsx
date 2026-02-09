
import React, { useState } from 'react';
import { AppSettings, BuddhaType } from '../types';
import { BUDDHA_LIST } from '../constants';

interface AdminPanelProps {
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ settings, onSave, onClose }) => {
  const [hits, setHits] = useState(settings.targetHits);
  const [urls, setUrls] = useState<Record<string, string>>({ ...settings.customImages });

  const handleSave = () => {
    onSave({ targetHits: hits, customImages: urls });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-[2000] flex items-center justify-center p-4">
      <div className="bg-[#1A1A1A] pixel-border border-white p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <h2 className="text-sm mb-6 text-center underline">ADMIN SETUP</h2>
        
        <div className="space-y-6">
          <section>
            <label className="block text-[10px] mb-2">TARGET HITS (N):</label>
            <input 
              type="number" 
              value={hits} 
              onChange={(e) => setHits(Number(e.target.value))}
              className="w-full bg-black border border-white text-white p-2 text-xs"
            />
          </section>

          <section>
            <label className="block text-[10px] mb-2">BUDDHA IMAGE URLS:</label>
            {BUDDHA_LIST.map(b => (
              <div key={b.id} className="mb-2">
                <span className="text-[8px] opacity-70" style={{ color: b.color }}>{b.name}</span>
                <input 
                  type="text" 
                  value={urls[b.id] || ''} 
                  onChange={(e) => setUrls(prev => ({ ...prev, [b.id]: e.target.value }))}
                  placeholder="URL..."
                  className="w-full bg-black border border-white/30 text-white p-1 text-[8px]"
                />
              </div>
            ))}
          </section>
        </div>

        <div className="flex gap-4 mt-8">
          <button 
            onClick={onClose}
            className="flex-1 border border-red-500 text-red-500 p-2 text-[10px]"
          >
            CANCEL
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 border border-green-500 text-green-500 p-2 text-[10px]"
          >
            SAVE
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
