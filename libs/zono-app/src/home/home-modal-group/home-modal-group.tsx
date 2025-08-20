import React, { forwardRef, Ref, useCallback } from 'react';
import { DateRangeInDate, HomeModalGroupRef } from '../../types';
import { TeamInviteWelcomeModal } from '../../auth-stack';
import { SalesClockInNOutModal } from './sales-clock-in-out-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  getActiveVisitId,
  getCurrentTripId,
  getIsFirstTimeHome,
  getUserData,
  getWorkspace,
  store,
  updateUser,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getFormattedName } from '../../helpers';
import { DatePickerModal } from '../../common';
import { useCheckLocation } from '../../hooks';
import { ActiveCheckInModal, WorkspacesListModal } from '../../sales-stack';
import { useFocusEffect } from '@react-navigation/native';
import { Strings } from '../../locales';
import { isNull } from 'lodash';
import moment from 'moment';

interface HomeModalGroupProps {
  dateRange: DateRangeInDate;
  setDateRange: React.Dispatch<React.SetStateAction<DateRangeInDate>>;
  onWorkspaceModalClose?: () => void;
}

export const HomeModalGroup = forwardRef(
  (props: HomeModalGroupProps, ref: Ref<HomeModalGroupRef>) => {
    const { dateRange, setDateRange, onWorkspaceModalClose } = props;
    const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
    const salesClockinRef = React.useRef<BottomSheetModal>(null);
    const activeCheckinRef = React.useRef<BottomSheetModal>(null);
    const showWorkspaceListRef = React.useRef<BottomSheetModal>(null);

    const workspace = getWorkspace(store.getState());
    const workspaceName = getFormattedName(workspace?.spaceName || '');
    const userData = getUserData(store.getState());
    const userName = getFormattedName(userData?.firstName || '');
    const tripId = useAppSelector(getCurrentTripId);
    const visitId = useAppSelector(getActiveVisitId);
    const [clockInHeadingTxt, setClockInHeadingTxt] = React.useState(
      Strings.CONFIRM_CLOCK_IN,
    );
    const isFirstTimeHome = useAppSelector(getIsFirstTimeHome);

    const [openDateRange, setOpenDateRange] = React.useState(false);

    const isClockout = React.useMemo(() => !isNull(tripId), [tripId]);

    const { checkLocationPermission } = useCheckLocation({
      onSuccess: () => {
        salesClockinRef.current?.present();
      },
    });

    React.useImperativeHandle(ref, () => ({
      showTeamInviteModal: () => teamInviteWecomeRef.current?.present(),
      showClockinModal: (txt?: string) => {
        if (txt) {
          setClockInHeadingTxt(txt);
        } else {
          setClockInHeadingTxt(Strings.CONFIRM_CLOCK_IN);
        }
        checkLocationPermission();
      },
      showDatePickerModal: setOpenDateRange,
      showActiveCheckinModal: () => activeCheckinRef.current?.present(),
      showWorkspaceModal: () => showWorkspaceListRef.current?.present(),
      closeWorkspaceModal: () => showWorkspaceListRef.current?.dismiss(),
    }));

    const onTeamInviteOkayPress = () => {
      dispatch(
        updateUser({
          ...userData,
          newUser: false,
        }),
      );
      teamInviteWecomeRef.current?.close();
    };

    const onDismiss = React.useCallback(() => {
      setOpenDateRange(false);
    }, [setOpenDateRange]);

    const onConfirm = React.useCallback(
      ({ startDate, endDate }) => {
        setOpenDateRange(false);
        setDateRange({
          startDate: moment(startDate).startOf('day').toDate(),
          endDate: moment(endDate).endOf('day').toDate(),
        });
      },
      [setOpenDateRange, setDateRange],
    );

    useFocusEffect(
      useCallback(() => {
        if (visitId && isFirstTimeHome) {
          activeCheckinRef.current?.present();
        }
      }, [visitId, isFirstTimeHome]),
    );

    return (
      <React.Fragment>
        <TeamInviteWelcomeModal
          ref={teamInviteWecomeRef}
          userName={userName}
          workspaceName={workspaceName}
          onOkayPress={onTeamInviteOkayPress}
        />
        <SalesClockInNOutModal
          ref={salesClockinRef}
          clockInHeadingTxt={clockInHeadingTxt}
          isClockOutType={isClockout}
        />
        <ActiveCheckInModal ref={activeCheckinRef} variant="home" />
        <DatePickerModal
          locale="en"
          mode="range"
          visible={openDateRange}
          onDismiss={onDismiss}
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
          onConfirm={onConfirm}
          saveLabel="apply"
          label={Strings.SELECT_RANGE}
        />
        <WorkspacesListModal
          ref={showWorkspaceListRef}
          onBackdropPress={() => onWorkspaceModalClose?.()}
        />
      </React.Fragment>
    );
  },
);
