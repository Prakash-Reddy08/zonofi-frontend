import React, { Ref, useCallback, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomSheetModalWrapper,
  GradientButton,
  Text,
  Toast,
} from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { DateRangeFilter } from '../smart-filter/date-range-filter';
import {
  DateRangeFilterItem,
  ErrorVariants,
  MobileSiftScreen,
  dispatch,
  getMobileFilterByScreen,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useSmartFilter } from '../smart-filter/use-smart-filter';
import { useFocusEffect } from '@react-navigation/native';
import { FilterSelectionItemOptions, InviteUserType } from '../types';
import { updateFilterItem } from '../smart-filter';
import { DownloadFileUrlData, useDownloadFile } from '../hooks';
import ReactNativeBlobUtil from 'react-native-blob-util';
import moment from 'moment';

interface ActivityDownloadModalProps {
  onBackdropPress: () => void;
}
const screen = MobileSiftScreen.DAYBOOK;
const DOWNLOAD_FORMAT = 'xlsx';
const downloadDirPath = ReactNativeBlobUtil.fs.dirs.DownloadDir;

export const ActivityDownloadModal = React.forwardRef(
  (props: ActivityDownloadModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress } = props;

    // Selectors
    const { filters = {} } =
      useAppSelector(getMobileFilterByScreen(screen)) || {};
    const { dateRange } = filters;
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const userData = useAppSelector(getUserData);

    // Hooks and Constants
    const loggedInUserType = useGetLoggedInUserType();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

    // File Download Hook
    const { downloadFile, isLoading } = useDownloadFile({
      downloadFormat: DOWNLOAD_FORMAT,
      saveFilePath: downloadDirPath,
      onClose: () => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.DOWNLOAD_FAILED,
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      },
      onSuccess: () => ref?.current?.close(),
    });

    // Filter Initialization
    const { initializeFilters } = useSmartFilter(MobileSiftScreen.DAYBOOK);
    useFocusEffect(
      useCallback(() => {
        initializeFilters({});
      }, [])
    );

    // Handlers
    const onItemPress = useCallback(
      (updateKey: FilterSelectionItemOptions, state: DateRangeFilterItem) => {
        updateFilterItem(screen, filters, updateKey, state);
      },
      [filters]
    );

    const onDownloadPress = useCallback(() => {
      const startDate = moment(dateRange?.startDate).format('YYYY-MM-DD');
      const endDate = moment(dateRange?.endDate).format('YYYY-MM-DD');
      const fileName = `salesmen_detail_report_${startDate}_to_${endDate}`;

      downloadFile({
        filename: fileName,
        method: 'POST',
        url: `hub/reports/api/v1/salesmen-detail-report/download`,
        body: {
          sellerWorkspaceId:
            loggedInUserType === InviteUserType.DISTRIBUTOR
              ? selectedPrincipal.principalWorkspaceId
              : workspaceId,
          startDate: startDate,
          endDate: endDate,
          ...(loggedInUserType === InviteUserType.SALES_LOWER
            ? { teamMemberId: userData?.inviteId }
            : {}),
        },
        isShare: true,
        shareTitle: Strings.SHARE_ACTIVITY_SUMMARY,
      } as DownloadFileUrlData);
    }, [loggedInUserType]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].dimGray,
        }}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].whisperBlue,
        }}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.pH20,
              globalStyles.mV12,
            ]}
          >
            <TouchableOpacity activeOpacity={0.7} onPress={onBackdropPress}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <View style={[[globalStyles.centerItem, { left: 5 }]]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.DOWNLOAD_REPORT}
              </Text>
            </View>
          </View>
          <Toast />
          {dateRange && (
            <View
              style={[
                globalStyles.pH10,
                globalStyles.pB10,
                globalStyles.mH12,
                globalStyles.mT10,
                globalStyles.borderRd12,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <DateRangeFilter
                data={dateRange}
                onItemPress={onItemPress}
                needFilterHeading={false}
              />
            </View>
          )}
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posBottom20,
              globalStyles.posLeft16,
              globalStyles.posRight16,
            ]}
          >
            <GradientButton
              onPress={onDownloadPress}
              text={Strings.DOWNLOAD}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient
              )}
              disabled={false}
              isLoading={isLoading}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
