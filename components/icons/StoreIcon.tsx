import React from 'react';

export const StoreIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}>
    <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M13.5 21v-7.5A.75.75 0 0114.25 12h.75a.75.75 0 01.75.75v7.5m0 0H21A.75.75 0 0021.75 20.25V8.25A.75.75 0 0021 7.5h-2.25m0 13.5H3.75a.75.75 0 01-.75-.75V8.25A.75.75 0 013.75 7.5H18a.75.75 0 01.75.75v.528A2.25 2.25 0 0017.25 9h-1.5a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25h1.5a2.25 2.25 0 002.25-2.25v-2.028a.75.75 0 01.75-.75H21a.75.75 0 01.75.75v12A.75.75 0 0121 21h-1.5m0-13.5H3.75" />
  </svg>
);
