import { CommonActions } from '@react-navigation/native';
import { navigationRef } from './navigation-service';
import { ZONOAPPROUTES } from '../constants';

export const forceAppReload = () => {
  navigationRef.current?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: ZONOAPPROUTES.SIDE_DRAWER_STACK }], // Replace with your initial screen name
    })
  );
};
