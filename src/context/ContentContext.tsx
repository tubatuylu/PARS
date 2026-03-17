import React, { createContext, useContext, useState, useEffect } from 'react';
import { contentMap as initialContentMap } from '../data/content';
import * as Icons from 'lucide-react';

interface ContentContextType {
  contentMap: Record<number, any[]>;
  updateContent: (grade: number, newContent: any[]) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

// Helper to serialize content (remove functions/components)
const serializeContent = (map: Record<number, any[]>) => {
  const serialized: Record<number, any[]> = {};
  for (const grade in map) {
    serialized[grade] = map[grade].map((item: any) => ({
      ...item,
      iconName: item.icon?.displayName || item.icon?.name || 'BookOpen',
      icon: undefined
    }));
  }
  return JSON.stringify(serialized);
};

// Helper to deserialize content (restore components)
const deserializeContent = (jsonStr: string) => {
  const parsed = JSON.parse(jsonStr);
  const deserialized: Record<number, any[]> = {};
  for (const grade in parsed) {
    deserialized[grade] = parsed[grade].map((item: any) => {
      // Find the icon component from lucide-react, default to BookOpen
      const IconComponent = (Icons as any)[item.iconName] || Icons.BookOpen;
      return {
        ...item,
        icon: IconComponent
      };
    });
  }
  return deserialized;
};

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [contentMap, setContentMap] = useState<Record<number, any[]>>(() => {
    const saved = localStorage.getItem('mapbot_content');
    if (saved) {
      try {
        return deserializeContent(saved);
      } catch (e) {
        console.error('Failed to parse saved content', e);
      }
    }
    return initialContentMap;
  });

  useEffect(() => {
    try {
      localStorage.setItem('mapbot_content', serializeContent(contentMap));
    } catch (e) {
      console.error('Storage error', e);
      alert("Kayıt başarısız! Tarayıcı depolama alanı dolmuş olabilir (Örn: Çok büyük PDF dosyaları). Lütfen daha küçük dosyalar yükleyin veya gereksiz içerikleri silin.");
    }
  }, [contentMap]);

  const updateContent = (grade: number, newContent: any[]) => {
    setContentMap(prev => ({
      ...prev,
      [grade]: newContent
    }));
  };

  return (
    <ContentContext.Provider value={{ contentMap, updateContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
}

