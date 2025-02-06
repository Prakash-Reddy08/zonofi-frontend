import React, { forwardRef, Ref } from 'react';
import { DateRangeInDate, HomeModalGroupRef } from '../../types';
import { TeamInviteWelcomeModal } from '../../auth-stack';
import { SalesClockinModal } from './sales-clockin-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  getUserData,
  getWorkspace,
  store,
  updateUser,
} from '@zonofi/seller-rtk-store';
import { getFormattedName } from '../../helpers';
import { DatePickerModal } from '../../common';
import { useCheckLocation } from '../../hooks';

interface HomeModalGroupProps {
  dateRange: DateRangeInDate;
  setDateRange: React.Dispatch<React.SetStateAction<DateRangeInDate>>;
}

export const HomeModalGroup = forwardRef(
  (props: HomeModalGroupProps, ref: Ref<HomeModalGroupRef>) => {
    const { dateRange, setDateRange } = props;
    const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
    const salesClockinRef = React.useRef<BottomSheetModal>(null);
    const workspace = getWorkspace(store.getState());
    const workspaceName = getFormattedName(workspace?.spaceName || '');
    const userData = getUserData(store.getState());
    const userName = getFormattedName(userData?.firstName || '');
    const [openDateRange, setOpenDateRange] = React.useState(false);
    const { checkLocationPermission } = useCheckLocation({
      onSuccess: () => {
        salesClockinRef.current?.present();
      },
    });
    React.useImperativeHandle(ref, () => ({
      showTeamInviteModal: () => teamInviteWecomeRef.current?.present(),
      showClockinModal: checkLocationPermission,
      showDatePickerModal: setOpenDateRange,
    }));

    const onTeamInviteOkayPress = () => {
      dispatch(
        updateUser({
          ...userData,
          newUser: false,
        })
      );
      teamInviteWecomeRef.current?.close();
    };

    const onDismiss = React.useCallback(() => {
      setOpenDateRange(false);
    }, [setOpenDateRange]);

    const onConfirm = React.useCallback(
      ({ startDate, endDate }) => {
        setOpenDateRange(false);
        setDateRange({ startDate: startDate, endDate: endDate });
      },
      [setOpenDateRange, setDateRange]
    );

    return (
      <React.Fragment>
        <TeamInviteWelcomeModal
          ref={teamInviteWecomeRef}
          userName={userName}
          workspaceName={workspaceName}
          onOkayPress={onTeamInviteOkayPress}
        />
        <SalesClockinModal ref={salesClockinRef} />
        <DatePickerModal
          locale="en"
          mode="range"
          visible={openDateRange}
          onDismiss={onDismiss}
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
          onConfirm={onConfirm}
          saveLabel="apply"
          label="Select Range"
        />
      </React.Fragment>
    );
  }
);
