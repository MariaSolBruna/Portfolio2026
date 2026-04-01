import React from 'react';

interface SectionHeaderProps {
  title: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => (
  <div className="mb-10">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-4xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h2>
      <div className="w-24 md:w-28 h-[2px] bg-gray-200 dark:bg-[#414141] transition-colors" />
    </div>
  </div>
);
