'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { GLOBAL_HUBS, type GlobalHub } from '@/data/logistics-data';

// Stylized world continent dot clusters for a crisp dotted vector map aesthetic (Shot 2 Filllo)
const LAND_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [115, 95], [215, 78], [295, 95], [320, 145], [290, 185], [250, 222], [225, 245],
    [195, 232], [160, 198], [132, 165], [100, 130],
  ],
  // Greenland
  [
    [325, 50], [385, 42], [400, 78], [358, 95], [328, 78],
  ],
  // South America
  [
    [255, 258], [308, 265], [352, 308], [338, 368], [302, 422], [278, 430], [268, 378],
    [250, 325], [240, 285],
  ],
  // Europe
  [
    [452, 96], [520, 82], [568, 102], [575, 142], [540, 162], [488, 166], [452, 152],
  ],
  // UK / Ireland dot cluster
  [
    [445, 118], [462, 115], [464, 136], [445, 136],
  ],
  // Africa
  [
    [458, 184], [538, 182], [595, 222], [588, 275], [565, 342], [530, 385], [498, 358],
    [486, 295], [455, 260], [445, 218],
  ],
  // Asia
  [
    [570, 88], [690, 76], [818, 92], [875, 128], [848, 185], [802, 238], [762, 288],
    [728, 262], [685, 275], [648, 240], [605, 230], [568, 182], [552, 142],
  ],
  // Japan
  [
    [832, 162], [852, 160], [856, 198], [835, 206],
  ],
  // Indonesia / SE Asia islands
  [
    [742, 286], [822, 288], [832, 308], [750, 308],
  ],
  // Australia
  [
    [775, 336], [860, 336], [888, 382], [856, 420], [786, 412], [758, 372],
  ],
];

function pointInPolygon(x: number, y: number, poly: Array<[number, number]>) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 0.0001) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

const DOT_STEP = 16;
const MAP_DOTS: Array<{ x: number; y: number }> = [];
for (let y = 38; y <= 440; y += DOT_STEP) {
  for (let x = 90; x <= 900; x += DOT_STEP) {
    if (LAND_POLYGONS.some((poly) => pointInPolygon(x, y, poly))) {
      MAP_DOTS.push({ x, y });
    }
  }
}

const SHIPPING_ARCS: Array<{ from: [number, number]; to: [number, number]; d: string }> = [
  { from: [265, 175], to: [495, 138], d: 'M 265 175 Q 380 86 495 138' },
  { from: [495, 138], to: [618, 222], d: 'M 495 138 Q 565 162 618 222' },
  { from: [618, 222], to: [752, 288], d: 'M 618 222 Q 690 245 752 288' },
  { from: [752, 288], to: [842, 185], d: 'M 752 288 Q 815 248 842 185' },
  { from: [265, 175], to: [842, 185], d: 'M 265 175 Q 550 28 842 185' },
];

export default function WorldMapHubs() {
  const [activeHub, setActiveHub] = useState<GlobalHub>(GLOBAL_HUBS[0]);

  return (
    <div className="relative mt-10 w-full select-none">
      {/* Hub Quick Selector Pills */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
          Select a global port hub to inspect details
        </p>
        <div className="flex flex-wrap gap-2">
          {GLOBAL_HUBS.map((hub) => {
            const isActive = hub.id === activeHub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHub(hub)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FF9500] text-[#0B1426] shadow-lg shadow-[#FF9500]/25'
                    : 'border border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                }`}
              >
                {hub.city} · {hub.portCode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dotted World Map Container */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#08101E]/90 p-3 sm:p-6">
        <svg
          viewBox="0 0 980 460"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive dotted world map showing Movexa international logistics hubs"
        >
          {/* Faint shipping trade lane arcs */}
          {SHIPPING_ARCS.map((arc, i) => (
            <path
              key={i}
              d={arc.d}
              fill="none"
              stroke="rgba(123, 97, 255, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="5 6"
            />
          ))}

          {/* Dotted Continents */}
          {MAP_DOTS.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={2.9}
              fill="#334563"
              opacity={0.78}
            />
          ))}

          {/* Glowing Hub Markers */}
          {GLOBAL_HUBS.map((hub) => {
            const isSelected = hub.id === activeHub.id;
            return (
              <g
                key={hub.id}
                onClick={() => setActiveHub(hub)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveHub(hub);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${hub.city}, ${hub.country} hub`}
                className="cursor-pointer outline-none"
              >
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 22 : 14}
                  fill="#FF9500"
                  opacity={isSelected ? 0.24 : 0.14}
                  className={isSelected ? 'animate-ping' : ''}
                  style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 10 : 7}
                  fill={isSelected ? '#FF9500' : '#7B61FF'}
                  stroke="#08101E"
                  strokeWidth="2.5"
                />
                <circle cx={hub.x} cy={hub.y} r={3} fill="#FFFFFF" />
                <text
                  x={hub.x}
                  y={hub.y + (hub.id === 'singapore' ? 24 : -15)}
                  textAnchor="middle"
                  fill={isSelected ? '#FFD22E' : '#9EBAD6'}
                  fontSize="12"
                  fontWeight={isSelected ? '700' : '600'}
                >
                  {hub.city}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Hub Detail Bar — docked cleanly BELOW map so zero continents or pins are obstructed */}
        <div
          key={activeHub.id}
          className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#7B61FF] p-5 text-white shadow-xl shadow-[#7B61FF]/25 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center">
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-28">
              <Image
                src={activeHub.image}
                alt={`${activeHub.city} container terminal`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  <MapPin className="h-3 w-3" /> {activeHub.portCode}
                </span>
                <span className="text-xs font-medium text-white/85">{activeHub.hours}</span>
              </div>
              <h4 className="mt-1.5 text-lg font-bold leading-tight">
                {activeHub.city}, {activeHub.country}
              </h4>
              <p className="mt-0.5 text-xs leading-snug text-white/90 sm:text-sm">
                {activeHub.address}
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 items-center justify-between gap-4 border-t border-white/20 pt-3 sm:w-auto sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div className="text-xs">
              <p className="text-white/75">Direct Hub Desk</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <Phone className="h-3.5 w-3.5" /> {activeHub.phone}
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#7B61FF]">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
