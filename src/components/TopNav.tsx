import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SectionId } from '../data/portfolioData';

interface TopNavProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'map', label: 'World Map' },
  { id: 'about', label: "Hero's Camp" },
  { id: 'inventory', label: 'Projects' },
  { id: 'quests', label: 'Resume' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact Me' },
];

export function TopNav({
  activeSection,
  onNavigate,
  musicPlaying,
  onToggleMusic,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#0b1017]/95 backdrop-blur-sm border-b-2 border-[#2b3c52]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="font-pixel text-base md:text-lg text-[#f4f0e6] hover:text-[#f2b84b] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f2b84b] focus-visible:outline-offset-4"
        >
          Hamdan Akmal
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f2b84b] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#f2b84b] border-[#f2b84b]'
                    : 'text-[#a9b8cc] border-transparent hover:text-[#f4f0e6] hover:border-[#486284]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Audio Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicPlaying}
            className={`px-3.5 py-2 text-xs font-pixel whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f2b84b] focus-visible:outline-offset-2 ${
              musicPlaying ? 'rpg-btn-primary' : 'rpg-btn-secondary'
            }`}
          >
            {musicPlaying ? (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{musicPlaying ? 'Music: On' : 'Music: Off'}</span>
          </button>
        </div>
      </div>

      {/* Compact single-row scrollable mobile sub-nav */}
      <nav
        aria-label="Mobile Portfolio Navigation"
        className="md:hidden border-t border-[#1e2c3d] px-3 py-1.5 flex items-center gap-4 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1.5 px-1 border-b-2 transition-colors ${
                isActive
                  ? 'text-[#f2b84b] border-[#f2b84b]'
                  : 'text-[#a9b8cc] border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
