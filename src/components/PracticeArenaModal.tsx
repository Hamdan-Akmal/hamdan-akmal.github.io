import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Trophy, Volume2, VolumeX, X } from 'lucide-react';
import { chiptuneSynth } from '../audio/chiptuneSynth';
import { PixelControllerSprite } from './PixelArtVisuals';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface BookColumn {
  id: number;
  x: number;
  gapTop: number;
  gapHeight: number;
  scored: boolean;
  seed: number;
}

interface PuffParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ScorePopup {
  id: number;
  x: number;
  y: number;
  text: string;
  life: number;
}

interface PracticeArenaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LOGICAL_W = 640;
const LOGICAL_H = 380;
const GROUND_H = 24;
const PLAYER_X = 140;
const PLAYER_W = 44;
const PLAYER_H = 36;
const HITBOX_PAD = 6;
const STACK_W = 62;
const GAP_HEIGHT = 128;
const HIGH_SCORE_KEY = 'ha_rpg_flappy_controller_highscore';

const BOOK_PALETTE = [
  { cover: '#9b2c2c', spine: '#742a2a', trim: '#f2b84b' },
  { cover: '#2c6e49', spine: '#1e4d33', trim: '#ffe094' },
  { cover: '#2b5c8f', spine: '#1d4066', trim: '#e2e8f0' },
  { cover: '#b7791f', spine: '#8a5914', trim: '#f4f0e6' },
  { cover: '#4c51bf', spine: '#373b8f', trim: '#f2b84b' },
];

function BookStackVisual({
  height,
  fromTop,
  seed,
}: {
  height: number;
  fromTop: boolean;
  seed: number;
}) {
  if (height <= 0) return null;
  const bookH = 18;
  const count = Math.ceil(height / bookH);
  const books = Array.from({ length: count }, (_, idx) => {
    const palette = BOOK_PALETTE[(seed + idx) % BOOK_PALETTE.length];
    const isGapEdge = fromTop ? idx === count - 1 : idx === 0;
    const offset = isGapEdge ? 0 : ((seed + idx * 3) % 5) - 2;
    return { idx, palette, isGapEdge, offset };
  });

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ justifyContent: fromTop ? 'flex-end' : 'flex-start' }}
      aria-hidden="true"
    >
      {books.map((b) => (
        <div
          key={b.idx}
          style={{
            height: `${bookH}px`,
            minHeight: `${bookH}px`,
            transform: `translateX(${b.offset}px)`,
            backgroundColor: b.palette.cover,
            borderColor: '#0b1017',
          }}
          className={`w-full border-2 relative shrink-0 ${
            b.isGapEdge ? 'scale-x-105' : ''
          }`}
        >
          {/* Left Spine Band */}
          <div
            style={{ backgroundColor: b.palette.spine }}
            className="absolute inset-y-0 left-0 w-3 border-r-2 border-[#0b1017]"
          />
          {/* Spine Gold Trim */}
          <div
            style={{ backgroundColor: b.palette.trim }}
            className="absolute top-1 left-0.5 w-2 h-1"
          />
          {/* Right Cream Pages */}
          <div className="absolute top-[2px] bottom-[2px] right-0 w-4 bg-[#f4f0e6] border-l border-[#0b1017]">
            <div className="w-full h-[1px] bg-[#cbd5e1] mt-[4px]" />
            <div className="w-full h-[1px] bg-[#cbd5e1] mt-[4px]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PracticeArenaModal({ isOpen, onClose }: PracticeArenaModalProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const [shakeEnabled, setShakeEnabled] = useState(true);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  // Live render snapshots
  const [playerY, setPlayerY] = useState(LOGICAL_H * 0.45);
  const [playerRot, setPlayerRot] = useState(0);
  const [columns, setColumns] = useState<BookColumn[]>([]);
  const [particles, setParticles] = useState<PuffParticle[]>([]);
  const [popups, setPopups] = useState<ScorePopup[]>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const playerYRef = useRef(LOGICAL_H * 0.45);
  const playerVyRef = useRef(0);
  const columnsRef = useRef<BookColumn[]>([]);
  const particlesRef = useRef<PuffParticle[]>([]);
  const popupsRef = useRef<ScorePopup[]>([]);
  const scoreRef = useRef(0);
  const nextIdRef = useRef(1);
  const shakeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const highScoreRef = useRef(highScore);
  highScoreRef.current = highScore;

  const spawnFlapPuff = useCallback(
    (yPos: number) => {
      if (!particlesEnabled) return;
      const colors = ['#f4f0e6', '#5eead4', '#f2b84b'];
      for (let i = 0; i < 5; i++) {
        particlesRef.current.push({
          id: nextIdRef.current++,
          x: PLAYER_X + 6 + Math.random() * 14,
          y: yPos + PLAYER_H - 4,
          vx: -65 - Math.random() * 60,
          vy: 25 + Math.random() * 60,
          color: colors[i % colors.length],
          life: 0.32,
          maxLife: 0.32,
        });
      }
    },
    [particlesEnabled]
  );

  const triggerGameOver = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    shakeRef.current = 1.0;
    chiptuneSynth.playBombHitSfx(sfxEnabled);

    const finalScore = scoreRef.current;
    if (finalScore > highScoreRef.current) {
      setHighScore(finalScore);
      setIsNewHighScore(true);
      try {
        localStorage.setItem(HIGH_SCORE_KEY, String(finalScore));
      } catch {
        // ignore storage errors
      }
    } else {
      setIsNewHighScore(false);
    }
    setGameState('GAME_OVER');
  }, [sfxEnabled]);

  const startRound = useCallback(() => {
    playerYRef.current = LOGICAL_H * 0.44;
    playerVyRef.current = -310;
    columnsRef.current = [
      {
        id: nextIdRef.current++,
        x: LOGICAL_W + 60,
        gapTop: 95,
        gapHeight: GAP_HEIGHT,
        scored: false,
        seed: 1,
      },
    ];
    particlesRef.current = [];
    popupsRef.current = [];
    scoreRef.current = 0;
    shakeRef.current = 0;

    setPlayerY(playerYRef.current);
    setPlayerRot(-20);
    setColumns([...columnsRef.current]);
    setParticles([]);
    setPopups([]);
    setScore(0);
    setIsNewHighScore(false);
    setGameState('PLAYING');

    spawnFlapPuff(playerYRef.current);
    chiptuneSynth.playStepSfx(sfxEnabled);
  }, [sfxEnabled, spawnFlapPuff]);

  const flap = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    playerVyRef.current = -365;
    spawnFlapPuff(playerYRef.current);
    chiptuneSynth.playStepSfx(sfxEnabled);
  }, [gameState, sfxEnabled, spawnFlapPuff]);

  // Escape key closes modal, Space/Up flaps
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (gameState === 'PLAYING') {
          flap();
        } else if (gameState === 'TITLE_MENU' || gameState === 'GAME_OVER') {
          startRound();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, gameState, flap, startRound]);

  // Reset to Title Menu when modal closes
  useEffect(() => {
    if (!isOpen) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      setGameState('TITLE_MENU');
    }
  }, [isOpen]);

  // Main 60fps Flappy Controller Loop
  useEffect(() => {
    if (!isOpen || gameState !== 'PLAYING') return;

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;

      // Update player kinematics
      playerVyRef.current += 1160 * dt;
      playerYRef.current += playerVyRef.current * dt;

      const rot = Math.max(-28, Math.min(58, playerVyRef.current * 0.11));
      setPlayerY(playerYRef.current);
      setPlayerRot(rot);

      // Screen shake decay
      if (stageRef.current) {
        if (shakeRef.current > 0.01 && shakeEnabled) {
          const mag = shakeRef.current * 7;
          const ox = (Math.random() * 2 - 1) * mag;
          const oy = (Math.random() * 2 - 1) * mag;
          stageRef.current.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
          shakeRef.current = Math.max(0, shakeRef.current - dt * 5);
        } else {
          shakeRef.current = 0;
          stageRef.current.style.transform = 'translate3d(0px, 0px, 0)';
        }
      }

      // Floor / Ceiling collision
      if (playerYRef.current < 2 || playerYRef.current + PLAYER_H > LOGICAL_H - GROUND_H) {
        triggerGameOver();
        return;
      }

      // Scroll Book Stacks
      const speed = Math.min(250, 195 + Math.floor(scoreRef.current / 5) * 8);
      const nextCols: BookColumn[] = [];
      for (const col of columnsRef.current) {
        const nextX = col.x - speed * dt;
        let scored = col.scored;

        if (!scored && nextX + STACK_W < PLAYER_X) {
          scored = true;
          scoreRef.current += 1;
          setScore(scoreRef.current);
          chiptuneSynth.playSlashHitSfx(Math.min(5, (scoreRef.current % 5) + 1), sfxEnabled);
          if (particlesEnabled) {
            popupsRef.current.push({
              id: nextIdRef.current++,
              x: PLAYER_X + 16,
              y: playerYRef.current - 8,
              text: '+1',
              life: 0.55,
            });
          }
        }

        if (nextX > -STACK_W - 20) {
          nextCols.push({ ...col, x: nextX, scored });
        }
      }

      // Spawn next Book Stack when rightmost is far enough
      const lastCol = nextCols[nextCols.length - 1];
      if (!lastCol || lastCol.x <= LOGICAL_W - 228) {
        const minTop = 44;
        const maxTop = LOGICAL_H - GROUND_H - GAP_HEIGHT - 44;
        const gapTop = minTop + Math.random() * (maxTop - minTop);
        nextCols.push({
          id: nextIdRef.current++,
          x: LOGICAL_W + 24,
          gapTop,
          gapHeight: GAP_HEIGHT,
          scored: false,
          seed: Math.floor(Math.random() * 100),
        });
      }

      columnsRef.current = nextCols;

      // Forgiving hitbox collision check against Book Stacks
      const px1 = PLAYER_X + HITBOX_PAD;
      const px2 = PLAYER_X + PLAYER_W - HITBOX_PAD;
      const py1 = playerYRef.current + HITBOX_PAD;
      const py2 = playerYRef.current + PLAYER_H - HITBOX_PAD;

      for (const col of nextCols) {
        if (px2 > col.x + 4 && px1 < col.x + STACK_W - 4) {
          if (py1 < col.gapTop || py2 > col.gapTop + col.gapHeight) {
            triggerGameOver();
            return;
          }
        }
      }

      // Advance puff particles & +1 popups
      particlesRef.current = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          life: p.life - dt,
        }))
        .filter((p) => p.life > 0);

      popupsRef.current = popupsRef.current
        .map((pop) => ({
          ...pop,
          y: pop.y - 36 * dt,
          life: pop.life - dt,
        }))
        .filter((pop) => pop.life > 0);

      setColumns(nextCols);
      setParticles([...particlesRef.current]);
      setPopups([...popupsRef.current]);

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isOpen, gameState, triggerGameOver, shakeEnabled, particlesEnabled, sfxEnabled]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="arena-modal-title"
      className="fixed inset-0 z-50 bg-[#080c11]/85 flex items-center justify-center p-3 md:p-6"
      onClick={onClose}
    >
      <div
        className="rpg-panel max-w-3xl w-full p-4 md:p-5 space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2b3c52] pb-3">
          <div>
            <p className="font-pixel text-[11px] text-[#f2b84b]">
              PRACTICE ARENA · MINI-GAME
            </p>
            <h2 id="arena-modal-title" className="font-pixel text-lg md:text-xl text-[#f4f0e6]">
              Flappy Controller
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="rpg-panel-inner px-3 py-1.5 flex items-center gap-2 text-xs">
              <Trophy className="w-3.5 h-3.5 text-[#f2b84b]" aria-hidden="true" />
              <span className="text-[#a9b8cc]">Best:</span>
              <span className="font-pixel text-[#f2b84b] font-mono-tabular">
                {highScore}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Practice Arena"
              className="rpg-btn-secondary p-2 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Game Viewport */}
        <div className="border-2 border-[#0b1017] overflow-hidden bg-[#101824]">
          <div
            ref={stageRef}
            onPointerDown={() => {
              if (gameState === 'PLAYING') flap();
            }}
            className="relative w-full aspect-[16/9.5] select-none overflow-hidden"
          >
            {/* 16-bit Starry Library Sky Backdrop */}
            <svg
              viewBox={`0 0 ${LOGICAL_W} ${LOGICAL_H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pixelated pointer-events-none"
              aria-hidden="true"
            >
              <rect width={LOGICAL_W} height={LOGICAL_H} fill="#101927" />
              {/* Distant pixel clouds & stars */}
              <rect x="70" y="42" width="4" height="4" fill="#f2b84b" opacity="0.7" />
              <rect x="210" y="68" width="4" height="4" fill="#5eead4" opacity="0.6" />
              <rect x="380" y="36" width="4" height="4" fill="#f4f0e6" opacity="0.6" />
              <rect x="520" y="76" width="4" height="4" fill="#f2b84b" opacity="0.7" />
              <rect x="110" y="120" width="52" height="12" fill="#182436" />
              <rect x="122" y="110" width="28" height="10" fill="#182436" />
              <rect x="430" y="102" width="64" height="14" fill="#182436" />
              <rect x="444" y="92" width="36" height="10" fill="#182436" />
              {/* Pixel Floor */}
              <rect
                x="0"
                y={LOGICAL_H - GROUND_H}
                width={LOGICAL_W}
                height={GROUND_H}
                fill="#24354a"
              />
              <rect
                x="0"
                y={LOGICAL_H - GROUND_H}
                width={LOGICAL_W}
                height="4"
                fill="#38b764"
              />
            </svg>

            {/* Live Score HUD */}
            {gameState === 'PLAYING' && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1 bg-[#0b1017]/90 border-2 border-[#3a4f6b] pointer-events-none">
                <span className="font-pixel text-lg md:text-xl text-[#f2b84b] font-mono-tabular">
                  {score}
                </span>
              </div>
            )}

            {/* Book Stack Obstacles */}
            {columns.map((col) => {
              const topPct = (col.gapTop / LOGICAL_H) * 100;
              const bottomTopPct = ((col.gapTop + col.gapHeight) / LOGICAL_H) * 100;
              const bottomHeightPx = LOGICAL_H - GROUND_H - (col.gapTop + col.gapHeight);
              const bottomHeightPct = (bottomHeightPx / LOGICAL_H) * 100;

              return (
                <React.Fragment key={col.id}>
                  {/* Top Book Stack */}
                  <div
                    style={{
                      left: `${(col.x / LOGICAL_W) * 100}%`,
                      top: 0,
                      width: `${(STACK_W / LOGICAL_W) * 100}%`,
                      height: `${topPct}%`,
                    }}
                    className="absolute z-10 pointer-events-none"
                  >
                    <BookStackVisual height={col.gapTop} fromTop={true} seed={col.seed} />
                  </div>

                  {/* Bottom Book Stack */}
                  <div
                    style={{
                      left: `${(col.x / LOGICAL_W) * 100}%`,
                      top: `${bottomTopPct}%`,
                      width: `${(STACK_W / LOGICAL_W) * 100}%`,
                      height: `${bottomHeightPct}%`,
                    }}
                    className="absolute z-10 pointer-events-none"
                  >
                    <BookStackVisual
                      height={bottomHeightPx}
                      fromTop={false}
                      seed={col.seed + 7}
                    />
                  </div>
                </React.Fragment>
              );
            })}

            {/* Flappy Controller Player */}
            <div
              style={{
                left: `${(PLAYER_X / LOGICAL_W) * 100}%`,
                top: `${(playerY / LOGICAL_H) * 100}%`,
                width: `${(PLAYER_W / LOGICAL_W) * 100}%`,
                height: `${(PLAYER_H / LOGICAL_H) * 100}%`,
                transform: `rotate(${playerRot}deg)`,
              }}
              className="absolute z-20 flex items-center justify-center pointer-events-none transition-transform duration-75"
            >
              <PixelControllerSprite />
            </div>

            {/* Flap Puff Particles */}
            {particles.map((p) => (
              <div
                key={p.id}
                aria-hidden="true"
                style={{
                  left: `${(p.x / LOGICAL_W) * 100}%`,
                  top: `${(p.y / LOGICAL_H) * 100}%`,
                  backgroundColor: p.color,
                  opacity: Math.max(0, p.life / p.maxLife),
                }}
                className="absolute w-1.5 h-1.5 pointer-events-none z-20"
              />
            ))}

            {/* +1 Score Popups */}
            {popups.map((pop) => (
              <div
                key={pop.id}
                aria-hidden="true"
                style={{
                  left: `${(pop.x / LOGICAL_W) * 100}%`,
                  top: `${(pop.y / LOGICAL_H) * 100}%`,
                  opacity: Math.min(1, pop.life * 2),
                }}
                className="absolute font-pixel text-xs text-[#f2b84b] drop-shadow-[0_2px_0_#080c11] pointer-events-none z-30"
              >
                {pop.text}
              </div>
            ))}

            {/* TITLE MENU OVERLAY */}
            {gameState === 'TITLE_MENU' && (
              <div className="absolute inset-0 z-30 bg-[#090e14]/75 flex items-center justify-center p-4">
                <div className="rpg-panel max-w-sm w-full p-5 text-center space-y-4">
                  <div className="flex justify-center">
                    <PixelControllerSprite />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-pixel text-base text-[#f4f0e6]">
                      Dodge the Book Stacks
                    </h3>
                    <p className="text-xs text-[#d5deea] leading-relaxed">
                      Click, tap, or press <strong className="text-[#f2b84b]">Space</strong> / <strong className="text-[#f2b84b]">Up</strong> to keep the controller flying between stacks of books.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={startRound}
                    className="rpg-btn-primary w-full py-2.5 font-pixel text-xs cursor-pointer"
                  >
                    Start Game
                  </button>
                </div>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {gameState === 'GAME_OVER' && (
              <div className="absolute inset-0 z-30 bg-[#090e14]/82 flex items-center justify-center p-4">
                <div className="rpg-panel max-w-sm w-full p-5 text-center space-y-4">
                  <div>
                    {isNewHighScore && (
                      <p className="font-pixel text-[11px] text-[#f2b84b] mb-1">
                        NEW HIGH SCORE!
                      </p>
                    )}
                    <h3 className="font-pixel text-lg text-[#f4f0e6]">
                      Game Over
                    </h3>
                  </div>

                  <div className="rpg-panel-inner p-3.5 grid grid-cols-2 gap-3 text-left font-mono-tabular">
                    <div>
                      <div className="text-[11px] text-[#a9b8cc]">Score</div>
                      <div className="font-pixel text-lg text-[#f2b84b]">{score}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#a9b8cc]">Best</div>
                      <div className="font-pixel text-lg text-[#f4f0e6]">{highScore}</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={startRound}
                      className="rpg-btn-primary flex-1 py-2.5 font-pixel text-xs cursor-pointer"
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rpg-btn-secondary flex-1 py-2.5 font-pixel text-xs cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Controls & Game-Feel Bar */}
        <div className="rpg-panel-inner px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[#a9b8cc]">
            Controls: Click or press <span className="text-[#f4f0e6]">Space</span> to flap
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShakeEnabled((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-pixel border cursor-pointer ${
                shakeEnabled
                  ? 'bg-[#1c2838] border-[#f2b84b] text-[#f2b84b]'
                  : 'bg-[#101722] border-[#2b3c52] text-[#a9b8cc]'
              }`}
            >
              Shake: {shakeEnabled ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setParticlesEnabled((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-pixel border cursor-pointer ${
                particlesEnabled
                  ? 'bg-[#1c2838] border-[#f2b84b] text-[#f2b84b]'
                  : 'bg-[#101722] border-[#2b3c52] text-[#a9b8cc]'
              }`}
            >
              Particles: {particlesEnabled ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setSfxEnabled((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-pixel border flex items-center gap-1 cursor-pointer ${
                sfxEnabled
                  ? 'bg-[#1c2838] border-[#38b764] text-[#38b764]'
                  : 'bg-[#101722] border-[#2b3c52] text-[#a9b8cc]'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-3 h-3" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3 h-3" aria-hidden="true" />
              )}
              <span>SFX: {sfxEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
