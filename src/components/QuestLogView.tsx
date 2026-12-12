import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Download, Printer, ScrollText } from 'lucide-react';
import { HERO_PROFILE, QUEST_LOG, QuestEntry, SectionId } from '../data/portfolioData';

interface QuestLogViewProps {
  onNavigate: (section: SectionId) => void;
  onSelectSound: () => void;
  onCursorSound: () => void;
}

type QuestFilter = 'All' | 'Main' | 'Side';

export function QuestLogView({
  onNavigate,
  onSelectSound,
  onCursorSound,
}: QuestLogViewProps) {
  const [filter, setFilter] = useState<QuestFilter>('All');
  const [selectedQuestId, setSelectedQuestId] = useState<string>(QUEST_LOG[0].id);

  const visibleQuests =
    filter === 'All' ? QUEST_LOG : QUEST_LOG.filter((q) => q.type === filter);

  const selectedQuest: QuestEntry =
    visibleQuests.find((q) => q.id === selectedQuestId) || visibleQuests[0] || QUEST_LOG[0];

  const handleDownloadResume = () => {
    onSelectSound();
    const lines = [
      `${HERO_PROFILE.name} — ${HERO_PROFILE.title}`,
      `${HERO_PROFILE.location} | ${HERO_PROFILE.email}`,
      '',
      'SUMMARY',
      HERO_PROFILE.bio,
      '',
      'EXPERIENCE & SIDE QUESTS',
      ...QUEST_LOG.flatMap((q) => [
        `[${q.type} Quest · ${q.status}] ${q.title} — ${q.guild} (${q.period})`,
        `Location: ${q.location}`,
        q.summary,
        ...q.objectives.map((o) => `  * ${o}`),
        `Skills: ${q.lootSkills.join(', ')}`,
        '',
      ]),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hamdan_Akmal_Game_Dev_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="Resume Quest Log" className="space-y-6">
      {/* Header & Controls */}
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
            Resume · Quest Log
          </h1>
          <p className="text-sm text-[#a9b8cc] mt-1">
            Work history, shipped games, education, and game jam quests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadResume}
            className="rpg-btn-primary px-4 py-2 text-xs font-pixel flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Download Resume</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rpg-btn-secondary px-4 py-2 text-xs font-pixel flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Filter Segmented Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter quests by type"
          className="flex items-center gap-1.5 p-1.5 bg-[#0b1017] border-2 border-[#2b3c52]"
        >
          {(['All', 'Main', 'Side'] as QuestFilter[]).map((tab) => {
            const active = filter === tab;
            const label =
              tab === 'All' ? 'All Quests' : tab === 'Main' ? 'Main Story (Work)' : 'Side Quests (Jams & Edu)';
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  onCursorSound();
                  setFilter(tab);
                }}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#f2b84b] text-[#0e141b] font-semibold'
                    : 'text-[#a9b8cc] hover:text-[#f4f0e6] hover:bg-[#161f2c]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono-tabular text-[#a9b8cc]">
          {QUEST_LOG.filter((q) => q.status === 'Completed').length} Completed ·{' '}
          {QUEST_LOG.filter((q) => q.status === 'Active').length} Active
        </span>
      </div>

      {/* Two-Column Quest Journal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Quest List */}
        <div className="lg:col-span-5 rpg-panel p-4 space-y-2.5">
          {visibleQuests.map((quest) => {
            const isSelected = selectedQuest.id === quest.id;
            return (
              <button
                key={quest.id}
                type="button"
                onClick={() => {
                  onSelectSound();
                  setSelectedQuestId(quest.id);
                }}
                className={`w-full rpg-slot p-3.5 text-left cursor-pointer ${
                  isSelected ? 'rpg-slot-active' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span className="font-pixel text-[11px] text-[#f2b84b]">
                    {quest.type === 'Main' ? 'Main Quest' : 'Side Quest'}
                  </span>
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      quest.status === 'Active' ? 'text-[#38b764]' : 'text-[#a9b8cc]'
                    }`}
                  >
                    {quest.status}
                  </span>
                </div>
                <div className="font-semibold text-sm text-[#f4f0e6]">
                  {quest.title}
                </div>
                <div className="text-xs text-[#a9b8cc] mt-1">
                  <span>{quest.guild}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-tabular">{quest.period}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quest Briefing Detail Pane */}
        <div className="lg:col-span-7 rpg-panel p-5 md:p-7 space-y-6">
          <div className="border-b border-[#2b3c52] pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#a9b8cc] mb-2">
              <ScrollText className="w-4 h-4 text-[#f2b84b] shrink-0" aria-hidden="true" />
              <span className="font-pixel text-[#f2b84b]">
                {selectedQuest.type === 'Main' ? 'MAIN CAMPAIGN' : 'SIDE QUEST'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{selectedQuest.period}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedQuest.location}</span>
            </div>

            <h2 className="font-pixel text-xl md:text-2xl text-[#f4f0e6]">
              {selectedQuest.title}
            </h2>
            <p className="text-sm font-medium text-[#d5deea] mt-1">
              Guild / Studio: {selectedQuest.guild}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-pixel text-xs text-[#f2b84b]">MISSION BRIEFING</h3>
            <p className="text-sm md:text-base text-[#d5deea] leading-relaxed">
              {selectedQuest.summary}
            </p>
          </div>

          <div className="rpg-panel-inner p-4 space-y-3">
            <h3 className="font-pixel text-xs text-[#38b764]">
              OBJECTIVES & IMPACT
            </h3>
            <ul className="space-y-3">
              {selectedQuest.objectives.map((obj) => (
                <li key={obj} className="text-sm text-[#f4f0e6] flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#38b764] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-[#2b3c52]">
            <h3 className="font-pixel text-xs text-[#a9b8cc] mb-1.5">
              SKILLS & LOOT ACQUIRED
            </h3>
            <p className="text-sm text-[#f4f0e6]">
              {selectedQuest.lootSkills.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
