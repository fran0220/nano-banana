import React from 'react';
import { useI18n } from '../i18n';

interface StyleSelectorProps {
  value: string;
  onChange: (v: string) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ value, onChange }) => {
  const { t } = useI18n();
  const options: { value: string; label: string }[] = [
    { value: 'none', label: t('style.interior.none') },
    { value: 'minimalist', label: t('style.interior.minimalist') },
    { value: 'scandinavian', label: t('style.interior.scandinavian') },
    { value: 'industrial', label: t('style.interior.industrial') },
    { value: 'bohemian', label: t('style.interior.bohemian') },
    { value: 'midcentury', label: t('style.interior.midcentury') },
    { value: 'japandi', label: t('style.interior.japandi') },
    { value: 'coastal', label: t('style.interior.coastal') },
    { value: 'luxury', label: t('style.interior.luxury') },
  ];

  return (
    <div className="mt-4">
      <label className="block text-sm font-medium text-gray-200 mb-2">{t('style.interior.title')}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-900 border border-white/20 rounded-lg p-2 text-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
};

export default StyleSelector;

