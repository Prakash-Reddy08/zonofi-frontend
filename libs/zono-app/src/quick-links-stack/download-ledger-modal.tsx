import React, { Ref, forwardRef, useMemo } from 'react';
import { BottomSheetModalWrapper, DownloadView } from '../common';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { Strings } from '../constants';
import { DownloadFileUrlData } from '../hooks';
import moment from 'moment';
import {
  getQueryParams,
  getSelectedPrincipalAccount,
  store,
} from '@zonofi/seller-rtk-store';
import { globalStyles } from '../styles';

interface DownloadLedgerModalProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}
export const DownloadLedgerModal = forwardRef(
  (props: DownloadLedgerModalProps, ref: Ref<BottomSheetModal>) => {
    const { dateRange } = props;

    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref?.current?.close();
    };

    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const fileName = `ledger_${moment(dateRange.startDate).format(
      'DDMMYY'
    )}_${moment(dateRange.endDate).format('DDMMYY')}`;
    const subText = `${Strings.STATEMEMT_FROM} ${moment(
      dateRange.startDate
    ).format('DD MMMM')} - ${moment(dateRange.endDate).format('DD MMMM')}`;
    const params = {
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      downloadContentType: 'csv',
    };

    const generateDownloadPayload = (_: string) =>
      ({
        url: `invoiceservice/partyaccountbook/list/download?${getQueryParams(
          params
        )}`,
        filename: fileName,
        method: 'GET',
      } as DownloadFileUrlData);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <DownloadView
            title={Strings.DOWNLOAD_STATEMEMTS}
            data={[
              {
                id: '',
                itemName: Strings.X_FILE.replace('X', 'CSV'),
                subText: subText,
              },
            ]}
            generateDownloadPayload={generateDownloadPayload}
            onClose={onClose}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
