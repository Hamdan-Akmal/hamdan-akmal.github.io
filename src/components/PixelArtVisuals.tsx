import React, { useState } from 'react';
import { MapLocation } from '../data/portfolioData';

export function PixelHeroSprite({ isMoving }: { isMoving: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`w-10 h-10 md:w-12 md:h-12 pixelated drop-shadow-[0_4px_2px_rgba(0,0,0,0.65)] ${
        isMoving ? 'animate-bounce' : ''
      }`}
      aria-hidden="true"
    >
      {/* Hood & Hair */}
      <rect x="5" y="1" width="6" height="2" fill="#2c6e49" />
      <rect x="4" y="2" width="8" height="3" fill="#388e5c" />
      <rect x="5" y="3" width="6" height="1" fill="#6b4226" />
      {/* Face */}
      <rect x="5" y="4" width="6" height="3" fill="#f7c89c" />
      <rect x="6" y="5" width="1" height="1" fill="#1b2632" />
      <rect x="9" y="5" width="1" height="1" fill="#1b2632" />
      {/* Headphones */}
      <rect x="3" y="4" width="2" height="3" fill="#d49b35" />
      <rect x="11" y="4" width="2" height="3" fill="#d49b35" />
      {/* Green Tunic */}
      <rect x="4" y="7" width="8" height="4" fill="#2c6e49" />
      <rect x="6" y="7" width="4" height="3" fill="#43aa6f" />
      {/* Belt */}
      <rect x="4" y="10" width="8" height="1" fill="#5c3a21" />
      <rect x="7" y="10" width="2" height="1" fill="#f2b84b" />
      {/* Boots */}
      <rect x="5" y="11" width="2" height="3" fill="#2b3c52" />
      <rect x="9" y="11" width="2" height="3" fill="#2b3c52" />
      <rect x="4" y="13" width="3" height="1" fill="#482c18" />
      <rect x="9" y="13" width="3" height="1" fill="#482c18" />
    </svg>
  );
}

export function LandmarkPixelIcon({ type }: { type: MapLocation['iconType'] }) {
  switch (type) {
    case 'camp':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="7" y="2" width="2" height="2" fill="#f2b84b" />
          <polygon points="8,3 2,12 14,12" fill="#388e5c" />
          <polygon points="8,6 5,12 11,12" fill="#162432" />
          <rect x="2" y="12" width="12" height="2" fill="#6b4226" />
        </svg>
      );
    case 'guild':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="3" y="3" width="10" height="2" fill="#d64545" />
          <rect x="4" y="5" width="8" height="7" fill="#c9bfa8" />
          <rect x="6" y="8" width="4" height="4" fill="#5c3a21" />
          <rect x="5" y="6" width="2" height="2" fill="#f2b84b" />
          <rect x="9" y="6" width="2" height="2" fill="#f2b84b" />
        </svg>
      );
    case 'academy':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="7" y="2" width="2" height="2" fill="#5eead4" />
          <rect x="5" y="4" width="6" height="4" fill="#2dd4bf" />
          <rect x="6" y="8" width="4" height="4" fill="#0f766e" />
          <rect x="4" y="12" width="8" height="2" fill="#486284" />
        </svg>
      );
    case 'vault':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="5" width="12" height="8" fill="#8b5a2b" />
          <rect x="2" y="5" width="12" height="2" fill="#d49b35" />
          <rect x="3" y="7" width="10" height="5" fill="#6b4226" />
          <rect x="7" y="7" width="2" height="3" fill="#f2b84b" />
        </svg>
      );
    case 'arena':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          {/* Crossed Pixel Swords */}
          <rect x="2" y="2" width="2" height="2" fill="#f8fafc" />
          <rect x="4" y="4" width="2" height="2" fill="#cbd5e1" />
          <rect x="6" y="6" width="2" height="2" fill="#cbd5e1" />
          <rect x="8" y="8" width="2" height="2" fill="#94a3b8" />
          <rect x="12" y="2" width="2" height="2" fill="#f8fafc" />
          <rect x="10" y="4" width="2" height="2" fill="#cbd5e1" />
          <rect x="8" y="6" width="2" height="2" fill="#cbd5e1" />
          <rect x="6" y="8" width="2" height="2" fill="#94a3b8" />
          <rect x="3" y="10" width="3" height="2" fill="#f2b84b" />
          <rect x="10" y="10" width="3" height="2" fill="#f2b84b" />
          <rect x="2" y="12" width="2" height="2" fill="#7c4a26" />
          <rect x="12" y="12" width="2" height="2" fill="#7c4a26" />
        </svg>
      );
    case 'post':
      return (
        <svg viewBox="0 0 16 16" className="w-6 h-6 pixelated" aria-hidden="true">
          <rect x="2" y="4" width="12" height="8" fill="#e8dfc8" />
          <rect x="3" y="5" width="10" height="1" fill="#9fb1c7" />
          <rect x="4" y="6" width="8" height="1" fill="#9fb1c7" />
          <rect x="7" y="7" width="2" height="2" fill="#d64545" />
        </svg>
      );
  }
}

export function PixelControllerSprite() {
  return (
    <svg
      viewBox="0 0 18 14"
      shapeRendering="crispEdges"
      className="w-11 h-9 pixelated drop-shadow-[0_3px_2px_rgba(0,0,0,0.75)]"
      aria-hidden="true"
    >
      {/* Top cord nub */}
      <rect x="8" y="0" width="2" height="1" fill="#94a3b8" />
      {/* Dark outline */}
      <rect x="2" y="1" width="14" height="1" fill="#0b1017" />
      <rect x="1" y="2" width="1" height="8" fill="#0b1017" />
      <rect x="16" y="2" width="1" height="8" fill="#0b1017" />
      <rect x="2" y="10" width="4" height="2" fill="#0b1017" />
      <rect x="12" y="10" width="4" height="2" fill="#0b1017" />
      <rect x="6" y="9" width="6" height="1" fill="#0b1017" />
      {/* Classic SNES-inspired Slate & Light Gray Shell */}
      <rect x="2" y="2" width="14" height="7" fill="#cbd5e1" />
      <rect x="2" y="9" width="4" height="2" fill="#94a3b8" />
      <rect x="12" y="9" width="4" height="2" fill="#94a3b8" />
      {/* Top highlight */}
      <rect x="3" y="2" width="12" height="1" fill="#f8fafc" />
      {/* Left D-Pad */}
      <rect x="4" y="4" width="1" height="3" fill="#1e293b" />
      <rect x="3" y="5" width="3" height="1" fill="#1e293b" />
      {/* Center Start/Select */}
      <rect x="7" y="6" width="2" height="1" fill="#475569" />
      <rect x="10" y="6" width="2" height="1" fill="#475569" />
      {/* Right Face Buttons (Gold & Emerald & Red) */}
      <rect x="13" y="3" width="1" height="1" fill="#5eead4" />
      <rect x="14" y="4" width="1" height="1" fill="#f2b84b" />
      <rect x="12" y="4" width="1" height="1" fill="#38b764" />
      <rect x="13" y="5" width="1" height="1" fill="#d64545" />
    </svg>
  );
}

export function ProjectSceneFallback({
  artId,
  title,
}: {
  artId: 'pixel-audio' | 'netcode-arena' | 'chronoshift' | 'skyforge' | 'echovoid' | 'voxelforge';
  title: string;
}) {
  if (artId === 'pixel-audio') {
    return (
      <div
        className="w-full h-full bg-[#101926] flex flex-col items-center justify-center p-4 relative overflow-hidden"
        aria-label={`${title} 16-bit audio synthesizer preview`}
      >
        <svg viewBox="0 0 160 100" className="w-full h-full max-h-56 pixelated">
          <rect width="160" height="100" fill="#0d1520" />
          {/* Grid lines */}
          <line x1="16" y1="20" x2="144" y2="20" stroke="#1e2d40" strokeWidth="1" />
          <line x1="16" y1="40" x2="144" y2="40" stroke="#1e2d40" strokeWidth="1" />
          <line x1="16" y1="60" x2="144" y2="60" stroke="#1e2d40" strokeWidth="1" />
          <line x1="16" y1="80" x2="144" y2="80" stroke="#1e2d40" strokeWidth="1" />
          {/* 16-bit Sequencer Note Blocks */}
          <rect x="20" y="34" width="14" height="6" fill="#f2b84b" />
          <rect x="38" y="24" width="14" height="6" fill="#f2b84b" />
          <rect x="56" y="44" width="18" height="6" fill="#38b764" />
          <rect x="80" y="30" width="12" height="6" fill="#5eead4" />
          <rect x="98" y="20" width="20" height="6" fill="#f2b84b" />
          <rect x="124" y="40" width="16" height="6" fill="#38b764" />
          {/* Bassline bars */}
          <rect x="20" y="68" width="22" height="8" fill="#486284" />
          <rect x="46" y="72" width="22" height="8" fill="#486284" />
          <rect x="74" y="64" width="22" height="8" fill="#5e81ac" />
          <rect x="102" y="70" width="38" height="8" fill="#486284" />
          {/* Playhead */}
          <rect x="78" y="12" width="2" height="76" fill="#ffe094" />
        </svg>
        <span className="font-pixel text-[11px] text-[#a9b8cc] mt-1">4-CHANNEL CHIPTUNE TRACKER</span>
      </div>
    );
  }

  if (artId === 'netcode-arena') {
    return (
      <div
        className="w-full h-full bg-[#101926] flex flex-col items-center justify-center p-4 relative overflow-hidden"
        aria-label={`${title} rollback netcode diagram`}
      >
        <svg viewBox="0 0 160 100" className="w-full h-full max-h-56 pixelated">
          <rect width="160" height="100" fill="#0d1520" />
          {/* Arena floor */}
          <rect x="16" y="74" width="128" height="6" fill="#32465e" />
          <rect x="16" y="80" width="128" height="12" fill="#1a2636" />
          {/* Fighter P1 */}
          <rect x="38" y="50" width="12" height="24" fill="#38b764" />
          <rect x="40" y="42" width="8" height="8" fill="#f7c89c" />
          <rect x="50" y="56" width="12" height="4" fill="#f2b84b" />
          {/* Hitbox & Rollback Frame Ghosts */}
          <rect x="64" y="52" width="16" height="14" fill="none" stroke="#f2b84b" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="92" y="50" width="12" height="24" fill="none" stroke="#5eead4" strokeWidth="1" strokeDasharray="2 2" />
          {/* Fighter P2 */}
          <rect x="106" y="50" width="12" height="24" fill="#d64545" />
          <rect x="108" y="42" width="8" height="8" fill="#f7c89c" />
          {/* Frame Timeline */}
          <rect x="24" y="18" width="14" height="10" fill="#2c6e49" />
          <rect x="42" y="18" width="14" height="10" fill="#2c6e49" />
          <rect x="60" y="18" width="14" height="10" fill="#f2b84b" />
          <rect x="78" y="18" width="14" height="10" fill="#f2b84b" />
          <rect x="96" y="18" width="14" height="10" fill="#38b764" />
          <rect x="114" y="18" width="14" height="10" fill="#38b764" />
        </svg>
        <span className="font-pixel text-[11px] text-[#a9b8cc] mt-1">60HZ DETERMINISTIC ROLLBACK</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#131c28] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 border-2 border-[#486284] bg-[#1a2636] flex items-center justify-center mb-3">
        <span className="font-pixel text-lg text-[#f2b84b]">16B</span>
      </div>
      <p className="font-pixel text-xs text-[#f4f0e6]">{title}</p>
    </div>
  );
}

export function ResilientPixelImage({
  src,
  alt,
  fallbackTitle,
  fallbackArtId,
  className = '',
}: {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackArtId?: 'pixel-audio' | 'netcode-arena' | 'chronoshift' | 'skyforge' | 'echovoid' | 'voxelforge';
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <ProjectSceneFallback
        artId={fallbackArtId || 'chronoshift'}
        title={fallbackTitle}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`pixelated ${className}`}
    />
  );
}
