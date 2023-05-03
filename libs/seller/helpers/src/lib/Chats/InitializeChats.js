
// removed seller store

// import {
//   userOperations,
//   pubnubOperations,
//   dispatch,
// } from '@zonofi/seller-store';
import { localStorage, queue } from '../../lib';
// import { queue } from '../Middlewares';

export const initialize = async () => {
  // let user = userOperations.getUser();
  // if (user && queue) {
  //   queue.rehydrateQueueMessages(user.id);
  //   // if (user.isGroupSyncDone) {
  //   const fcmToken = await localStorage.getItem('fcmToken');

  //   dispatch(
  //     pubnubOperations.toggleConnection({
  //       userId: user.id,
  //       fcmToken: fcmToken || '',
  //       // fcmToken: '',
  //     })
  //   );
  //   if (fcmToken) {
  //     dispatch(
  //       pubnubOperations.addFCMChannel({
  //         fcmToken: fcmToken || '',
  //       })
  //     );
  //   }

    // }
  // }
};
