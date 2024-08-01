import {
  SharedIntent,
  dispatch,
  getIsAuthenticated,
  updateSharedIntent,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { DeviceEventEmitter } from 'react-native';
import ShareIntent from '../native-modules/share-intent';

interface props {
  onUpdateIntent?: () => void;
}
export const useShareIntent = ({ onUpdateIntent }: props) => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  React.useEffect(() => {
    const handleShareFile = (sharedIntent: SharedIntent) => {
      dispatch(updateSharedIntent(sharedIntent));
      isAuthenticated && onUpdateIntent?.();
    };

    const subscriptionSingle = DeviceEventEmitter.addListener(
      'ShareFile',
      handleShareFile
    );

    ShareIntent?.getIntent().then((intent) => {
      if (intent) {
        handleShareFile(intent);
      }
    });

    return () => {
      subscriptionSingle.remove();
    };
  }, [isAuthenticated]);
};
