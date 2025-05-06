import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { BackHandler, Platform, ToastAndroid } from 'react-native';
import { Strings } from '../constants';
import { isAndroid } from '@zonofi/common';

export const useBackPressExitApp = () => {
  const [backPressCount, setBackPressCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        if (backPressCount === 0) {
          setBackPressCount(1);
          if (isAndroid()) {
            ToastAndroid.show(Strings.BACK_PRESS_EXIT_TEXT, ToastAndroid.SHORT);
          }

          // Reset the backPressCount after 2 seconds
          setTimeout(() => {
            setBackPressCount(0);
          }, 2000);

          return true; // Prevent default back action
        }

        if (backPressCount === 1) {
          BackHandler.exitApp(); // Exit the app on the second back press
        }

        return true; // Prevent the default back action
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove(); // Clean up the back handler on component unmount
    }, [backPressCount])
  );
};
