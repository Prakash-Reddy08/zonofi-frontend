import {ToastAndroid} from 'react-native';
// import { Api } from '../../State/Middlewares';;;
import {updateUser} from './UserSlice';
import Api from 'axios';

export const updateUserToServer = (payload) => async (dispatch) => {
  const {userObj, isFirstName} = payload;
  try {
    const response = await Api.put('/users', userObj);
    console.log('response3432', response.data);
    if (response.data) {
      let userData = {};
      if (isFirstName) {
        userData = {
          firstName: userObj.firstName,
          name: userObj.firstName,
          avatar: userObj.avatar,
          localAvatar: userObj.localAvatar,
          id: userObj.id,
        };
      } else {
        userData = {
          id: userObj.id,
          city: userObj.city,
          address: userObj.address,
          attributes: {
            location: userObj.location,
          },
        };
      }
      dispatch(updateUser(userData));

      payload.successCallBack();
    } else {
      //console.log(error);
      ToastAndroid.showWithGravityAndOffset(
        'Error getting Communities.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        0,
        150,
      );
    }
    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    console.log(err);
    ToastAndroid.showWithGravityAndOffset(
      'Error getting Orders.',
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      0,
      150,
    );
  }
};
