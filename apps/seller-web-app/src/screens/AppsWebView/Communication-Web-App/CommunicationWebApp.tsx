import { store } from '@zonofi/seller-store';
import React, { Suspense } from 'react';
import { Text, View } from 'react-native';
// const CommunicationWebApp = React.lazy(
//   () => import('communication-web-app/Module')
// );

interface CommunicationWebAppScreen { }

export const CommunicationWebAppScreen: React.FC<
  CommunicationWebAppScreen
> = ({ }) => {
  const storeData = store.getState();
  // return (
  //   // <Suspense fallback={<Text>...LOADING</Text>}>
  //   //   <View style={{ flex: 1, backgroundColor: 'red', height: 600 }}>
  //   //     <CommunicationWebApp passedValue={234} storeData={storeData} />
  //   //     {/* <Text>yuyugyug</Text> */}
  //   //   </View>
  //   // </Suspense>
  //   null;
  // );
  return null
};
