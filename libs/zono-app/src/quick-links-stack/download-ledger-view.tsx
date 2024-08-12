import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { DownloadItem, Text } from '../common';
import {
  dispatch,
  getSelectedPrincipalAccount,
  showToast,
  store,
  useLazyDownloadLedgerQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { downloadFile } from '../helpers';
import { DateRange, ErrorVariants } from '../types';

interface DownloadLedgerViewProps {
  onClose: () => void;
  dateRange: DateRange;
}

export const DownloadLedgerView: React.FC<DownloadLedgerViewProps> = ({
  onClose,
  dateRange,
}) => {
  const [downloadLedger, downloadResponse] = useLazyDownloadLedgerQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const [isDownloadComplete, setIsDownloadComplete] = useState(false);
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

  const queryParamString = Object.keys(params)
    .map((key) => key + '=' + encodeURIComponent(params[key]))
    .join('&');

  const apiEndPoint =
    'invoiceservice/partyaccountbook/list/download?' + queryParamString;

  const onDownload = (type: string) => {
    downloadLedger({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      downloadContentType: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && downloadResponse.data) {
      downloadFile(
        fileName,
        downloadResponse?.originalArgs?.downloadContentType,
        downloadResponse?.data
      );
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: '',
          message: 'Ledger downloaded successfully',
          type: ErrorVariants.SUCCESS,
        })
      );
      setIsDownloadComplete(true);
    }
  }, [downloadResponse]);

  return (
    <View
      style={[
        globalStyles.pV12,
        globalStyles.topBorderR24,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      <View
        style={[globalStyles.pH12, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <TouchableOpacity onPress={onClose}>
          <Icon
            type="antdesign"
            name="close"
            size={22}
            color={colors['lightTheme'].textSecondary}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.DOWNLOAD_STATEMEMTS}
        </Text>
        <View />
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mV10]} />
      <View style={[globalStyles.pH24, globalStyles.pV12]}>
        <DownloadItem
          displayText={Strings.X_FILE.replace('X', 'CSV')}
          apiEndPoint={apiEndPoint}
          subText={subText}
          fileName={fileName}
          onDownload={() => {
            setIsDownloadComplete(false);
            onDownload('csv');
          }}
          isLoading={
            downloadResponse?.isLoading &&
            downloadResponse?.originalArgs?.downloadContentType === 'csv'
          }
          format="csv"
          isDownloadComplete={isDownloadComplete}
          onClose={onClose}
        />
      </View>
    </View>
  );
};
