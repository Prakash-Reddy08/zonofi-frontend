import React from 'react';
import { GIFS } from '../../assets/gifs';
import './loading-screen.scss';
export const LoadingScreen: React.FC = () => {
  console.log('showing loader screen');
  return (
    <div className="loading-container">
      <img
        src={GIFS.LoaderGif}
        alt="loading"
        height={'120px'}
        width={'120px'}
      />
    </div>
  );
};
