import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Mini, StationLabel, TimeBadge, teal, gold} from './kit';
import {sans} from './fonts';

const ease = Easing.bezier(0.16, 1, 0.3, 1);

type Cell = {x: number; y: number; h: number};

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const cells: Cell[] = [];
for (let y = 0; y < 14; y++) {
  for (let x = 0; x < 22; x++) {
    if (x % 5 === 0 || y % 4 === 0 || y > 11) continue;
    const n = hash(x, y);
    const tower = x > 15 && n > 0.4;
    cells.push({x, y, h: tower ? 78 + n * 120 : 14 + n * 46});
  }
}

type Cam = {scale: number; panX: number; panY: number};

const project = (x: number, y: number, z: number, cam: Cam) => ({
  x: cam.panX + (x - y) * 36 * cam.scale,
  y: cam.panY + ((x + y) * 17 - z) * cam.scale,
});

const poly = (points: {x: number; y: number}[]) => points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

const face = (x: number, y: number, w: number, d: number, z0: number, z1: number, cam: Cam, which: 'top' | 'left' | 'right') => {
  if (which === 'top') {
    return poly([project(x, y, z1, cam), project(x + w, y, z1, cam), project(x + w, y + d, z1, cam), project(x, y + d, z1, cam)]);
  }
  if (which === 'left') {
    return poly([project(x, y + d, z0, cam), project(x + w, y + d, z0, cam), project(x + w, y + d, z1, cam), project(x, y + d, z1, cam)]);
  }
  return poly([project(x + w, y, z0, cam), project(x + w, y + d, z0, cam), project(x + w, y + d, z1, cam), project(x + w, y, z1, cam)]);
};

const clockFor = (second: number) => {
  if (second < 1.15) return {time: '6:05 am', bikes: '21 bikes'};
  if (second < 2.35) return {time: '6:15 am', bikes: '20 bikes'};
  if (second < 4.4) return {time: '6:45 am', bikes: '18 bikes'};
  if (second < 8) return {time: '6:40 am', bikes: '20 bikes'};
  if (second < 52.4) return {time: '5:45 am', bikes: '24 bikes'};
  if (second < 54.2) return {time: '6:15 am', bikes: '20 bikes'};
  return {time: '7:05 am', bikes: '6 bikes'};
};

export const CityMap: React.FC<{second: number; night?: boolean}> = ({second, night = false}) => {
  const cam: Cam = {
    scale: interpolate(second, [0, 3.2, 4.2, 51, 55.6], [2.2, 2.45, 2.6, 2.25, 2.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}),
    panX: interpolate(second, [0, 4, 51, 55.8], [700, 520, 740, 460], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    panY: interpolate(second, [0, 4, 51, 55.8], [90, 20, 110, -30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  };
  const route = [
    [6.2, 4.2],
    [8.4, 4.6],
    [10.2, 6.1],
    [12.6, 6.4],
    [14.8, 8.2],
    [16.6, 9.1],
  ];
  const routePoints = route.map(([x, y]) => project(x, y, 8, cam));
  const routeD = routePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const draw = interpolate(second, [1.3, 3.6, 52.2, 55.2], [0, 1, 0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const clock = clockFor(second);
  const showCanal = second > 1.35 && second < 4.2;
  const fern = project(6.2, 4.2, 36, cam);
  const canal = project(16.6, 9.1, 30, cam);
  const top = night ? '#d5d0e4' : '#f3eee6';
  const left = night ? '#b7b3c9' : '#ddd4c8';
  const right = night ? '#e7e3f0' : '#f7f3ee';
  const ground = night ? '#9aa4c4' : '#e7e0d4';
  const sky = ground;

  return (
    <div style={{position: 'absolute', inset: 0, background: sky, overflow: 'hidden'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <polygon points={poly([project(-40, -30, 0, cam), project(60, -30, 0, cam), project(60, 40, 0, cam), project(-40, 40, 0, cam)])} fill={ground} />
        <polygon points={poly([project(-6, 12.15, 1, cam), project(28, 12.15, 1, cam), project(28, 15.4, 1, cam), project(-6, 15.4, 1, cam)])} fill={night ? '#7f92b8' : '#b7c3c4'} />
        {cells.map((cell) => (
          <g key={`${cell.x}-${cell.y}`}>
            <polygon points={face(cell.x, cell.y, 0.78, 0.78, 0, cell.h, cam, 'left')} fill={left} />
            <polygon points={face(cell.x, cell.y, 0.78, 0.78, 0, cell.h, cam, 'right')} fill={right} />
            <polygon points={face(cell.x, cell.y, 0.78, 0.78, 0, cell.h, cam, 'top')} fill={top} />
          </g>
        ))}
        {cells.filter((_, i) => i % 4 === 0).map((cell) => {
          const p = project(cell.x + 0.15, cell.y + 0.7, 10, cam);
          return <circle key={`tree-${cell.x}-${cell.y}`} cx={p.x} cy={p.y} r={11 * cam.scale} fill={night ? '#8ea48a' : '#b7c7a4'} />;
        })}
        {[
          [6.2, 4.2],
          [9.2, 6.2],
          [12.4, 5.2],
          [14.2, 8.2],
          [16.6, 9.1],
          [4.2, 7.2],
          [18.2, 6.2],
        ].map(([x, y], i) => {
          const p = project(x, y, 6, cam);
          const r = (i === 0 ? 18 : 11) * cam.scale;
          return (
            <g key={`st-${i}`}>
              <circle cx={p.x} cy={p.y} r={r + 7} fill="none" stroke={teal} strokeWidth={3} />
              <circle cx={p.x} cy={p.y} r={r} fill={i === 0 ? '#f2d15a' : teal} opacity={0.9} />
            </g>
          );
        })}
        <path d={routeD} fill="none" stroke={teal} strokeWidth={7 * cam.scale} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - draw)} />
      </svg>
      <div style={{position: 'absolute', left: 70, top: 54}}>
        <TimeBadge time={clock.time} />
      </div>
      <div style={{position: 'absolute', left: fern.x - 70, top: fern.y - 92}}>
        <StationLabel title="Fernhill" sub={clock.bikes} />
      </div>
      {showCanal ? (
        <div style={{position: 'absolute', left: canal.x - 20, top: canal.y - 88}}>
          <StationLabel title="Canal Street" sub="6 bikes" />
        </div>
      ) : null}
    </div>
  );
};

export const DockView: React.FC<{second: number}> = ({second}) => {
  const pop = interpolate(second, [57.5, 58.1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#e7f0ee, #f7f4ee 46%, #d5e4ea)', overflow: 'hidden', fontFamily: sans}}>
      <div style={{position: 'absolute', left: 80, top: 80, width: 180, height: 120, borderRadius: 70, background: '#d5e4d4'}} />
      <div style={{position: 'absolute', right: 160, top: 40, width: 220, height: 90, borderRadius: 60, background: '#fff', opacity: 0.8}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, height: 26, background: teal}} />
      <div style={{position: 'absolute', left: 180, top: 250, width: 760, height: 70, background: '#f7f7f5', borderRadius: 8, boxShadow: '0 10px 0 #e4e0d8'}} />
      {Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: 620 + i * 42, top: 168, width: 28, height: 92, background: '#f4f1ea', borderRadius: 8, borderTop: '10px solid #1c1c1c'}} />
      ))}
      <div style={{position: 'absolute', left: 150, top: 300, width: 280, height: 150, borderRadius: '140px 140px 40px 40px', background: '#8fb59a'}} />
      <div style={{position: 'absolute', right: 180, top: 250, width: 240, height: 160, borderRadius: '120px 120px 30px 30px', background: '#c5d7c4'}} />
      <div style={{position: 'absolute', left: 210, top: 250, width: 250, height: 180, borderRadius: 120, border: '16px solid #f0b429', boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 300, top: 250, background: '#fff', borderRadius: 12, padding: '10px 14px', boxShadow: '0 10px 24px rgba(0,0,0,0.08)'}}>
        <div style={{fontWeight: 600, fontSize: 28}}>Fernhill</div>
        <div style={{color: gold, fontWeight: 600, fontSize: 22}}>Empty at 8:15</div>
      </div>
      <svg width="64" height="64" viewBox="0 0 64 64" style={{position: 'absolute', left: 560, top: 150}}>
        <rect width="64" height="64" rx="10" fill={teal} />
        <circle cx="20" cy="44" r="8" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="46" cy="44" r="8" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M20 44 L30 28 L40 28 L46 44 M30 28 L34 44 L40 28" fill="none" stroke="#fff" strokeWidth="3" />
      </svg>
      <div style={{position: 'absolute', left: 760, top: 250, width: 640, background: '#fff', borderRadius: 22, boxShadow: '0 16px 40px rgba(0,0,0,0.08)', padding: '22px 26px', opacity: pop, transform: `translateY(${(1 - pop) * 16}px)`}}>
        <div style={{fontSize: 28, lineHeight: 1.35}}>
          <span style={{background: '#d9ecfb', borderRadius: 8, padding: '0 6px'}}>@Assistant</span> Hold on the empty dock a beat
        </div>
        <div style={{marginTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 22}}>
          <span><Mini name="check" /> Send to Assistant</span>
          <span>↑</span>
        </div>
      </div>
    </div>
  );
};
