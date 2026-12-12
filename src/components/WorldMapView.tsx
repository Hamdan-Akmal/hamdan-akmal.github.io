import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, Music, Volume2 } from 'lucide-react';
import { ChiptuneTrack } from '../audio/chiptuneSynth';
import {
  HERO_PROFILE,
  MAP_LOCATIONS,
  MapLocation,
  SectionId,
} from '../data/portfolioData';
import { LandmarkPixelIcon, PixelHeroSprite } from './PixelArtVisuals';
import { PracticeArenaModal } from './PracticeArenaModal';

interface WorldMapViewProps {
  onSelectSection: (section: Exclude<SectionId, 'map'>) => void;
  onLocationVisited: (locId: string) => void;
  visitedLocations: string[];
  musicPlaying: boolean;
  currentTrack: ChiptuneTrack;
  volume: number;
  onToggleMusic: () => void;
  onChangeTrack: (track: ChiptuneTrack) => void;
  onChangeVolume: (vol: number) => void;
  onLocationFocus: () => void;
  onHeroStep: () => void;
}

export function WorldMapView({
  onSelectSection,
  onLocationVisited,
  visitedLocations,
  musicPlaying,
  currentTrack,
  volume,
  onToggleMusic,
  onChangeTrack,
  onChangeVolume,
  onLocationFocus,
  onHeroStep,
}: WorldMapViewProps) {
  const [selectedLoc, setSelectedLoc] = useState<MapLocation>(MAP_LOCATIONS[0]);
  const [heroPos, setHeroPos] = useState<{ x: number; y: number }>({
    x: MAP_LOCATIONS[0].x,
    y: MAP_LOCATIONS[0].y,
  });
  const [isMoving, setIsMoving] = useState(false);
  const [mapImageFailed, setMapImageFailed] = useState(false);
  const [arenaOpen, setArenaOpen] = useState(false);

  const openLocation = (locId: MapLocation['id']) => {
    if (locId === 'arena') {
      onLocationVisited('arena');
      setArenaOpen(true);
      return;
    }
    onSelectSection(locId);
  };

  const handleMarkerClick = (loc: MapLocation) => {
    if (selectedLoc.id === loc.id) {
      openLocation(loc.id);
      return;
    }
    onLocationFocus();
    onHeroStep();
    setSelectedLoc(loc);
    setIsMoving(true);
    setHeroPos({ x: loc.x, y: loc.y });
  };

  useEffect(() => {
    if (!isMoving) return;
    const timer = window.setTimeout(() => setIsMoving(false), 550);
    return () => window.clearTimeout(timer);
  }, [isMoving, heroPos]);

  useEffect(() => {
    if (arenaOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const idx = MAP_LOCATIONS.findIndex((l) => l.id === selectedLoc.id);
        const next = MAP_LOCATIONS[(idx + 1) % MAP_LOCATIONS.length];
        onLocationFocus();
        onHeroStep();
        setSelectedLoc(next);
        setIsMoving(true);
        setHeroPos({ x: next.x, y: next.y });
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const idx = MAP_LOCATIONS.findIndex((l) => l.id === selectedLoc.id);
        const prev = MAP_LOCATIONS[(idx - 1 + MAP_LOCATIONS.length) % MAP_LOCATIONS.length];
        onLocationFocus();
        onHeroStep();
        setSelectedLoc(prev);
        setIsMoving(true);
        setHeroPos({ x: prev.x, y: prev.y });
      } else if (e.key === 'Enter' && !arenaOpen && document.activeElement === document.body) {
        openLocation(selectedLoc.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedLoc, arenaOpen, onLocationFocus, onHeroStep]);

  return (
    <section aria-label="16-Bit RPG Overworld Map" className="space-y-6">
      {/* Compact Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-pixel text-[#f2b84b] mb-2">
            WORLD MAP · {HERO_PROFILE.title.toUpperCase()}
          </p>
          <h1 className="font-pixel text-2xl md:text-3xl text-[#f4f0e6] leading-tight text-balance">
            {HERO_PROFILE.name}
          </h1>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-[#a9b8cc] font-mono-tabular">
          <Compass className="w-4 h-4 text-[#38b764] shrink-0" aria-hidden="true" />
          <span>
            Explored: {visitedLocations.length}/{MAP_LOCATIONS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>Click a location to travel</span>
        </div>
      </div>

      {/* Main 16-Bit RPG Overworld Map Frame */}
      <div className="rpg-panel p-2 md:p-3">
        <div className="relative w-full aspect-[16/9] min-h-[340px] bg-[#193d2b] overflow-hidden border-2 border-[#0b1017]">
          {!mapImageFailed ? (
            <img
              src={HERO_PROFILE.overworldMapUrl}
              alt="16-bit RPG overworld map showing Hero's Camp, Resume, Skills, Projects, and Contact Me locations"
              referrerPolicy="no-referrer"
              onError={() => setMapImageFailed(true)}
              className="w-full h-full object-cover pixelated select-none"
            />
          ) : (
            <div className="w-full h-full bg-[#245c38] relative">
              <svg viewBox="0 0 1600 900" className="w-full h-full" aria-hidden="true">
                <rect width="1600" height="900" fill="#2c6e49" />
                <path
                  d="M280 390 Q 450 560 570 650 T 1000 410 T 1400 380"
                  stroke="#b58d58"
                  strokeWidth="26"
                  fill="none"
                />
                <path
                  d="M840 175 L 620 420 L 570 650"
                  stroke="#b58d58"
                  strokeWidth="22"
                  fill="none"
                />
                <path
                  d="M720 0 Q 650 320 710 560 T 680 900"
                  stroke="#1f64a3"
                  strokeWidth="75"
                  fill="none"
                />
              </svg>
            </div>
          )}

          <div className="absolute inset-0 rpg-scanlines" aria-hidden="true" />
          <div
            className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(8,12,17,0.55)]"
            aria-hidden="true"
          />

          {/* Dotted RPG Path */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <polyline
              points={`${MAP_LOCATIONS[0].x},${MAP_LOCATIONS[0].y} ${MAP_LOCATIONS[1].x},${MAP_LOCATIONS[1].y} ${MAP_LOCATIONS[2].x},${MAP_LOCATIONS[2].y} ${MAP_LOCATIONS[3].x},${MAP_LOCATIONS[3].y}`}
              fill="none"
              stroke="rgba(255, 244, 214, 0.42)"
              strokeWidth="0.45"
              strokeDasharray="1.2 1.2"
            />
            <line
              x1={MAP_LOCATIONS[4].x}
              y1={MAP_LOCATIONS[4].y}
              x2={MAP_LOCATIONS[2].x}
              y2={MAP_LOCATIONS[2].y}
              stroke="rgba(255, 244, 214, 0.42)"
              strokeWidth="0.45"
              strokeDasharray="1.2 1.2"
            />
            <line
              x1={MAP_LOCATIONS[5].x}
              y1={MAP_LOCATIONS[5].y}
              x2={MAP_LOCATIONS[2].x}
              y2={MAP_LOCATIONS[2].y}
              stroke="rgba(255, 244, 214, 0.42)"
              strokeWidth="0.45"
              strokeDasharray="1.2 1.2"
            />
          </svg>

          {/* Clickable RPG Landmarks */}
          {MAP_LOCATIONS.map((loc) => {
            const isSelected = selectedLoc.id === loc.id;
            const isVisited = visitedLocations.includes(loc.id);

            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleMarkerClick(loc)}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                aria-label={`${loc.name}: ${loc.subtitle}. ${
                  isSelected ? 'Press again to open.' : 'Click to travel here.'
                }`}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe094] z-20 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center"
              >
                <div
                  className={`p-1.5 border-2 transition-transform duration-150 ${
                    isSelected
                      ? 'bg-[#161f2c] border-[#f2b84b] scale-110 shadow-[0_4px_0_#080c11]'
                      : 'bg-[#161f2c]/95 border-[#6b89af] group-hover:border-[#ffe094] group-hover:-translate-y-0.5 shadow-[0_3px_0_#080c11]'
                  }`}
                >
                  <LandmarkPixelIcon type={loc.iconType} />
                </div>

                <div
                  className={`mt-1.5 px-2 py-0.5 border text-center whitespace-nowrap shadow-[0_2px_0_rgba(8,12,17,0.9)] transition-colors ${
                    isSelected
                      ? 'bg-[#f2b84b] text-[#0e141b] border-[#ffe094]'
                      : 'bg-[#0e141b]/95 text-[#f4f0e6] border-[#3a4f6b] group-hover:border-[#f2b84b]'
                  }`}
                >
                  <span className="font-pixel text-[10px] md:text-[11px] block leading-tight">
                    {loc.name}
                    {isVisited && !isSelected ? ' ✓' : ''}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Animated Walking Pixel Hero Sprite */}
          <div
            style={{
              left: `${heroPos.x}%`,
              top: `${heroPos.y}%`,
              transition:
                'left 500ms cubic-bezier(0.22, 1, 0.36, 1), top 500ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute -translate-x-1/2 -translate-y-[115%] pointer-events-none z-30"
            aria-hidden="true"
          >
            <PixelHeroSprite isMoving={isMoving} />
          </div>
        </div>

        {/* RPG Dialogue Box */}
        <div className="mt-3 rpg-panel-inner p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#a9b8cc]">
              <span className="font-pixel text-[#f2b84b]">{selectedLoc.name}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedLoc.subtitle}</span>
            </div>
            <p className="text-sm md:text-base text-[#f4f0e6] leading-relaxed">
              “{selectedLoc.npcQuote}”
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openLocation(selectedLoc.id)}
              className="rpg-btn-primary px-5 py-2.5 font-pixel text-xs md:text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Enter {selectedLoc.name}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Simple Ambient Chiptune Bar */}
      <div className="rpg-panel p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Music className="w-4 h-4 text-[#f2b84b] shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-pixel text-xs md:text-sm text-[#f4f0e6]">
              Ambient Chiptune Soundtrack
            </h2>
            <p className="text-xs text-[#a9b8cc] mt-0.5">
              {musicPlaying
                ? `Playing: ${currentTrack === 'overworld' ? 'Overworld Breeze' : 'Tavern Hearth'}`
                : 'Music is paused — press Play or use the top bar toggle.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChangeTrack('overworld')}
              className={`px-3 py-1.5 text-xs font-medium border-2 cursor-pointer transition-colors ${
                currentTrack === 'overworld'
                  ? 'bg-[#1c2838] border-[#f2b84b] text-[#f4f0e6]'
                  : 'bg-[#101722] border-[#2b3c52] text-[#a9b8cc] hover:text-[#f4f0e6]'
              }`}
            >
              Overworld Breeze
            </button>
            <button
              type="button"
              onClick={() => onChangeTrack('tavern')}
              className={`px-3 py-1.5 text-xs font-medium border-2 cursor-pointer transition-colors ${
                currentTrack === 'tavern'
                  ? 'bg-[#1c2838] border-[#f2b84b] text-[#f4f0e6]'
                  : 'bg-[#101722] border-[#2b3c52] text-[#a9b8cc] hover:text-[#f4f0e6]'
              }`}
            >
              Tavern Hearth
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            className="rpg-btn-secondary px-3.5 py-1.5 text-xs font-pixel shrink-0 cursor-pointer"
          >
            {musicPlaying ? 'Pause' : 'Play'}
          </button>

          <div className="flex items-center gap-2 w-28">
            <Volume2 className="w-4 h-4 text-[#a9b8cc] shrink-0" aria-hidden="true" />
            <input
              type="range"
              min="0"
              max="0.6"
              step="0.02"
              value={volume}
              aria-label="Background music volume"
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              className="w-full accent-[#f2b84b] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Practice Arena Popup Modal (World Map Only) */}
      <PracticeArenaModal isOpen={arenaOpen} onClose={() => setArenaOpen(false)} />
    </section>
  );
}
