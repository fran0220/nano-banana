

import React, { useMemo, useRef, useState } from 'react';
import type { Transformation } from '../types';
import { useI18n } from '../i18n';

interface TransformationSelectorProps {
  transformations: Transformation[];
  onSelect: (transformation: Transformation) => void;
  hasPreviousResult: boolean;
  onOrderChange: (newOrder: Transformation[]) => void;
}

const TransformationSelector: React.FC<TransformationSelectorProps> = ({ transformations, onSelect, hasPreviousResult, onOrderChange }) => {
  const { t, tTransTitle } = useI18n();
  const dragItemIndex = useRef<number | null>(null);
  const dragOverItemIndex = useRef<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const t of transformations) {
      t.categories?.forEach(c => set.add(c));
    }
    const arr = Array.from(set);
    // Place Art & Illustration and Fun & Play at the end
    const weight = (c: string) => {
      if (c === 'art_illustration') return 2;
      if (c === 'fun_play') return 3;
      return 1;
    };
    return arr.sort((a, b) => weight(a) - weight(b));
  }, [transformations]);

  const displayTransformations = useMemo(() => {
    if (selectedCategory === 'all') return transformations;
    return transformations.filter(t => t.categories?.includes(selectedCategory));
  }, [transformations, selectedCategory]);

  const handleDragStart = (e: React.DragEvent<HTMLButtonElement>, index: number) => {
    dragItemIndex.current = index;
    setDragging(true);
    // Use a timeout to allow the DOM to update before the browser captures the drag image
    setTimeout(() => {
      e.currentTarget.classList.add('opacity-40', 'scale-95');
    }, 0);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLButtonElement>, index: number) => {
    dragOverItemIndex.current = index;
  };

  const handleDragEnd = (e: React.DragEvent<HTMLButtonElement>) => {
    setDragging(false);
    e.currentTarget.classList.remove('opacity-40', 'scale-95');

    if (dragItemIndex.current !== null && dragOverItemIndex.current !== null && dragItemIndex.current !== dragOverItemIndex.current) {
      const newTransformations = [...transformations];
      const draggedItemContent = newTransformations.splice(dragItemIndex.current, 1)[0];
      newTransformations.splice(dragOverItemIndex.current, 0, draggedItemContent);
      onOrderChange(newTransformations);
    }
    
    dragItemIndex.current = null;
    dragOverItemIndex.current = null;
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLButtonElement>) => {
      e.preventDefault(); // This is crucial for drag-and-drop to work
  };

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-4 text-orange-500">{t('selector.title')}</h2>
      <p className="text-lg text-center text-gray-400 mb-8 max-w-2xl mx-auto">
        {hasPreviousResult ? t('selector.subtitle.hasPrev') : t('selector.subtitle.noPrev')}
      </p>
      {categories.length > 0 && (
        <div className="flex items-center md:justify-center justify-start gap-2 mb-6 overflow-x-auto whitespace-nowrap px-1 -mx-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 text-sm rounded-full border ${selectedCategory==='all' ? 'bg-gradient-to-r from-orange-500 to-yellow-400 text-black border-transparent' : 'border-white/20 text-gray-200 hover:bg-gray-800'}`}
          >{t('filter.all')}</button>
          {categories.map(cat => (
            <button key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-sm rounded-full border ${selectedCategory===cat ? 'bg-gradient-to-r from-orange-500 to-yellow-400 text-black border-transparent' : 'border-white/20 text-gray-200 hover:bg-gray-800'}`}
            >{t(`category.${cat}`)}</button>
          ))}
        </div>
      )}
      {selectedCategory !== 'all' && (
        <p className="text-center text-xs text-gray-500 mb-4">{t('filter.dragDisabled')}</p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {displayTransformations.map((trans, index) => (
          <button
            key={trans.title}
            draggable={selectedCategory === 'all'}
            onDragStart={selectedCategory==='all' ? (e) => handleDragStart(e, index) : undefined}
            onDragEnter={selectedCategory==='all' ? (e) => handleDragEnter(e, index) : undefined}
            onDragEnd={selectedCategory==='all' ? handleDragEnd : undefined}
            onDragOver={selectedCategory==='all' ? handleDragOver : undefined}
            onClick={() => onSelect(trans)}
            className={`group flex flex-col items-center justify-center text-center p-4 aspect-square bg-gray-950 rounded-xl border border-white/10 hover:border-orange-500 transition-all duration-200 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-orange-500 cursor-grab active:cursor-grabbing ${dragging ? 'border-dashed' : ''}`}
          >
            <span className="text-4xl mb-2 transition-transform duration-200 group-hover:scale-110">{trans.emoji}</span>
            <span className="font-semibold text-sm text-gray-200">{tTransTitle(trans.title)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TransformationSelector;
