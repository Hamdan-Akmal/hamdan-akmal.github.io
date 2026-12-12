import React, { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { SectionId, SKILL_TREE, SkillNode } from '../data/portfolioData';

interface SkillsViewProps {
  onNavigate: (section: SectionId) => void;
  onSelectSound: () => void;
}

const BRANCHES: SkillNode['branch'][] = [
  'Engines & Runtime',
  'Core Languages',
  'Rendering & Shaders',
  'Systems & Netcode',
];

export function SkillsView({ onNavigate, onSelectSound }: SkillsViewProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILL_TREE[0]);

  return (
    <section aria-label="Skills Tech Tree" className="space-y-6">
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
            Skills · Tech Tree
          </h1>
          <p className="text-sm text-[#a9b8cc] mt-1">
            Select any skill node to inspect experience, shipped titles, and tools.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Skill Branches Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BRANCHES.map((branch) => {
            const nodes = SKILL_TREE.filter((s) => s.branch === branch);
            return (
              <div key={branch} className="rpg-panel p-4 space-y-3">
                <h2 className="font-pixel text-xs text-[#f2b84b] border-b border-[#2b3c52] pb-2">
                  {branch}
                </h2>
                <div className="space-y-2.5">
                  {nodes.map((node) => {
                    const isSelected = selectedSkill.id === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          onSelectSound();
                          setSelectedSkill(node);
                        }}
                        className={`w-full rpg-slot p-3 text-left cursor-pointer ${
                          isSelected ? 'rpg-slot-active' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-[#f4f0e6]">
                            {node.name}
                          </span>
                          <span className="font-mono-tabular text-xs text-[#38b764] shrink-0">
                            {node.years}
                          </span>
                        </div>
                        <div className="text-xs text-[#a9b8cc] mt-1">
                          <span>{node.tier}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono-tabular">
                            {node.shippedCount} {node.shippedCount === 1 ? 'Title' : 'Titles'} Shipped
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Spellbook Inspector Pane */}
        <div className="lg:col-span-5 rpg-panel p-5 md:p-6 space-y-5">
          <div className="border-b border-[#2b3c52] pb-4">
            <div className="flex items-center gap-2 text-xs text-[#5eead4] font-pixel mb-1.5">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{selectedSkill.branch.toUpperCase()}</span>
            </div>
            <h2 className="font-pixel text-xl text-[#f4f0e6]">
              {selectedSkill.name}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rpg-panel-inner p-3">
              <div className="text-[11px] text-[#a9b8cc]">Proficiency</div>
              <div className="font-pixel text-xs text-[#f2b84b] mt-1">
                {selectedSkill.tier}
              </div>
            </div>
            <div className="rpg-panel-inner p-3">
              <div className="text-[11px] text-[#a9b8cc]">Experience</div>
              <div className="font-pixel text-xs text-[#f4f0e6] mt-1 font-mono-tabular">
                {selectedSkill.years}
              </div>
            </div>
            <div className="rpg-panel-inner p-3">
              <div className="text-[11px] text-[#a9b8cc]">Shipped</div>
              <div className="font-pixel text-xs text-[#38b764] mt-1 font-mono-tabular">
                {selectedSkill.shippedCount} Games
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-pixel text-xs text-[#f2b84b]">PRACTICAL APPLICATION</h3>
            <p className="text-sm md:text-base text-[#d5deea] leading-relaxed">
              {selectedSkill.description}
            </p>
          </div>

          <div className="rpg-panel-inner p-4 space-y-2">
            <h3 className="font-pixel text-xs text-[#a9b8cc]">CORE TOOLING</h3>
            <p className="text-sm text-[#f4f0e6]">
              {selectedSkill.tools.join(' · ')}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('inventory')}
              className="rpg-btn-secondary w-full py-2.5 text-xs font-pixel cursor-pointer"
            >
              See Shipped Games in Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
