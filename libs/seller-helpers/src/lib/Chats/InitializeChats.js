import { pubnubOperations } from '../../../State/Ducks/Pubnub';
import { userOperations } from '../../../State/Ducks/User';
import localStorage from '../LocalStorage';
import { queue } from '../../../State/Middlewares';
import { dispatch } from '../../../App';

export const initialize = async () => {
  let user = userOperations.getUser();
  if (user) {
    queue.rehydrateQueueMessages(user.id);
    // if (user.isGroupSyncDone) {
    const fcmToken = await localStorage.getItem('fcmToken');

    dispatch(
      pubnubOperations.toggleConnection({
        userId: user.id,
        fcmToken: fcmToken || '',
        // fcmToken: '',
      }),
    );
    if (fcmToken) {
      dispatch(
        pubnubOperations.addFCMChannel({
          fcmToken: fcmToken || '',
        }),
      );
    }

    // }
  }
};
