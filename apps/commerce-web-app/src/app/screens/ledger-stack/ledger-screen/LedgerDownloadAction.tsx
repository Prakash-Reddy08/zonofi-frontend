import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Button,
  CheckListItem,
  CustomPopUp,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  getWorkspace,
  useAppSelector,
  useLazyDownloadLedgerQuery,
} from '@zonofi/seller-rtk-store';
import { PopupActions } from 'reactjs-popup/dist/types';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Image } from 'react-native';

interface DateSelectionRange {
  startDate: any;
  endDate: any;
}
interface Props {
  downLoadOptions: {
    sellerWorkspaceId: string;
    inviteId: string;
    startDate: string;
    endDate: string;
    searchKey: string;
    filter: string;
    pageNo: number;
    pageSize: number;
  };
  companyName?: string;
  isDisabled?: boolean;
  dateSelectionRange?: DateSelectionRange;
}
export const LedgerDownloadAction: React.FC<Props> = ({
  downLoadOptions,
  companyName,
  isDisabled = false,
  dateSelectionRange,
}) => {
  const { theme } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(false);
  const [selectedContentType, setSelectedContentType] = useState(['csv']);
  const [downloadLedger, downloadLedgerResponse] = useLazyDownloadLedgerQuery();
  const popupRef = useRef<PopupActions>();
  const sellerName = useAppSelector(getWorkspace)?.businessDetails?.companyName;

  useEffect(() => {
    if (downloadLedgerResponse.isSuccess) {
      const blob = new Blob([downloadLedgerResponse.data], {
        type: '',
      });
      const startDate = moment(dateSelectionRange?.startDate).format(
        'DD_MM_YYYY'
      );
      const endDate = moment(dateSelectionRange?.endDate).format('DD_MM_YYYY');

      const filename = `${sellerName}_${companyName}_${startDate}_to_${endDate}.${selectedContentType[0]}`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }

    if (downloadLedgerResponse.isError || downloadLedgerResponse.isSuccess) {
      popupRef.current?.close();
    }
  }, [downloadLedgerResponse.data]);

  return (
    // <TouchableOpacity
    //   disabled={isDisabled}
    //   onPress={() =>
    //     downloadLedger({
    //       ...downLoadOptions,
    //       downloadContentType: selectedContentType[0],
    //     })
    //   }
    // >
    //   <Image
    //     source={{ uri: Z_SVGS.DownloadNew }}
    //     style={{ width: 32, height: 32 }}
    //   />
    // </TouchableOpacity>
    <CustomPopUp
      popupRef={popupRef}
      icon={
        <View
          style={[
            styles.icon,
            highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected,
          ]}
        >
          <Image
            source={{ uri: Z_SVGS.DownloadNew }}
            style={{ width: 32, height: 32 }}
          />
        </View>
      }
      event="click"
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={
        <View style={{ backgroundColor: theme.primary, padding: 10 }}>
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 16,
              textAlign: 'center',
              paddingBottom: 10,
            }}
          >
            Download Ledger Report
          </Text>
          <CheckListItem
            listItem={{
              id: 'pdf',
              value: 'PDF',
            }}
            onPress={() => setSelectedContentType(['pdf'])}
            selectedIds={selectedContentType}
            showCheckIcon={true}
          />
          <CheckListItem
            listItem={{
              id: 'csv',
              value: 'CSV',
            }}
            onPress={() => setSelectedContentType(['csv'])}
            selectedIds={selectedContentType}
            showCheckIcon={true}
          />
          <Button
            isLoading={
              downloadLedgerResponse.isLoading ||
              downloadLedgerResponse.isFetching
            }
            onPress={() => {
              downloadLedger({
                ...downLoadOptions,
                downloadContentType: selectedContentType[0],
              });
            }}
            disabled={
              downloadLedgerResponse.isLoading ||
              downloadLedgerResponse.isFetching
            }
            variant={'gradient'}
            text={'Download'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={theme.disabledButton.background}
            outerStyle={{ marginVertical: 8 }}
            style={{
              paddingVertical: 8,
              borderRadius: 4,
              marginHorizontal: 8,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.white.color,
              },
            ]}
          />
        </View>
      }
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';

const styles = EStyleSheet.create({
  icon: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});
