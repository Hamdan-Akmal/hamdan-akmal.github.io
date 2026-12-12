/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ChiptuneTrack, chiptuneSynth } from './audio/chiptuneSynth';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { InventoryView } from './components/InventoryView';
import { QuestLogView } from './components/QuestLogView';
import { SkillsView } from './components/SkillsView';
import { SwordCursor } from './components/SwordCursor';
import { TopNav } from './components/TopNav';
import { WorldMapView } from './components/WorldMapView';
import { HERO_PROFILE, INVENTORY_PROJECTS, SectionId } from './data/portfolioData';

const STORAGE_VISITED_KEY = 'rv_rpg_visited_locations';
const STORAGE_EQUIPPED_KEY = 'rv_rpg_equipped_projects';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('map');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<ChiptuneTrack>('overworld');
  const [volume, setVolume] = useState(0.28);

  const [visitedLocations, setVisitedLocations] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_VISITED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [equippedIds, setEquippedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_EQUIPPED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [INVENTORY_PROJECTS[0].id];
    } catch {
      return [INVENTORY_PROJECTS[0].id];
    }
  });

  useEffect(() => {
    return () => {
      chiptuneSynth.stopMusic();
    };
  }, []);

  const markLocationVisited = useCallback((locId: string) => {
    setVisitedLocations((prev) => {
      if (prev.includes(locId)) return prev;
      const updated = [...prev, locId];
      try {
        localStorage.setItem(STORAGE_VISITED_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }, []);

  const handleNavigate = useCallback(
    (section: SectionId) => {
      chiptuneSynth.playSelectSfx(musicPlaying);
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (section !== 'map') {
        markLocationVisited(section);
      }
    },
    [musicPlaying, markLocationVisited]
  );

  const handleToggleMusic = useCallback(() => {
    const nextState = chiptuneSynth.toggleMusic();
    setMusicPlaying(nextState);
    if (nextState) {
      chiptuneSynth.playSelectSfx(true);
    }
  }, []);

  const handleChangeTrack = useCallback(
    (track: ChiptuneTrack) => {
      setCurrentTrack(track);
      chiptuneSynth.setTrack(track);
      if (!musicPlaying) {
        chiptuneSynth.startMusic();
        setMusicPlaying(true);
      }
      chiptuneSynth.playSelectSfx(true);
    },
    [musicPlaying]
  );

  const handleChangeVolume = useCallback((nextVol: number) => {
    setVolume(nextVol);
    chiptuneSynth.setVolume(nextVol);
  }, []);

  const handleToggleEquip = useCallback((projectId: string) => {
    setEquippedIds((prev) => {
      let next: string[];
      if (prev.includes(projectId)) {
        next = prev.filter((id) => id !== projectId);
      } else {
        // Max 2 equipped slots in loadout
        next = prev.length >= 2 ? [prev[1], projectId] : [...prev, projectId];
      }
      try {
        localStorage.setItem(STORAGE_EQUIPPED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const playSelectSound = useCallback(() => {
    chiptuneSynth.playSelectSfx(musicPlaying);
  }, [musicPlaying]);

  const playCursorSound = useCallback(() => {
    chiptuneSynth.playCursorSfx(musicPlaying);
  }, [musicPlaying]);

  const playStepSound = useCallback(() => {
    chiptuneSynth.playStepSfx(musicPlaying);
  }, [musicPlaying]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0e141b] text-[#f4f0e6]">
      <SwordCursor />
      <TopNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 md:py-8">
        {activeSection === 'map' && (
          <WorldMapView
            onSelectSection={(sec) => handleNavigate(sec)}
            onLocationVisited={markLocationVisited}
            visitedLocations={visitedLocations}
            musicPlaying={musicPlaying}
            currentTrack={currentTrack}
            volume={volume}
            onToggleMusic={handleToggleMusic}
            onChangeTrack={handleChangeTrack}
            onChangeVolume={handleChangeVolume}
            onLocationFocus={playCursorSound}
            onHeroStep={playStepSound}
          />
        )}

        {activeSection === 'about' && <AboutView onNavigate={handleNavigate} />}

        {activeSection === 'inventory' && (
          <InventoryView
            onNavigate={handleNavigate}
            equippedIds={equippedIds}
            onToggleEquip={handleToggleEquip}
            onSelectSound={playSelectSound}
          />
        )}

        {activeSection === 'quests' && (
          <QuestLogView
            onNavigate={handleNavigate}
            onSelectSound={playSelectSound}
            onCursorSound={playCursorSound}
          />
        )}

        {activeSection === 'skills' && (
          <SkillsView
            onNavigate={handleNavigate}
            onSelectSound={playSelectSound}
          />
        )}

        {activeSection === 'contact' && (
          <ContactView
            onNavigate={handleNavigate}
            onSelectSound={playSelectSound}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#1e2c3d] bg-[#0b1017] py-5">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a9b8cc]">
          <span>
            © 2026 {HERO_PROFILE.name} · {HERO_PROFILE.title}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('map')}
              className="hover:text-[#f2b84b] transition-colors cursor-pointer"
            >
              World Map
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('inventory')}
              className="hover:text-[#f2b84b] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quests')}
              className="hover:text-[#f2b84b] transition-colors cursor-pointer"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="hover:text-[#f2b84b] transition-colors cursor-pointer"
            >
              Contact Me
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
