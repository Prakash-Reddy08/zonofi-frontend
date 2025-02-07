import { BottomSheetView } from '@gorhom/bottom-sheet';
import { getConfigValue } from '@zonofi/common';
import {
  dispatch,
  getCheckinCustomer,
  getCurrentLocation,
  getUserData,
  getWorkspaceId,
  updateTodayVisitedCustomerIds,
  useAppSelector,
  useRecordVisitMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import Geocoder from 'react-native-geocoding';
import PagerView from 'react-native-pager-view';
import { ACTUAL_HEIGHT, Strings } from '../../constants';
import { globalStyles } from '../../styles';
import { CheckInErroView } from './checkin-error-view';
import { CheckInRequestView } from './checkin-request-view';
import { CheckInSuccessView } from './checkin-success-view';

// Initialize with map key API
Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
interface CheckInModalViewProps {
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
  close?: () => void;
}

export const CheckInModalView: React.FC<CheckInModalViewProps> = ({
  handleContentLayout,
  close,
}) => {
  const [post, response] = useRecordVisitMutation();

  const pagerViewRef = React.useRef<PagerView>();
  const userDetails = useAppSelector(getUserData);
  const checkinCustomer = useAppSelector(getCheckinCustomer);
  const checkinLocation = useAppSelector(getCurrentLocation);
  const workspaceId = useAppSelector(getWorkspaceId);

  const onCheckin = (lat: number, lng: number) => {
    post({
      body: {
        teamMemberId: userDetails.inviteId || '',
        customer_Id: checkinCustomer?.id || 's',
        lat: lat?.toString(),
        lng: lng?.toString(),
        visitedDateTime: moment().toISOString(),
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      pagerViewRef?.current?.setPage(1);
      dispatch(
        updateTodayVisitedCustomerIds({
          payload: [checkinCustomer?.id],
        })
      );
    } else if (response?.isError) {
      if (
        // @ts-ignore
        response.error?.data?.message?.message === Strings.DUPLICATE_CHECKIN
      ) {
        dispatch(
          updateTodayVisitedCustomerIds({
            payload: [checkinCustomer?.id],
          })
        );
      }
      pagerViewRef?.current?.setPage(2);
    }
  }, [response]);

  return (
    <BottomSheetView
      style={[globalStyles.flex1]}
      onLayout={handleContentLayout}
    >
      <PagerView
        ref={pagerViewRef}
        initialPage={0}
        scrollEnabled={false}
        style={[{ width: '100%', height: ACTUAL_HEIGHT * 0.79 }]}
        useNext
      >
        <CheckInRequestView
          key={1}
          onCheckin={onCheckin}
          checkinCustomer={checkinCustomer!}
          isLoading={response?.isLoading}
          checkinLocation={checkinLocation!}
          close={close}
        />
        <CheckInSuccessView
          key={2}
          checkinCustomer={checkinCustomer!}
          visitedDateTime={response?.data?.visitedDateTime}
          lat={response?.data?.lat || ''}
          lng={response?.data?.lng || ''}
          closeModal={() => {
            close?.();
          }}
        />
        <CheckInErroView
          key={3}
          error={response.error}
          closeModal={() => {
            close?.();
          }}
        />
      </PagerView>
    </BottomSheetView>
  );
};
