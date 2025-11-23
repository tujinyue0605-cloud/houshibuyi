import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-ink-black mb-3 relative inline-block">
        {title}
        <span className="absolute -bottom-2 left-0 w-full h-1 bg-chinese-red/20 rounded-full"></span>
      </h2>
      {subtitle && (
        <p className="text-gray-500 font-sans text-lg mt-2">{subtitle}</p>
      )}
    </div>
  );
};