import React from 'react';

/**
 * Custom vector ornaments inspired by Riau-Bengkalis traditional motifs:
 * - Pucuk Rebung (Chevron Bamboo Shoot - symbol of growth & engineering resilience)
 * - Bunga Melayu / Kundur (Floral Rosette - cultural elegance of Tenun Lejo)
 * - Selembayung / Ombak Pesisir (Coastal Marine Wave - Selat Melaka identity)
 */

export const PucukRebungOrnament: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 24,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <path
      d="M12 2L15 8L21 9L16.5 13.5L18 19.5L12 16L6 19.5L7.5 13.5L3 9L9 8L12 2Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M12 6L13.5 10L17.5 10.5L14.5 13.5L15.5 17.5L12 15.5L8.5 17.5L9.5 13.5L6.5 10.5L10.5 10L12 6Z"
      fill={color}
      fillOpacity="0.2"
    />
  </svg>
);

export const BungaMelayuOrnament: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 24,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <circle cx="12" cy="12" r="3" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.5" />
    <path
      d="M12 3C12 3 14 7 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7 12 3 12 3Z"
      fill={color}
      fillOpacity="0.15"
      stroke={color}
      strokeWidth="1.2"
    />
    <path
      d="M12 21C12 21 14 17 14 15C14 13.9 13.1 13 12 13C10.9 13 10 13.9 10 15C10 17 12 21 12 21Z"
      fill={color}
      fillOpacity="0.15"
      stroke={color}
      strokeWidth="1.2"
    />
    <path
      d="M3 12C3 12 7 14 9 14C10.1 14 11 13.1 11 12C11 10.9 10.1 10 9 10C7 10 3 12 3 12Z"
      fill={color}
      fillOpacity="0.15"
      stroke={color}
      strokeWidth="1.2"
    />
    <path
      d="M21 12C21 12 17 14 15 14C13.9 14 13 13.1 13 12C13 10.9 13.9 10 15 10C17 10 21 12 21 12Z"
      fill={color}
      fillOpacity="0.15"
      stroke={color}
      strokeWidth="1.2"
    />
    <circle cx="12" cy="12" r="1.5" fill={color} />
  </svg>
);

export const CoastalWaveOrnament: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 24,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <path
      d="M2 12C5 9 7 9 10 12C13 15 15 15 18 12C20 10 22 10 23 11"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 16C5 13 7 13 10 16C13 19 15 19 18 16C20 14 22 14 23 15"
      stroke={color}
      strokeWidth="1.5"
      strokeOpacity="0.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AcademicCrestOrnament: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 24,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <path
      d="M12 3L2 8L12 13L22 8L12 3Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.15"
    />
    <path
      d="M6 10.5V16C6 17.5 8.7 19 12 19C15.3 19 18 17.5 18 16V10.5"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 8V15"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
