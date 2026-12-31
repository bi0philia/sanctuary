import React, { useEffect, useRef, useState } from 'react';

type CadMode = '1f' | 'loft' | 'sec' | '3d';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face2D {
  pts: { x: number; y: number }[];
  col: string;
  depth: number;
}

export const ShelterCadBlueprint: React.FC = () => {
  const [mode, setMode] = useState<CadMode>('1f');
  const [isFoldingOpen, setIsFoldingOpen] = useState(false);
  const [isRoofOpen, setIsRoofOpen] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraRef = useRef({ yaw: -0.62, pitch: 0.52, dragging: false, lastX: 0, lastY: 0 });

  const render3D = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { yaw, pitch } = cameraRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const project = (x: number, y: number, z: number) => {
      const cx = x - 5.0;
      const cy = y - 1.65;
      const cz = z - 1.2;
      const x1 = cx * Math.cos(yaw) - cy * Math.sin(yaw);
      const y1 = cx * Math.sin(yaw) + cy * Math.cos(yaw);
      const y2 = y1 * Math.cos(pitch) - cz * Math.sin(pitch);
      const z2 = y1 * Math.sin(pitch) + cz * Math.cos(pitch);
      const scale = 68;
      return {
        x: canvas.width / 2 + x1 * scale,
        y: canvas.height / 2 + 25 - z2 * scale,
        depth: y2,
      };
    };

    const allFaces: Face2D[] = [];
    const add = (
      x: number,
      y: number,
      z: number,
      w: number,
      d: number,
      h: number,
      c: { top: string; south: string; north: string; east: string; west: string }
    ) => {
      const pts: Vec3[] = [
        { x, y, z },
        { x: x + w, y, z },
        { x: x + w, y: y + d, z },
        { x, y: y + d, z },
        { x, y, z: z + h },
        { x: x + w, y, z: z + h },
        { x: x + w, y: y + d, z: z + h },
        { x, y: y + d, z: z + h },
      ];
      const defs = [
        { idx: [4, 5, 6, 7], col: c.top },
        { idx: [0, 1, 5, 4], col: c.south },
        { idx: [2, 3, 7, 6], col: c.north },
        { idx: [1, 2, 6, 5], col: c.east },
        { idx: [3, 0, 4, 7], col: c.west },
      ];
      for (const f of defs) {
        const proj = f.idx.map((i) => project(pts[i].x, pts[i].y, pts[i].z));
        const depth = proj.reduce((s, p) => s + p.depth, 0) / 4;
        allFaces.push({ pts: proj, col: f.col, depth });
      }
    };

    const wallC = { top: '#2b2b28', south: '#efeae0', north: '#e3ddd1', east: '#e7e2d7', west: '#dcd6c9' };
    const woodC = { top: '#d6bc96', south: '#bfa178', north: '#b3946b', east: '#c9ad85', west: '#b89b72' };
    const darkWood = { top: '#5c4738', south: '#4a382b', north: '#3d2e23', east: '#523f31', west: '#453428' };
    const tileC = { top: '#ece9e1', south: '#dcd8ce', north: '#d4d0c6', east: '#e2dfd6', west: '#d8d4ca' };
    const glassC = {
      top: 'rgba(125,211,252,0.45)',
      south: 'rgba(125,211,252,0.38)',
      north: 'rgba(125,211,252,0.38)',
      east: 'rgba(125,211,252,0.35)',
      west: 'rgba(125,211,252,0.35)',
    };

    // Ground & South Engawa Deck
    add(-0.6, -1.6, -0.15, 11.2, 5.6, 0.15, {
      top: '#e7e4dc',
      south: '#d8d4ca',
      north: '#d8d4ca',
      east: '#d8d4ca',
      west: '#d8d4ca',
    });
    add(0, -1.2, 0, 10.0, 1.2, 0.18, woodC);

    // 1F Slab & Wet Tile
    add(0, 0, 0, 10.0, 3.3, 0.2, {
      top: '#f5f1e7',
      south: '#c7c1b4',
      north: '#c7c1b4',
      east: '#c7c1b4',
      west: '#c7c1b4',
    });
    add(0.2, 0.2, 0.2, 2.8, 2.9, 0.03, tileC);

    // Outer Walls
    add(0, 3.1, 0.2, 10.0, 0.2, 2.9, wallC);
    add(0, 0.9, 0.2, 0.2, 2.2, 3.3, wallC);
    add(9.8, 0, 0.2, 0.2, 0.6, 2.8, wallC);
    add(9.8, 2.7, 0.2, 0.2, 0.6, 2.8, wallC);
    add(9.8, 0.6, 0.2, 0.2, 2.1, 0.8, wallC);
    add(1.5, 0, 0.2, 2.0, 0.2, 2.9, wallC);
    add(7.9, 0, 0.2, 2.1, 0.2, 0.8, wallC);
    add(7.9, 0, 2.4, 2.1, 0.2, 0.5, wallC);

    // Folding Door
    if (!isFoldingOpen) {
      add(4.3, 0.05, 0.2, 3.6, 0.08, 2.2, glassC);
      add(4.3, 0.04, 0.2, 0.08, 0.1, 2.2, darkWood);
      add(5.2, 0.04, 0.2, 0.08, 0.1, 2.2, darkWood);
      add(6.1, 0.04, 0.2, 0.08, 0.1, 2.2, darkWood);
      add(7.0, 0.04, 0.2, 0.08, 0.1, 2.2, darkWood);
      add(7.82, 0.04, 0.2, 0.08, 0.1, 2.2, darkWood);
    } else {
      add(4.3, -0.1, 0.2, 0.22, 0.45, 2.2, darkWood);
      add(7.68, -0.1, 0.2, 0.22, 0.45, 2.2, darkWood);
    }

    // Interior Partitions
    add(1.6, 0.2, 0.2, 0.12, 2.9, 2.2, wallC);
    add(2.95, 0.2, 0.2, 0.12, 2.9, 2.2, wallC);

    // Sauna + Soaking Tub + Dry Vanity on South Wall
    add(0.25, 1.9, 0.23, 1.2, 1.1, 2.1, woodC);
    add(0.25, 0.25, 0.23, 1.2, 0.85, 0.6, {
      top: '#bae6fd',
      south: '#d6bc96',
      north: '#d6bc96',
      east: '#d6bc96',
      west: '#d6bc96',
    });
    add(1.85, 0.25, 0.23, 0.9, 0.45, 0.82, tileC);

    // Bamboo Privacy Fence
    add(-0.2, -0.8, 0, 1.7, 0.08, 1.65, {
      top: '#65a30d',
      south: '#84cc16',
      north: '#65a30d',
      east: '#65a30d',
      west: '#65a30d',
    });

    // Loft + Mattress
    add(0.2, 0.2, 2.4, 2.85, 2.9, 0.15, woodC);
    add(0.45, 0.55, 2.55, 1.5, 2.0, 0.25, {
      top: '#ffffff',
      south: '#e5e7eb',
      north: '#e5e7eb',
      east: '#e5e7eb',
      west: '#e5e7eb',
    });

    // Stairs
    for (let i = 0; i < 6; i++) {
      add(3.15, 2.7 - i * 0.28, 0.2 + i * 0.36, 0.85, 0.28, 0.36, woodC);
    }

    // Extraction Counter + Atelier Table
    add(4.2, 2.4, 0.2, 3.6, 0.68, 0.85, {
      top: '#e2e8f0',
      south: '#f1f5f9',
      north: '#e2e8f0',
      east: '#cbd5e1',
      west: '#cbd5e1',
    });
    add(4.9, 1.05, 0.2, 2.2, 0.95, 0.76, darkWood);

    // Roof
    if (!isRoofOpen) {
      add(-0.3, -0.4, 3.35, 10.6, 4.1, 0.22, darkWood);
    }

    allFaces.sort((a, b) => b.depth - a.depth);
    for (const f of allFaces) {
      ctx.beginPath();
      ctx.moveTo(f.pts[0].x, f.pts[0].y);
      for (let i = 1; i < f.pts.length; i++) ctx.lineTo(f.pts[i].x, f.pts[i].y);
      ctx.closePath();
      ctx.fillStyle = f.col;
      ctx.fill();
      ctx.strokeStyle = 'rgba(28, 28, 26, 0.28)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
  };

  useEffect(() => {
    if (mode === '3d') {
      render3D();
    }
  }, [mode, isFoldingOpen, isRoofOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    cameraRef.current.dragging = true;
    cameraRef.current.lastX = e.clientX;
    cameraRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!cameraRef.current.dragging) return;
    const dx = e.clientX - cameraRef.current.lastX;
    const dy = e.clientY - cameraRef.current.lastY;
    cameraRef.current.lastX = e.clientX;
    cameraRef.current.lastY = e.clientY;
    cameraRef.current.yaw += dx * 0.008;
    cameraRef.current.pitch = Math.max(
      0.15,
      Math.min(1.25, cameraRef.current.pitch + dy * 0.006)
    );
    render3D();
  };

  const handlePointerUp = () => {
    cameraRef.current.dragging = false;
  };

  const reset3D = () => {
    cameraRef.current.yaw = -0.62;
    cameraRef.current.pitch = 0.52;
    render3D();
  };

  const titles: Record<CadMode, string> = {
    '1f': 'Sanctuary 1층 평면도 (Seoul × Max 하이브리드)',
    loft: 'Sanctuary 다락 (복층) 평면도',
    sec: 'Sanctuary 동서 종단면도 (최고 3,950mm ≤ 4,000mm)',
    '3d': 'Sanctuary 인터랙티브 3D 투시도 (드래그 회전)',
  };

  return (
    <div
      style={{
        background: '#fbfaf6',
        border: '1px solid #e4e0d5',
        borderRadius: 12,
        overflow: 'hidden',
        color: '#1c1c1a',
      }}
    >
      {/* Top Bar (Wavyroom minimal style) */}
      <div
        style={{
          padding: '14px 18px',
          borderBottom: '1px solid #e4e0d5',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div>
          <strong style={{ fontSize: '0.96rem', color: '#1c1c1a' }}>
            {titles[mode]}
          </strong>
          <div style={{ fontSize: '0.76rem', color: '#78746a' }}>
            외경 10,000 × 3,300 mm (33.0㎡ · 9.98평) · 단위 mm
          </div>
        </div>

        <div
          style={{
            display: 'inline-flex',
            background: '#f2efe8',
            border: '1px solid #e0dcd1',
            borderRadius: 999,
            padding: 3,
            gap: 2,
          }}
        >
          {(
            [
              { id: '1f', label: '1층' },
              { id: 'loft', label: '다락' },
              { id: 'sec', label: '단면' },
              { id: '3d', label: '3D' },
            ] as { id: CadMode; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              style={{
                border: 'none',
                borderRadius: 999,
                padding: '5px 14px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: mode === t.id ? '#1c1c1a' : 'transparent',
                color: mode === t.id ? '#fbfaf6' : '#78746a',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Toolbar */}
      <div
        style={{
          padding: '8px 18px',
          background: '#f6f4ee',
          borderBottom: '1px solid #e4e0d5',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.78rem',
        }}
      >
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="chip"
            style={{ padding: '4px 10px', fontSize: '0.76rem' }}
            onClick={() => setIsFoldingOpen((v) => !v)}
          >
            폴딩도어: <strong>{isFoldingOpen ? '전면 개방' : '닫힘'}</strong>
          </button>
          {mode === '3d' && (
            <>
              <button
                type="button"
                className="chip"
                style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                onClick={() => setIsRoofOpen((v) => !v)}
              >
                3D 지붕: <strong>{isRoofOpen ? '열림 (내부 투시)' : '닫힘 (외관)'}</strong>
              </button>
              <button
                type="button"
                className="chip"
                style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                onClick={reset3D}
              >
                시점 초기화
              </button>
            </>
          )}
        </div>
        <span style={{ color: '#78746a' }}>
          {mode === '3d'
            ? '마우스/터치 드래그로 360° 회전해 보세요'
            : '1층 · 다락 · 단면 · 3D를 눌러 바꿔 볼 수 있습니다.'}
        </span>
      </div>

      {/* Drawing Stage */}
      <div style={{ padding: '14px 12px', overflowX: 'auto' }}>
        {mode === '1f' && (
          <svg
            viewBox="0 0 1060 460"
            style={{ width: '100%', minWidth: 680, display: 'block' }}
            aria-label="Sanctuary 1층 건축 CAD 평면도"
          >
            <defs>
              <pattern id="sWoodPlank" width="48" height="12" patternUnits="userSpaceOnUse">
                <rect width="48" height="12" fill="#f7f5ee" />
                <line x1="0" y1="12" x2="48" y2="12" stroke="#e9e5da" strokeWidth="0.8" />
                <line x1="24" y1="0" x2="24" y2="6" stroke="#ece8de" strokeWidth="0.6" />
              </pattern>
              <pattern id="sTileGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <rect width="22" height="22" fill="#f4f2ec" />
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#e5e1d6" strokeWidth="0.8" />
              </pattern>
              <pattern id="sDeckSlats" width="40" height="7" patternUnits="userSpaceOnUse">
                <rect width="40" height="7" fill="#f4f1e8" />
                <line x1="0" y1="7" x2="40" y2="7" stroke="#ddd8ca" strokeWidth="0.9" />
              </pattern>
              <pattern id="sCounter" width="10" height="10" patternUnits="userSpaceOnUse">
                <rect width="10" height="10" fill="#efece3" />
                <circle cx="3" cy="3" r="0.6" fill="#d4cfc2" />
                <circle cx="8" cy="7" r="0.5" fill="#d4cfc2" />
              </pattern>
            </defs>

            {/* Dimension Top (10,000) */}
            <g stroke="#9c988e" strokeWidth="1">
              <line x1="120" y1="54" x2="960" y2="54" />
              <line x1="120" y1="42" x2="120" y2="68" />
              <line x1="960" y1="42" x2="960" y2="68" />
              <line x1="113" y1="61" x2="127" y2="47" />
              <line x1="953" y1="61" x2="967" y2="47" />
            </g>
            <text x="540" y="44" textAnchor="middle" fontSize="13" fill="#4a4842">
              10,000
            </text>

            {/* Dimension Left (3,300) */}
            <g stroke="#9c988e" strokeWidth="1">
              <line x1="68" y1="90" x2="68" y2="367" />
              <line x1="56" y1="90" x2="82" y2="90" />
              <line x1="56" y1="367" x2="82" y2="367" />
              <line x1="61" y1="97" x2="75" y2="83" />
              <line x1="61" y1="374" x2="75" y2="360" />
            </g>
            <text x="54" y="232" textAnchor="middle" fontSize="13" fill="#4a4842" transform="rotate(-90 54 232)">
              3,300
            </text>

            {/* Floors */}
            <rect x="138" y="108" width="804" height="241" fill="url(#sWoodPlank)" />
            <rect x="138" y="108" width="248" height="241" fill="url(#sTileGrid)" />
            <rect x="386" y="268" width="76" height="81" fill="url(#sTileGrid)" />

            {/* 1. West Bath & Sauna */}
            <g stroke="#8e897d" strokeWidth="1" fill="#f3eee3">
              <rect x="139" y="109" width="112" height="86" />
              <line x1="145" y1="118" x2="245" y2="118" stroke="#c5bfb2" />
              <line x1="145" y1="126" x2="245" y2="126" stroke="#c5bfb2" />
              <line x1="145" y1="134" x2="245" y2="134" stroke="#c5bfb2" />
              <line x1="145" y1="142" x2="245" y2="142" stroke="#c5bfb2" />
              <rect x="216" y="162" width="26" height="24" rx="2" fill="#e6e1d5" stroke="#6b675e" />
              <circle cx="224" cy="171" r="2.8" fill="none" stroke="#6b675e" />
              <circle cx="234" cy="171" r="2.8" fill="none" stroke="#6b675e" />
              <circle cx="229" cy="179" r="2.8" fill="none" stroke="#6b675e" />
            </g>
            <text x="184" y="166" textAnchor="middle" fontSize="12" fill="#3a3832">
              사우나
            </text>

            <g stroke="#78746a" strokeWidth="1" fill="none">
              <polygon points="172,226 182,236 172,246 162,236" />
              <circle cx="172" cy="236" r="2" fill="#78746a" />
              <line x1="139" y1="236" x2="172" y2="236" />
            </g>
            <text x="198" y="240" textAnchor="middle" fontSize="11" fill="#78746a">
              샤워
            </text>

            <g stroke="#6e6a60" strokeWidth="1.1" fill="#f7f5ee">
              <rect x="140" y="276" width="110" height="71" rx="4" />
              <rect x="148" y="284" width="94" height="55" rx="10" fill="#fbfaf6" />
              <circle cx="164" cy="311" r="3.5" fill="none" />
            </g>
            <text x="200" y="315" textAnchor="middle" fontSize="12" fill="#3a3832">
              욕조
            </text>

            {/* 2. Separate Dry Toilet (North) + Dry Vanity on South Wall (Zero Obstruction) */}
            <g stroke="#57544c" strokeWidth="1.1" fill="#fbfaf6">
              <rect x="350" y="128" width="28" height="44" rx="2" />
              <ellipse cx="364" cy="150" rx="6.5" ry="11" fill="none" stroke="#9c988e" />
              <path d="M 350 135 C 328 135, 320 142, 320 150 C 320 158, 328 165, 350 165 Z" />
            </g>
            <text x="296" y="148" textAnchor="middle" fontSize="12" fill="#3a3832">
              화장실
            </text>

            <g stroke="#57544c" strokeWidth="1.1" fill="#fbfaf6">
              <rect x="276" y="310" width="84" height="38" />
              <rect x="294" y="316" width="48" height="24" rx="4" />
              <circle cx="318" cy="336" r="2.2" fill="#57544c" />
            </g>
            <text x="318" y="302" textAnchor="middle" fontSize="12" fill="#3a3832">
              건식 세면대
            </text>

            {/* 3. Stairs + Entry */}
            <g stroke="#8c887e" strokeWidth="0.9" fill="#f7f5ee">
              <rect x="386" y="108" width="92" height="122" />
              <line x1="386" y1="128" x2="478" y2="128" />
              <line x1="386" y1="148" x2="478" y2="148" />
              <line x1="386" y1="168" x2="478" y2="168" />
              <line x1="386" y1="188" x2="478" y2="188" />
              <line x1="386" y1="208" x2="478" y2="208" />
              <polyline points="432,226 432,126 462,126" fill="none" stroke="#6b675e" strokeWidth="1" />
              <polyline points="455,121 462,126 455,131" fill="none" stroke="#6b675e" strokeWidth="1" />
            </g>
            <text x="432" y="182" textAnchor="middle" fontSize="12" fill="#3a3832">
              계단
            </text>
            <text x="424" y="314" textAnchor="middle" fontSize="12" fill="#3a3832">
              현관
            </text>

            {/* 4. Open Extraction Sink + Pantry + Archive */}
            <g stroke="#8c887e" strokeWidth="1">
              <rect x="486" y="109" width="218" height="58" fill="url(#sCounter)" />
              <rect x="502" y="118" width="60" height="40" rx="3" fill="#fbfaf6" stroke="#57544c" />
              <circle cx="532" cy="138" r="3" fill="none" stroke="#57544c" />
              <line x1="532" y1="114" x2="532" y2="128" stroke="#57544c" strokeWidth="1.3" />
              <rect x="576" y="118" width="42" height="40" rx="2" fill="#fbfaf6" stroke="#57544c" />
              <circle cx="597" cy="129" r="7" fill="none" stroke="#57544c" />
              <circle cx="597" cy="147" r="7" fill="none" stroke="#57544c" />
              <rect x="632" y="109" width="72" height="58" fill="#f3f0e6" />
              <rect x="704" y="109" width="84" height="58" fill="#f3f0e6" />
            </g>
            <text x="560" y="183" textAnchor="middle" fontSize="12" fill="#3a3832">
              추출 싱크 · 팬트리
            </text>

            <rect x="524" y="214" width="184" height="74" rx="2" fill="#fbfaf6" fillOpacity="0.7" stroke="#b5b0a3" strokeWidth="1.1" />
            <text x="616" y="256" textAnchor="middle" fontSize="13" fill="#2c2a26" fontWeight="600">
              아틀리에 · 거실
            </text>

            {/* 5. Far-East Study & Window Bench */}
            <rect x="798" y="109" width="143" height="42" fill="#f3f0e6" stroke="#9c988e" strokeWidth="0.9" />
            <rect x="814" y="302" width="118" height="46" fill="#f3f0e6" stroke="#8c887e" strokeWidth="1" />
            <text x="870" y="232" textAnchor="middle" fontSize="13" fill="#2c2a26" fontWeight="600">
              서재 · 건조
            </text>
            <text x="873" y="329" textAnchor="middle" fontSize="11" fill="#6b675e">
              창가 벤치
            </text>

            {/* Solid Black Wall Poché */}
            <g fill="#1c1c1a">
              <rect x="120" y="90" width="440" height="18" />
              <rect x="660" y="90" width="300" height="18" />
              <rect x="120" y="90" width="18" height="184" />
              <rect x="120" y="349" width="18" height="18" />
              <rect x="942" y="90" width="18" height="54" />
              <rect x="942" y="316" width="18" height="51" />
              <rect x="244" y="349" width="142" height="18" />
              <rect x="458" y="349" width="32" height="18" />
              <rect x="774" y="349" width="40" height="18" />
              <rect x="932" y="349" width="28" height="18" />

              <rect x="252" y="108" width="8" height="96" />
              <rect x="252" y="262" width="8" height="87" />
              <rect x="316" y="186" width="66" height="8" />
              <rect x="382" y="108" width="8" height="86" />
              <rect x="382" y="274" width="8" height="75" />
              <rect x="478" y="108" width="8" height="122" />
              <rect x="786" y="108" width="14" height="72" />
              <rect x="786" y="294" width="14" height="55" />
            </g>

            {/* Windows */}
            <g stroke="#78746a" strokeWidth="1" fill="#fbfaf6">
              <rect x="560" y="92" width="100" height="14" />
              <line x1="560" y1="99" x2="660" y2="99" />
              <rect x="944" y="144" width="14" height="172" />
              <line x1="951" y1="144" x2="951" y2="316" />
              <rect x="122" y="274" width="14" height="75" />
              <line x1="129" y1="274" x2="129" y2="349" />
              <rect x="138" y="351" width="106" height="14" />
              <line x1="138" y1="358" x2="244" y2="358" />
              <rect x="814" y="351" width="118" height="14" />
              <line x1="814" y1="358" x2="932" y2="358" />
            </g>

            {/* Privacy Bamboo Screen */}
            <line x1="112" y1="386" x2="248" y2="386" stroke="#78746a" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="180" y="402" textAnchor="middle" fontSize="11" fill="#78746a">
              대나무 가림 담장 (츠보니와)
            </text>

            {/* Door Swings */}
            <g stroke="#8c887e" strokeWidth="1" fill="none" strokeDasharray="5 3">
              <rect x="386" y="367" width="10" height="68" strokeDasharray="none" />
              <path d="M 386 435 A 68 68 0 0 0 454 367" />
              <line x1="266" y1="186" x2="266" y2="140" />
              <path d="M 266 140 A 46 46 0 0 1 312 186" />
              <line x1="252" y1="262" x2="200" y2="262" />
              <path d="M 200 262 A 52 52 0 0 1 252 210" />
            </g>

            {/* South Folding Door + Deck */}
            <rect x="490" y="367" width="284" height="34" fill="url(#sDeckSlats)" stroke="#c7c2b6" strokeWidth="1" />
            {!isFoldingOpen ? (
              <g stroke="#3a3832" strokeWidth="1.2" fill="#fbfaf6">
                <rect x="490" y="351" width="284" height="14" />
                <line x1="490" y1="356" x2="774" y2="356" />
                <line x1="490" y1="360" x2="774" y2="360" />
                <line x1="561" y1="351" x2="561" y2="365" />
                <line x1="632" y1="351" x2="632" y2="365" />
                <line x1="703" y1="351" x2="703" y2="365" />
              </g>
            ) : (
              <g>
                <rect x="490" y="346" width="20" height="36" fill="#1c1c1a" />
                <rect x="754" y="346" width="20" height="36" fill="#1c1c1a" />
                <line x1="510" y1="358" x2="754" y2="358" stroke="#9c988e" strokeDasharray="6 4" />
                <text x="632" y="388" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4a4842">
                  전면 폴딩도어 개방 · 툇마루 일체화
                </text>
              </g>
            )}

            {/* Outdoor Hand-wash Sink */}
            <g stroke="#78746a" strokeWidth="1" fill="#f4f2ec">
              <rect x="460" y="376" width="24" height="20" rx="2" />
              <circle cx="472" cy="386" r="2" fill="#78746a" />
            </g>
            <text x="472" y="410" textAnchor="middle" fontSize="10" fill="#78746a">
              야외수전
            </text>

            {/* Graphic Scale Bar (0-1-2-3 m) */}
            <g transform="translate(120, 428)">
              <text x="0" y="-6" fontSize="12" fill="#4a4842">0</text>
              <text x="84" y="-6" textAnchor="middle" fontSize="12" fill="#4a4842">1</text>
              <text x="168" y="-6" textAnchor="middle" fontSize="12" fill="#4a4842">2</text>
              <text x="252" y="-6" textAnchor="middle" fontSize="12" fill="#4a4842">3 m</text>
              <rect x="0" y="0" width="84" height="6" fill="#1c1c1a" />
              <rect x="84" y="0" width="84" height="6" fill="#fbfaf6" stroke="#1c1c1a" strokeWidth="1" />
              <rect x="168" y="0" width="84" height="6" fill="#1c1c1a" />
            </g>
          </svg>
        )}

        {mode === 'loft' && (
          <svg viewBox="0 0 1060 410" style={{ width: '100%', minWidth: 680, display: 'block' }} aria-label="다락 평면도">
            <rect x="120" y="55" width="840" height="277" fill="#1c1c1a" />
            <rect x="138" y="73" width="804" height="241" fill="#fbfaf6" />
            <rect x="138" y="73" width="248" height="241" fill="#f7f5ee" stroke="#8c887e" />
            <rect x="156" y="93" width="144" height="196" rx="4" fill="#fbfaf6" stroke="#6b675e" strokeWidth="1.2" />
            <rect x="172" y="103" width="50" height="26" rx="3" fill="none" stroke="#9c988e" />
            <rect x="234" y="103" width="50" height="26" rx="3" fill="none" stroke="#9c988e" />
            <text x="228" y="199" textAnchor="middle" fontSize="13" fontWeight="600" fill="#2c2a26">
              다락 (취침)
            </text>
            <text x="228" y="218" textAnchor="middle" fontSize="11" fill="#78746a">
              매트리스 1개 전용
            </text>
            <rect x="386" y="73" width="92" height="122" fill="#f7f5ee" stroke="#8c887e" />
            <text x="432" y="138" textAnchor="middle" fontSize="12" fill="#57544c">
              계단 도착
            </text>
            <line x1="386" y1="195" x2="386" y2="314" stroke="#1c1c1a" strokeWidth="4" />
            <line x1="478" y1="73" x2="942" y2="314" stroke="#e4e0d5" strokeWidth="1.2" strokeDasharray="6 4" />
            <line x1="942" y1="73" x2="478" y2="314" stroke="#e4e0d5" strokeWidth="1.2" strokeDasharray="6 4" />
            <rect x="615" y="167" width="190" height="52" fill="#fbfaf6" stroke="#d6d1c4" />
            <text x="710" y="191" textAnchor="middle" fontSize="13" fontWeight="600" fill="#4a4842">
              OPEN VOID
            </text>
            <text x="710" y="209" textAnchor="middle" fontSize="11" fill="#78746a">
              1층 아틀리에 박공 오픈 천장
            </text>
            <text x="540" y="370" textAnchor="middle" fontSize="12" fill="#78746a">
              무난방 다락 순수 층고 1,050~1,300mm (경사지붕 평균 1.8m 이하 · 연면적 미포함)
            </text>
          </svg>
        )}

        {mode === 'sec' && (
          <svg viewBox="0 0 1060 350" style={{ width: '100%', minWidth: 680, display: 'block' }} aria-label="동서 종단면도">
            <line x1="60" y1="298" x2="1000" y2="298" stroke="#1c1c1a" strokeWidth="2" />
            <rect x="120" y="282" width="840" height="16" fill="#d6d1c4" stroke="#78746a" />
            <g stroke="#9c988e" strokeWidth="1">
              <line x1="76" y1="42" x2="76" y2="298" />
              <line x1="66" y1="42" x2="88" y2="42" />
              <line x1="66" y1="298" x2="88" y2="298" />
              <line x1="70" y1="48" x2="82" y2="36" />
              <line x1="70" y1="304" x2="82" y2="292" />
            </g>
            <text x="58" y="172" textAnchor="middle" fontSize="12" fill="#4a4842" transform="rotate(-90 58 172)">
              3,950 (≤4,000)
            </text>
            <polygon points="120,42 960,76 960,282 120,282" fill="#fbfaf6" stroke="#1c1c1a" strokeWidth="14" />
            <rect x="127" y="140" width="260" height="12" fill="#1c1c1a" />
            <rect x="382" y="140" width="8" height="136" fill="#1c1c1a" />
            <g stroke="#8c887e" strokeWidth="2">
              <line x1="450" y1="62" x2="450" y2="78" />
              <line x1="530" y1="65" x2="530" y2="81" />
              <line x1="610" y1="68" x2="610" y2="84" />
              <line x1="690" y1="71" x2="690" y2="87" />
              <line x1="770" y1="74" x2="770" y2="90" />
              <line x1="850" y1="77" x2="850" y2="93" />
            </g>
            <text x="255" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#2c2a26">
              다락 (H 1,100~1,300)
            </text>
            <text x="255" y="218" textAnchor="middle" fontSize="13" fontWeight="600" fill="#2c2a26">
              목욕 · 독립 화장실 (H 2,200)
            </text>
            <text x="670" y="186" textAnchor="middle" fontSize="14" fontWeight="600" fill="#2c2a26">
              오픈 아틀리에 · 서재 (H 2,600 ~ 3,550)
            </text>
            <text x="670" y="210" textAnchor="middle" fontSize="12" fill="#78746a">
              노출 목재 서까래 · 3.6m 폴딩도어 · 북측 맞통풍 고창
            </text>
          </svg>
        )}

        {mode === '3d' && (
          <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e4e0d5', background: '#f5f3ec' }}>
            <canvas
              ref={canvasRef}
              width={960}
              height={430}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{ width: '100%', height: 'auto', display: 'block', cursor: 'grab', touchAction: 'none' }}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '10px 18px',
          borderTop: '1px solid #e4e0d5',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          fontSize: '0.76rem',
          color: '#6b675e',
        }}
      >
        <span>외경 10,000 × 3,300 mm (33.0㎡ · 9.98평) · 남향 데크 11.6㎡ 별도</span>
        <span>가구 배치는 예시입니다</span>
      </div>
    </div>
  );
};
