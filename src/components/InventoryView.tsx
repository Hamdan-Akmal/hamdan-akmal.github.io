import React, { useState } from 'react';
import { ArrowLeft, Check, ExternalLink, Shield, Sparkles, X } from 'lucide-react';
import {
  HERO_PROFILE,
  INVENTORY_PROJECTS,
  InventoryProject,
  RarityTier,
  SectionId,
} from '../data/portfolioData';
import { ResilientPixelImage } from './PixelArtVisuals';

interface InventoryViewProps {
  onNavigate: (section: SectionId) => void;
  equippedIds: string[];
  onToggleEquip: (projectId: string) => void;
  onSelectSound: () => void;
}

const RARITY_STYLES: Record<RarityTier, { text: string; label: string }> = {
  Legendary: {
    text: 'text-[#f2b84b]',
    label: 'Featured Release',
  },
  Epic: {
    text: 'text-[#5eead4]',
    label: 'Arcade & Platformer',
  },
  Rare: {
    text: 'text-[#7dd3fc]',
    label: 'Horror & Action',
  },
};

export function InventoryView({
  onNavigate,
  equippedIds,
  onToggleEquip,
  onSelectSound,
}: InventoryViewProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(INVENTORY_PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<InventoryProject | null>(null);

  const selectedProject =
    INVENTORY_PROJECTS.find((p) => p.id === selectedProjectId) || INVENTORY_PROJECTS[0];

  const isEquipped = equippedIds.includes(selectedProject.id);

  return (
    <section aria-label="Projects Inventory Bag" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
            Projects · Games Inventory
          </h1>
          <p className="text-sm text-[#a9b8cc] mt-1">
            All 6 published games ordered from latest to first release ({equippedIds.length}/2 equipped).
          </p>
        </div>

        <a
          href={HERO_PROFILE.itchProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rpg-btn-secondary px-4 py-2 text-xs font-pixel inline-flex items-center gap-2 shrink-0 self-start md:self-auto"
        >
          <span>View All on Itch.io</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Two-Pane RPG Inventory Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Interactive RPG Bag Slots */}
        <div className="lg:col-span-5 rpg-panel p-4 md:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#a9b8cc] border-b border-[#2b3c52] pb-2.5">
            <span className="font-pixel text-[#f4f0e6]">GAMES BAG</span>
            <span className="font-mono-tabular">
              {INVENTORY_PROJECTS.length} Published Games
            </span>
          </div>

          <div className="space-y-2.5">
            {INVENTORY_PROJECTS.map((project) => {
              const isSelected = selectedProject.id === project.id;
              const itemEquipped = equippedIds.includes(project.id);
              const rarity = RARITY_STYLES[project.rarity];

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onSelectSound();
                    setSelectedProjectId(project.id);
                  }}
                  className={`w-full rpg-slot p-2.5 text-left flex items-center gap-3 cursor-pointer ${
                    isSelected ? 'rpg-slot-active' : ''
                  }`}
                >
                  <div className="w-20 aspect-[4/3] shrink-0 bg-[#0a0f16] border border-[#243347] overflow-hidden">
                    <ResilientPixelImage
                      src={project.imageUrl}
                      alt={project.name}
                      fallbackTitle={project.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular">
                      <span className={rarity.text}>{project.releaseOrder}</span>
                      {itemEquipped && (
                        <span className="text-[#f2b84b]">Equipped</span>
                      )}
                    </div>
                    <div className="font-pixel text-xs text-[#f4f0e6] mt-0.5 truncate">
                      {project.name}
                    </div>
                    <div className="text-xs text-[#a9b8cc] mt-0.5 truncate">
                      {project.genre} · {project.platform}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Pane: Game Lore & Inspector */}
        <div className="lg:col-span-7 rpg-panel p-5 md:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2b3c52] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#a9b8cc] mb-1.5">
                <span className={`font-pixel ${RARITY_STYLES[selectedProject.rarity].text}`}>
                  {selectedProject.releaseOrder}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.genre}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.platform}</span>
              </div>
              <h2 className="font-pixel text-xl md:text-2xl text-[#f4f0e6]">
                {selectedProject.name}
              </h2>
              <p className="text-sm text-[#a9b8cc] mt-1">
                {selectedProject.role}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectSound();
                onToggleEquip(selectedProject.id);
              }}
              className={`px-4 py-2 text-xs font-pixel flex items-center gap-2 shrink-0 cursor-pointer ${
                isEquipped ? 'rpg-btn-primary' : 'rpg-btn-secondary'
              }`}
            >
              {isEquipped ? (
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isEquipped ? 'Equipped' : 'Equip Loadout'}</span>
            </button>
          </div>

          <div className="rpg-panel-inner p-2">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0a0f16]">
              <ResilientPixelImage
                src={selectedProject.imageUrl}
                alt={`Pixel art cover for ${selectedProject.name}`}
                fallbackTitle={selectedProject.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {selectedProject.stats.map((stat) => (
              <div key={stat.label} className="rpg-panel-inner p-3">
                <div className="text-[11px] text-[#a9b8cc]">{stat.label}</div>
                <div className="font-pixel text-xs md:text-sm text-[#f2b84b] mt-1 font-mono-tabular">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <p className="text-sm md:text-base text-[#d5deea] leading-relaxed">
              {selectedProject.summary}
            </p>
            <div className="text-xs text-[#a9b8cc]">
              <span className="font-semibold text-[#f4f0e6]">Key Systems: </span>
              {selectedProject.stack.join(' · ')}
            </div>
            <ul className="space-y-2 pt-1">
              {selectedProject.highlights.map((item) => (
                <li key={item} className="text-sm text-[#d5deea] flex items-start gap-2.5">
                  <span className="font-pixel text-[#38b764] text-xs mt-1 shrink-0" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-[#2b3c52] flex flex-wrap items-center gap-3">
            <a
              href={selectedProject.itchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onSelectSound}
              className="rpg-btn-primary px-4 py-2 text-xs font-pixel inline-flex items-center gap-2"
            >
              <span>Play on Itch.io</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                onSelectSound();
                setModalProject(selectedProject);
              }}
              className="rpg-btn-secondary px-4 py-2 text-xs font-pixel flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Inspect Game Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* Game Details Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          className="fixed inset-0 z-50 bg-[#080c11]/85 flex items-center justify-center p-4"
        >
          <div className="rpg-panel max-w-2xl w-full p-5 md:p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-[#2b3c52] pb-3">
              <div>
                <p className="font-pixel text-xs text-[#f2b84b]">
                  {modalProject.releaseOrder.toUpperCase()} · {modalProject.genre.toUpperCase()}
                </p>
                <h3 id="spec-modal-title" className="font-pixel text-xl text-[#f4f0e6] mt-1">
                  {modalProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close game details modal"
                className="rpg-btn-secondary p-2 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rpg-panel-inner p-4 space-y-2.5 text-sm text-[#d5deea]">
              <p>
                <strong className="text-[#f4f0e6]">Role:</strong> {modalProject.role}
              </p>
              <p>
                <strong className="text-[#f4f0e6]">Platform:</strong> {modalProject.platform}
              </p>
              <p>
                <strong className="text-[#f4f0e6]">Key Systems:</strong> {modalProject.stack.join(' · ')}
              </p>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-pixel text-xs text-[#f2b84b]">GAMEPLAY & LOGIC HIGHLIGHTS</h4>
              <ul className="space-y-2">
                {modalProject.highlights.map((line) => (
                  <li key={line} className="text-sm text-[#d5deea] flex items-start gap-2">
                    <span className="font-pixel text-xs text-[#38b764] mt-0.5">&gt;</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2b3c52]">
              <a
                href={modalProject.itchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rpg-btn-primary px-4 py-2 text-xs font-pixel inline-flex items-center gap-1.5"
              >
                <span>Open Game on Itch.io</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setModalProject(null);
                  onNavigate('contact');
                }}
                className="rpg-btn-secondary px-4 py-2 text-xs font-pixel cursor-pointer"
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
