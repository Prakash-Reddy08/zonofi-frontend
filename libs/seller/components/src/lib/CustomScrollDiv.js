import React, { useState, useCallback, useEffect, useRef } from 'react';
// import './onHoverStyle.css';

export default function CustomScrollDiv({
  children,
  className,
  style,
  ...restProps
}) {
  return (
    <div className={'scrollhost-container'} style={{ height: style.height }}>
      <div className={'scrollhost'} {...restProps}>
        {children}
      </div>
    </div>
  );
}
