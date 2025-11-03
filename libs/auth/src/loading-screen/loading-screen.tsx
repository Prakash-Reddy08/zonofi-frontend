import React, { useEffect } from 'react';
import './loading-screen.scss';
import { GIFS } from '../assets';
export const LoadingScreen: React.FC = () => {
  // const workspace = useAppSelector(getWorkspace);

  // useEffect(() => {
  //   if (workspace && !isEmpty(workspace)) {
  //     window.location.href = 'seller/orders';
  //   }
  // }, [workspace]);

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
