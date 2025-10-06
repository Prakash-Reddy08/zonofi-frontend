import { CSSProperties } from 'react';

export const arrowDirectionMap: Record<string, CSSProperties> = {
  'left-start': { top: '25px', left: '-8px' },
  'right-start': { top: '12px', right: '-8px' },
  'left-end': { bottom: '12px', left: '-9px' },
  'right-end': { bottom: '12px', right: '-9px' },
  'right-center': { top: '40%', right: '-8px' },
  'top-start': { left: '12px', top: '-7px' },
  'top-end': { right: '25px', top: '-7px' },
  'bottom-start': { left: '12px', bottom: '-9px' },
  'bottom-center': { left: '45%', bottom: '-12px' },
  'bottom-end': { right: '12px', bottom: '-9px' },
};
