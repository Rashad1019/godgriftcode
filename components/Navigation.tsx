import React from 'react';

interface NavigationProps {
  onLinkClick?: () => void;
  variant?: 'light' | 'dark';
}

const sections = [
  { id: 'header', title: 'Introduction' },
  { id: 'chapter-1', title: 'Ch 1: White-Supremacist Project?' },
  { id: 'chapter-2', title: 'Ch 2: Racist and Sexist Policy?' },
  { id: 'chapter-3', title: 'Ch 3: Personal Enrichment & Grift' },
  { id: 'chapter-4', title: 'Ch 4: Foreign & Espionage Interests' },
  { id: 'chapter-5', title: 'Ch 5: Christian Nationalist Project?' },
  { id: 'chapter-6', title: 'Ch 6: Silicon Valley Technocracy?' },
  { id: 'chapter-7', title: 'Ch 7: Synthesis & Conclusion' },
  { id: 'final', title: 'Final Verdict' },
];

const Navigation: React.FC<NavigationProps> = ({ onLinkClick, variant = 'light' }) => {
  const isDark = variant === 'dark';

  const linkBaseClasses = "block px-3 py-2 text-sm font-medium rounded-md transition-all duration-200";
  const linkColors = isDark 
    ? "text-slate-400 hover:text-white hover:bg-slate-800 hover:pl-4" 
    : "text-slate-600 hover:text-blue-700 hover:bg-blue-50";

  const labelColor = isDark ? "text-slate-500" : "text-gray-400";

  return (
    <nav className="space-y-1">
      <p className={`text-xs font-bold uppercase tracking-wider mb-4 pl-3 ${labelColor}`}>Table of Contents</p>
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={onLinkClick}
          className={`${linkBaseClasses} ${linkColors}`}
        >
          {section.title}
        </a>
      ))}
    </nav>
  );
};

export default Navigation;