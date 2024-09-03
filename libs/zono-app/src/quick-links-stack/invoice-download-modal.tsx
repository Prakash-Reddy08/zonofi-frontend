import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref, useMemo } from 'react';
import { colors, globalStyles } from '../styles';
import {
  TouchableOpacity,
  View,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { Divider } from 'react-native-paper';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { useDownloadFile } from '../hooks';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModalWrapper } from '../common';

interface DownloadInvoice {
  invoiceId: string;
  docNumber: string;
}

interface InvoiceDownloadModalProps {
  invoices: DownloadInvoice[];
  onClose?: () => void;
}

export const InvoiceDownloadModal = forwardRef(
  (props: InvoiceDownloadModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref?.current?.close();
      props?.onClose?.();
    };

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
          <InvoiceDownloadView onClose={onClose} {...props} />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

interface InvoiceDownloadViewProps extends InvoiceDownloadModalProps {
  onClose: () => void;
}

const InvoiceDownloadView: React.FC<InvoiceDownloadViewProps> = ({
  onClose,
  invoices,
}) => {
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
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          globalStyles.flex1,
        ]}
      >
        <TouchableOpacity style={[globalStyles.flex1]} onPress={onClose}>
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
            {
              color: colors['lightTheme'].textPrimary,
              right: ACTUAL_WIDTH / 2 - 126,
            },
            globalStyles.flex1,
          ]}
        >
          {Strings.SAVE_X.replace('X', Strings.INVOICES)}
        </Text>
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mT10]} />
      {!_.isEmpty(invoices) && (
        <>
          <View style={[globalStyles.pH24]}>
            <Text
              style={[
                globalStyles.poppinBold14,
                globalStyles.pV16,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.INVOICES}
            </Text>
            <FlatList
              data={invoices}
              renderItem={({ item }) => (
                <InvoiceDownloadItem {...item} onClose={onClose} />
              )}
              ItemSeparatorComponent={() => (
                <Divider style={[globalStyles.divider, globalStyles.mV10]} />
              )}
            />
          </View>
          <Divider style={[globalStyles.divider]} />
        </>
      )}
    </View>
  );
};

interface InvoiceDownloadItemProps extends DownloadInvoice {
  onClose: () => void;
}

const InvoiceDownloadItem: React.FC<InvoiceDownloadItemProps> = ({
  invoiceId,
  docNumber,
  onClose,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const saveFilePath = ReactNativeBlobUtil.fs.dirs.DownloadDir;
  const { checkFileExists, downloadFile, isFileExists, isLoading } =
    useDownloadFile({
      saveFilePath,
      downloadFormat: 'csv',
      onClose,
    });

  React.useEffect(() => {
    checkFileExists(docNumber);
  }, [docNumber]);

  const onDownloadPress = () => {
    downloadFile({
      url: `invoiceservice/invoices/download/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`,
      filename: docNumber,
      method: 'POST',
      body: {
        invoiceIds: [invoiceId],
        downloadType: 'AIOCD',
        downloadFormat: 'text/csv',
        includeHeaders: true,
        includePayment: true,
        startDate: '',
        endDate: '',
      },
    });
  };

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV6]}>
      <Text
        style={[
          globalStyles.poppinMedium16,
          {
            color: colors['lightTheme'].textPrimary,
            maxWidth: ACTUAL_WIDTH * 0.8,
          },
        ]}
      >
        {docNumber}
      </Text>
      <TouchableOpacity
        onPress={onDownloadPress}
        disabled={isLoading}
        style={[globalStyles.pH4]}
        activeOpacity={0.7}
      >
        {isLoading ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].brandiesBlue}
          />
        ) : (
          <Icon
            type="feather"
            name={isFileExists ? 'eye' : 'download'}
            size={22}
            color={colors['lightTheme'].brandiesBlue}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
