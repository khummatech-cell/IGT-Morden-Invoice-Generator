
import React from 'react';

export const COLORS = {
  primary: '#3b82f6',
  secondary: '#64748b',
  success: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
};

export const THEMES = {
  light: { bg: 'bg-gray-50', sidebar: 'bg-white', text: 'text-gray-900', muted: 'text-gray-500' },
  dark: { bg: 'bg-gray-900', sidebar: 'bg-gray-800', text: 'text-white', muted: 'text-gray-400' },
  midnight: { bg: 'bg-[#0f172a]', sidebar: 'bg-[#1e293b]', text: 'text-slate-100', muted: 'text-slate-400' },
  emerald: { bg: 'bg-emerald-50', sidebar: 'bg-white', text: 'text-emerald-950', muted: 'text-emerald-700' }
};

export const MOCK_USERS = [
  { id: '1', name: 'Alex Thompson', role: 'Admin', avatar: 'https://picsum.photos/seed/alex/100/100', email: 'alex@igt.com' },
];

export const LogoIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DeveloperLogo = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 10L10 12L7 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
