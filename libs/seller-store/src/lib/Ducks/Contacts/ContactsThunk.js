
// export const getOrdersFromServer = (payload) => async (dispatch) => {
//   try {
//     const {buyerID, pageNo, pageSize} = payload;

//       dispatch(getOrdersSuccess({orders: ordersList}));

//     // Analytics.track('otp_verified', {mobile: payload.mobile});
//   } catch (err) {
//     dispatch(getOrdersFailed(err.toString()));
//     console.log(err);
//     ToastAndroid.showWithGravityAndOffset(
//       'Error getting Orders.',
//       ToastAndroid.LONG,
//       ToastAndroid.BOTTOM,
//       0,
//       150,
//     );
//   }
// };
