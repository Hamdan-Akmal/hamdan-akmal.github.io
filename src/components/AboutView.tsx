import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Backpack, ScrollText } from 'lucide-react';
import { HERO_PROFILE, SectionId } from '../data/portfolioData';

interface AboutViewProps {
  onNavigate: (section: SectionId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section aria-label="Hero Camp Character Sheet" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="text-xs font-pixel text-[#a9b8cc] hover:text-[#f2b84b] flex items-center gap-1.5 mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to World Map</span>
          </button>
          <h1 className="font-pixel text-2xl md:text-3xl text-[#f4f0e6]">
            Hero’s Camp · Character Sheet
          </h1>
        </div>
        <div className="text-xs text-[#a9b8cc]">
          <span>{HERO_PROFILE.location}</span>
          <span aria-hidden="true"> · </span>
          <span className="text-[#38b764] font-medium">{HERO_PROFILE.availability}</span>
        </div>
      </div>

      {/* Main Character Card */}
      <div className="rpg-panel p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 16-Bit Character Portrait */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="rpg-panel-inner p-2 aspect-square w-full max-w-[340px] mx-auto lg:max-w-none overflow-hidden">
            {!portraitFailed ? (
              <img
                src={HERO_PROFILE.portraitUrl}
                alt={`16-bit pixel art portrait of ${HERO_PROFILE.name}`}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover pixelated"
              />
            ) : (
              <div className="w-full h-full bg-[#131d2a] flex flex-col items-center justify-center p-6 text-center">
                <span className="font-pixel text-3xl text-[#f2b84b] mb-2">HA</span>
                <span className="font-pixel text-xs text-[#a9b8cc]">16-BIT PORTRAIT</span>
              </div>
            )}
          </div>
          <div className="mt-4 rpg-panel-inner p-3.5 text-xs space-y-1.5">
            <div className="flex justify-between gap-2">
              <span className="text-[#a9b8cc]">Class</span>
              <span className="font-pixel text-[#f4f0e6]">Game Developer</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#a9b8cc]">Party Role</span>
              <span className="text-[#f4f0e6]">GameLogic</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#a9b8cc]">Target Platforms</span>
              <span className="text-[#f4f0e6]">PC and Mobile</span>
            </div>
          </div>
        </div>

        {/* Right: Bio, Philosophy & Action Links */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-pixel text-[#f2b84b] mb-1">
                CHARACTER BIOGRAPHY
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#f4f0e6]">
                {HERO_PROFILE.name} — {HERO_PROFILE.title}
              </h2>
            </div>

            <p className="text-base text-[#d5deea] leading-relaxed max-w-2xl">
              {HERO_PROFILE.bio}
            </p>

            <div className="border-t border-[#2b3c52] pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-pixel text-xs text-[#f2b84b] mb-2">
                  GAMEPLAY FEEL FIRST
                </h3>
                <p className="text-sm text-[#a9b8cc] leading-relaxed">
                  Great mechanics live in single-frame details: input buffering, coyote time, readable enemy telegraphs, and responsive controls on both PC and Mobile.
                </p>
              </div>
              <div>
                <h3 className="font-pixel text-xs text-[#f2b84b] mb-2">
                  CLEAN GAME LOGIC
                </h3>
                <p className="text-sm text-[#a9b8cc] leading-relaxed">
                  I build modular state machines, inventory loops, and reusable quest systems so games remain fast, bug-free, and easy to expand.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('inventory')}
              className="rpg-btn-primary px-5 py-2.5 font-pixel text-xs flex items-center gap-2 cursor-pointer"
            >
              <Backpack className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Projects Inventory</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quests')}
              className="rpg-btn-secondary px-5 py-2.5 font-pixel text-xs flex items-center gap-2 cursor-pointer"
            >
              <ScrollText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open Resume Quest Log</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Core Attribute Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {HERO_PROFILE.coreAttributes.map((attr) => (
          <div key={attr.label} className="rpg-panel p-4">
            <div className="text-xs text-[#a9b8cc]">{attr.label}</div>
            <div className="font-pixel text-xl text-[#f2b84b] mt-1 font-mono-tabular">
              {attr.value}
            </div>
            <div className="text-xs text-[#d5deea] mt-1">{attr.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
