import React, { useEffect, useRef, useState } from 'react';

export function SwordCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [isTextMode, setIsTextMode] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [swingKey, setSwingKey] = useState(0);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      posRef.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textEl = target.closest(
        'input[type="text"], input[type="email"], input[type="search"], textarea'
      );
      setIsTextMode(Boolean(textEl));

      const interactiveEl = target.closest(
        'a, button, [role="button"], input[type="range"], label, select'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      setSwingKey((k) => k + 1);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer]);

  if (!isFinePointer || !visible || isTextMode) {
    return null;
  }

  const bladeLight = isInteractive ? '#ffffff' : '#f8fafc';
  const bladeMid = isInteractive ? '#5eead4' : '#cbd5e1';
  const bladeShade = isInteractive ? '#0d9488' : '#64748b';
  const guardHighlight = isInteractive ? '#fff3c4' : '#ffe094';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
      style={{
        transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`,
        marginLeft: '-2px',
        marginTop: '-2px',
      }}
    >
      <div
        key={swingKey}
        className={`relative origin-[26px_26px] ${swingKey > 0 ? 'animate-sword-swing' : ''}`}
      >
        {/* Pixel Slash Arc near the swinging blade tip */}
        {swingKey > 0 && (
          <svg
            viewBox="0 0 16 16"
            className="w-8 h-8 pixelated absolute -left-3 -top-3 animate-slash-arc pointer-events-none"
          >
            <rect x="0" y="3" width="1" height="2" fill="#ffe094" />
            <rect x="1" y="1" width="2" height="1" fill="#ffe094" />
            <rect x="3" y="0" width="3" height="1" fill="#5eead4" />
            <rect x="0" y="5" width="1" height="2" fill="#5eead4" />
          </svg>
        )}

        {/* Long-Bladed, Short-Grip 16-bit Pixel Sword */}
        <svg
          width="34"
          height="34"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className="pixelated drop-shadow-[0_2px_2px_rgba(0,0,0,0.65)]"
        >
          {/* Blade Tip Outline */}
          <rect x="0" y="0" width="3" height="1" fill="#0b1017" />
          <rect x="0" y="1" width="1" height="2" fill="#0b1017" />

          {/* Long Blade (from 1,1 down to 11,11) */}
          <rect x="1" y="1" width="2" height="2" fill={bladeLight} />
          <rect x="3" y="1" width="2" height="1" fill="#0b1017" />
          <rect x="1" y="3" width="1" height="2" fill="#0b1017" />

          <rect x="2" y="2" width="2" height="2" fill={bladeLight} />
          <rect x="4" y="2" width="2" height="1" fill="#0b1017" />
          <rect x="2" y="4" width="1" height="2" fill="#0b1017" />

          <rect x="3" y="3" width="2" height="2" fill={bladeLight} />
          <rect x="5" y="3" width="1" height="1" fill="#0b1017" />
          <rect x="3" y="5" width="1" height="1" fill="#0b1017" />

          <rect x="4" y="4" width="2" height="2" fill={bladeMid} />
          <rect x="6" y="4" width="1" height="1" fill="#0b1017" />
          <rect x="4" y="6" width="1" height="1" fill="#0b1017" />

          <rect x="5" y="5" width="2" height="2" fill={bladeMid} />
          <rect x="7" y="5" width="1" height="1" fill="#0b1017" />
          <rect x="5" y="7" width="1" height="1" fill="#0b1017" />

          <rect x="6" y="6" width="2" height="2" fill={bladeMid} />
          <rect x="8" y="6" width="1" height="1" fill="#0b1017" />
          <rect x="6" y="8" width="1" height="1" fill="#0b1017" />

          <rect x="7" y="7" width="2" height="2" fill={bladeMid} />
          <rect x="9" y="7" width="1" height="1" fill="#0b1017" />
          <rect x="7" y="9" width="1" height="1" fill="#0b1017" />

          <rect x="8" y="8" width="2" height="2" fill={bladeShade} />
          <rect x="10" y="8" width="1" height="1" fill="#0b1017" />
          <rect x="8" y="10" width="1" height="1" fill="#0b1017" />

          <rect x="9" y="9" width="2" height="2" fill={bladeShade} />

          {/* Crisp Golden Crossguard */}
          <rect x="12" y="8" width="2" height="1" fill="#0b1017" />
          <rect x="8" y="12" width="1" height="2" fill="#0b1017" />
          <rect x="11" y="9" width="1" height="1" fill="#0b1017" />
          <rect x="9" y="11" width="1" height="1" fill="#0b1017" />
          <rect x="12" y="9" width="1" height="2" fill={guardHighlight} />
          <rect x="9" y="12" width="2" height="1" fill={guardHighlight} />
          <rect x="10" y="10" width="2" height="2" fill="#f2b84b" />
          <rect x="11" y="11" width="1" height="1" fill="#d99a2b" />
          <rect x="13" y="9" width="1" height="2" fill="#0b1017" />
          <rect x="9" y="13" width="2" height="1" fill="#0b1017" />

          {/* Short Compact Grip (just 2px) */}
          <rect x="12" y="11" width="1" height="1" fill="#0b1017" />
          <rect x="11" y="12" width="1" height="1" fill="#0b1017" />
          <rect x="12" y="12" width="2" height="1" fill="#7c4a26" />
          <rect x="12" y="13" width="1" height="1" fill="#5c3317" />
          <rect x="14" y="12" width="1" height="1" fill="#0b1017" />
          <rect x="12" y="14" width="1" height="1" fill="#0b1017" />

          {/* Compact Pommel */}
          <rect x="13" y="13" width="2" height="2" fill="#f2b84b" />
          <rect x="15" y="13" width="1" height="2" fill="#0b1017" />
          <rect x="13" y="15" width="2" height="1" fill="#0b1017" />
          <rect x="15" y="15" width="1" height="1" fill="#0b1017" />
        </svg>
      </div>
    </div>
  );
}
