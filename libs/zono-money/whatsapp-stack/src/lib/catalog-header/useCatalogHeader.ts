import { useState } from 'react';

export const useCatalogHeader = () => {
  const getName = (name: string) => {
    let words = name.split(' ');
    return words.map((word) => word.charAt(0).toUpperCase()).join('');
  };

  return { getName };
};
