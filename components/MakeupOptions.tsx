import React from 'react';
import { useI18n } from '../i18n';

interface MakeupOptionsProps {
  tone: string;
  setTone: (v: string) => void;
  finish: string;
  setFinish: (v: string) => void;
  eyeIntensity: number;
  setEyeIntensity: (v: number) => void;
}

const MakeupOptions: React.FC<MakeupOptionsProps> = ({ tone, setTone, finish, setFinish, eyeIntensity, setEyeIntensity }) => {
  const { t } = useI18n();
  return (
    <div className="mt-4 p-3 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 animate-fade-in-fast">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('makeup.tone.title')}</label>
          <select value={tone} onChange={e => setTone(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="neutral">{t('makeup.tone.neutral')}</option>
            <option value="warm">{t('makeup.tone.warm')}</option>
            <option value="cool">{t('makeup.tone.cool')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('makeup.finish.title')}</label>
          <select value={finish} onChange={e => setFinish(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="natural">{t('makeup.finish.natural')}</option>
            <option value="matte">{t('makeup.finish.matte')}</option>
            <option value="dewy">{t('makeup.finish.dewy')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('makeup.eyeIntensity.title')}</label>
          <input type="range" min={0} max={100} value={eyeIntensity} onChange={e => setEyeIntensity(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500" />
          <div className="text-xs text-gray-400 mt-1">{eyeIntensity}</div>
        </div>
      </div>
    </div>
  );
};

export default MakeupOptions;

