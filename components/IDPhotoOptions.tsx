import React from 'react';
import { useI18n } from '../i18n';

interface IDPhotoOptionsProps {
  bg: string;
  setBg: (v: string) => void;
  attire: string;
  setAttire: (v: string) => void;
  size: string;
  setSize: (v: string) => void;
  resolution: string;
  setResolution: (v: string) => void;
}

const IDPhotoOptions: React.FC<IDPhotoOptionsProps> = ({ bg, setBg, attire, setAttire, size, setSize, resolution, setResolution }) => {
  const { t } = useI18n();
  return (
    <div className="mt-4 p-3 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 animate-fade-in-fast">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('idphoto.bg.title')}</label>
          <select value={bg} onChange={e => setBg(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="blue">{t('idphoto.bg.blue')}</option>
            <option value="white">{t('idphoto.bg.white')}</option>
            <option value="red">{t('idphoto.bg.red')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('idphoto.attire.title')}</label>
          <select value={attire} onChange={e => setAttire(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="formal">{t('idphoto.attire.formal')}</option>
            <option value="smart">{t('idphoto.attire.smart')}</option>
            <option value="casual">{t('idphoto.attire.casual')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('idphoto.size.title')}</label>
          <select value={size} onChange={e => setSize(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="2inch">{t('idphoto.size.2inch')}</option>
            <option value="1inch">{t('idphoto.size.1inch')}</option>
            <option value="35x45">{t('idphoto.size.35x45')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">{t('idphoto.res.title')}</label>
          <select value={resolution} onChange={e => setResolution(e.target.value)} className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
            <option value="std">{t('idphoto.res.std')}</option>
            <option value="high">{t('idphoto.res.high')}</option>
            <option value="web">{t('idphoto.res.web')}</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default IDPhotoOptions;

