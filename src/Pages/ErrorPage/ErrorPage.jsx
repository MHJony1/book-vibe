import React, { useEffect, useRef, useState } from 'react';

const glitchKeyframes = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&display=swap');

  @keyframes glitch1 {
    0%, 100% { clip-path: inset(0 0 98% 0); transform: translate(-4px, 0); }
    20% { clip-path: inset(30% 0 50% 0); transform: translate(4px, 0); }
    40% { clip-path: inset(70% 0 10% 0); transform: translate(-2px, 0); }
    60% { clip-path: inset(10% 0 80% 0); transform: translate(3px, 0); }
    80% { clip-path: inset(60% 0 20% 0); transform: translate(-4px, 0); }
  }

  @keyframes glitch2 {
    0%, 100% { clip-path: inset(80% 0 5% 0); transform: translate(4px, 0); }
    20% { clip-path: inset(10% 0 70% 0); transform: translate(-4px, 0); }
    40% { clip-path: inset(50% 0 30% 0); transform: translate(2px, 0); }
    60% { clip-path: inset(90% 0 2% 0); transform: translate(-3px, 0); }
    80% { clip-path: inset(20% 0 60% 0); transform: translate(4px, 0); }
  }

  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  @keyframes flicker {
    0%, 97%, 100% { opacity: 1; }
    98% { opacity: 0.4; }
    99% { opacity: 0.9; }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse-ring {
    0% { transform: scale(0.8); opacity: 1; }
    100% { transform: scale(2.2); opacity: 0; }
  }

  @keyframes noise {
    0%   { background-position: 0 0; }
    10%  { background-position: -5% -10%; }
    20%  { background-position: -15% 5%; }
    30%  { background-position: 7% -25%; }
    40%  { background-position: -5% 25%; }
    50%  { background-position: -15% 10%; }
    60%  { background-position: 15% 0; }
    70%  { background-position: 0 15%; }
    80%  { background-position: 3% 35%; }
    90%  { background-position: -10% 10%; }
    100% { background-position: 0 0; }
  }
`;

const ErrorPage = () => {
  const canvasRef = useRef(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const cols = Math.floor(canvas.width / 16);
    const drops = Array(cols).fill(1);
    const chars = '404ERR0R!@#$%^&*01';

    const draw = () => {
      ctx.fillStyle = 'rgba(2,2,8,0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ff003320';
      ctx.font = '13px monospace';
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = i % 7 === 0 ? '#ff003388' : '#ff003318';
        ctx.fillText(char, i * 16, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 50);
    return () => clearInterval(interval);
  }, []);

  const styles = {
    page: {
      minHeight: '100vh',
      background: '#020208',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Space Mono', monospace",
      position: 'relative',
      overflow: 'hidden',
    },
    canvas: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      opacity: 0.35,
    },
    scanline: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: 'linear-gradient(transparent, rgba(255,0,51,0.15), transparent)',
      animation: 'scanline 4s linear infinite',
      pointerEvents: 'none',
      zIndex: 2,
    },
    flicker: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)',
      animation: 'flicker 6s infinite',
      pointerEvents: 'none',
      zIndex: 2,
    },
    content: {
      position: 'relative',
      zIndex: 10,
      textAlign: 'center',
      padding: '40px 24px',
      maxWidth: '640px',
      animation: 'fadeUp 0.8s ease both',
    },
    errorCodeWrapper: {
      position: 'relative',
      display: 'inline-block',
      marginBottom: '8px',
    },
    errorCode: {
      fontFamily: "'Syne', sans-serif",
      fontSize: 'clamp(100px, 22vw, 180px)',
      fontWeight: 800,
      lineHeight: 1,
      letterSpacing: '-6px',
      color: '#ff0033',
      textShadow: '0 0 40px rgba(255,0,51,0.5), 0 0 80px rgba(255,0,51,0.2)',
      position: 'relative',
      userSelect: 'none',
    },
    errorCodeBefore: {
      content: '"404"',
      position: 'absolute',
      inset: 0,
      color: '#00ffff',
      animation: 'glitch1 2.5s infinite linear',
      opacity: 0.7,
    },
    errorCodeAfter: {
      content: '"404"',
      position: 'absolute',
      inset: 0,
      color: '#ff00ff',
      animation: 'glitch2 2.5s infinite linear',
      opacity: 0.5,
    },
    pulseRing: {
      position: 'absolute',
      inset: '-20px',
      borderRadius: '50%',
      border: '2px solid rgba(255,0,51,0.4)',
      animation: 'pulse-ring 2s ease-out infinite',
      pointerEvents: 'none',
    },
    statusBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(255,0,51,0.1)',
      border: '1px solid rgba(255,0,51,0.3)',
      borderRadius: '4px',
      padding: '4px 14px',
      marginBottom: '24px',
      animation: 'fadeUp 0.8s 0.2s ease both',
      opacity: 0,
    },
    statusDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#ff0033',
      boxShadow: '0 0 8px #ff0033',
    },
    statusText: {
      fontSize: '11px',
      letterSpacing: '3px',
      color: '#ff0033',
      textTransform: 'uppercase',
    },
    headline: {
      fontFamily: "'Syne', sans-serif",
      fontSize: 'clamp(20px, 4vw, 28px)',
      fontWeight: 700,
      color: '#f5f0ff',
      marginBottom: '12px',
      letterSpacing: '-0.5px',
      animation: 'fadeUp 0.8s 0.35s ease both',
      opacity: 0,
    },
    subtext: {
      fontSize: '14px',
      color: 'rgba(200,190,220,0.55)',
      lineHeight: 1.7,
      marginBottom: '40px',
      animation: 'fadeUp 0.8s 0.5s ease both',
      opacity: 0,
    },
    terminalBox: {
      background: 'rgba(255,0,51,0.04)',
      border: '1px solid rgba(255,0,51,0.15)',
      borderRadius: '6px',
      padding: '16px 20px',
      marginBottom: '40px',
      textAlign: 'left',
      animation: 'fadeUp 0.8s 0.65s ease both',
      opacity: 0,
    },
    terminalLine: {
      fontSize: '12px',
      color: 'rgba(255,0,51,0.6)',
      fontFamily: "'Space Mono', monospace",
      marginBottom: '4px',
    },
    terminalValue: {
      color: 'rgba(255,200,200,0.7)',
    },
    actions: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
      flexWrap: 'wrap',
      animation: 'fadeUp 0.8s 0.8s ease both',
      opacity: 0,
    },
    btnPrimary: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 28px',
      background: '#ff0033',
      color: '#fff',
      fontFamily: "'Space Mono', monospace",
      fontSize: '13px',
      fontWeight: 700,
      letterSpacing: '1px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      textTransform: 'uppercase',
      boxShadow: '0 0 20px rgba(255,0,51,0.4)',
      transition: 'all 0.2s',
      textDecoration: 'none',
    },
    btnSecondary: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 28px',
      background: 'transparent',
      color: 'rgba(200,190,220,0.7)',
      fontFamily: "'Space Mono', monospace",
      fontSize: '13px',
      fontWeight: 700,
      letterSpacing: '1px',
      border: '1px solid rgba(200,190,220,0.2)',
      borderRadius: '4px',
      cursor: 'pointer',
      textTransform: 'uppercase',
      transition: 'all 0.2s',
      textDecoration: 'none',
    },
    gridLines: {
      position: 'absolute',
      inset: 0,
      backgroundImage:
        'linear-gradient(rgba(255,0,51,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,51,0.04) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
      zIndex: 1,
      pointerEvents: 'none',
    },
    corner: (pos) => ({
      position: 'absolute',
      width: '20px',
      height: '20px',
      borderColor: 'rgba(255,0,51,0.5)',
      borderStyle: 'solid',
      ...(pos === 'tl' && { top: 0, left: 0, borderWidth: '2px 0 0 2px' }),
      ...(pos === 'tr' && { top: 0, right: 0, borderWidth: '2px 2px 0 0' }),
      ...(pos === 'bl' && { bottom: 0, left: 0, borderWidth: '0 0 2px 2px' }),
      ...(pos === 'br' && { bottom: 0, right: 0, borderWidth: '0 2px 2px 0' }),
    }),
  };

  const timestamp = new Date().toISOString();

  return (
    <>
      <style>{glitchKeyframes}</style>
      <div style={styles.page}>
        <canvas ref={canvasRef} style={styles.canvas} />
        <div style={styles.gridLines} />
        <div style={styles.scanline} />
        <div style={styles.flicker} />

        <div style={styles.content}>
          {/* Corner decorations */}
          {['tl','tr','bl','br'].map(p => (
            <div key={p} style={styles.corner(p)} />
          ))}

          {/* Status badge */}
          <div style={styles.statusBadge}>
            <div style={styles.statusDot} />
            <span style={styles.statusText}>System Error</span>
          </div>

          {/* Glitch 404 */}
          <div style={styles.errorCodeWrapper}>
            <div style={styles.pulseRing} />
            <div style={{ position: 'relative' }}>
              <div style={{ ...styles.errorCode, ...styles.errorCodeBefore }}>404</div>
              <div style={{ ...styles.errorCode, ...styles.errorCodeAfter }}>404</div>
              <div style={styles.errorCode}>404</div>
            </div>
          </div>

          {/* Headline */}
          <h1 style={styles.headline}>Page Not Found</h1>
          <p style={styles.subtext}>
            The resource you're looking for has been lost in the void.<br />
            It may have been moved, deleted, or never existed at all.
          </p>

          {/* Terminal-style debug info */}
          <div style={styles.terminalBox}>
            {[
              ['STATUS', '404 NOT_FOUND'],
              ['PATH', window?.location?.pathname || '/unknown'],
              ['TIMESTAMP', timestamp],
              ['CODE', 'ERR_RESOURCE_NOT_FOUND'],
            ].map(([k, v]) => (
              <div key={k} style={styles.terminalLine}>
                {'> '}{k}:{' '}
                <span style={styles.terminalValue}>{v}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={styles.actions}>
            <a href="/" style={styles.btnPrimary}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#cc0028';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(255,0,51,0.6)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#ff0033';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(255,0,51,0.4)';
              }}>
              ← Go Home
            </a>
            <a href="#" onClick={e => { e.preventDefault(); window.history.back(); }}
              style={styles.btnSecondary}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(200,190,220,0.5)';
                e.currentTarget.style.color = '#f5f0ff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(200,190,220,0.2)';
                e.currentTarget.style.color = 'rgba(200,190,220,0.7)';
              }}>
              ↩ Go Back
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;