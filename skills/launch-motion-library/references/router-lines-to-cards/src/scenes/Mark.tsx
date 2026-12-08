import React from 'react';

// Neutral placeholder mark: a rounded square with a ring cut out. Swap in your own logo.
export function Mark({size, color, cut}: {size: number; color: string; cut: string}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect x={6} y={6} width={88} height={88} rx={24} fill={color} />
      <circle cx={50} cy={50} r={22} fill="none" stroke={cut} strokeWidth={9} />
    </svg>
  );
}
