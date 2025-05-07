import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import {
  colors,
  globalStyles,
  SellerActionStackNavProps,
  TopHeader,
  DispatchCard,
  DispatchTransportCard,
  Divider,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  ScreenWrapper,
  Strings,
  useDownloadFile,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  dispatch,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const DispatchDetailsScreen: React.FC<
  SellerActionStackNavProps<'DispatchDetailsScreen'>
> = ({ navigation, route }) => {
  const dispatchId = route.params?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const [getDocuments, getDocumentsRes] = useLazyGetDocumentsQuery();

  const [fetchDispatchDetails, dispatchDetailsRes] =
    useLazyGetDispatchNoteDetailsQuery();

  React.useEffect(() => {
    fetchDispatchDetails({
      dispatchId,
      workspaceId,
    });
  }, []);

  const [downloadLoading, setDownloadLoading] = useState<boolean>(false);
  const [fileExtensionState, setFileExtensionState] = useState<string>('');

  const { downloadFile, isFileExists } = useDownloadFile({
    downloadFormat: fileExtensionState,
    onClose: () => {
      setDownloadLoading(false);
    },
    onSuccess: () => {
      setDownloadLoading(false);
      dispatch(
        showToast({
          message: Strings.SUCCESS_DOWNLOAD,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    },
  });

  const onDownloadClick = () => {
    if (!isFileExists) {
      setDownloadLoading(true);
    }
    getDocuments({
      workspaceId: workspaceId,
      documentType: 'dispatch',
      entityId: dispatchDetailsRes.data?.id,
    });
  };

  const getFileExtension = (url: string) => {
    const match = url.match(/\.([a-zA-Z0-9]+)(?=\?|$)/);
    return match?.[1];
  };

  useEffect(() => {
    if (getDocumentsRes.isSuccess && getDocumentsRes.data) {
      const fileExtension = getFileExtension(getDocumentsRes.data[0]?.url);
      const presignedUrl = getDocumentsRes.data[0]?.url;
      setFileExtensionState(String(fileExtension));

      if (fileExtensionState && presignedUrl) {
        downloadFile({
          method: 'GET',
          filename: decodeURI(getDocumentsRes.data[0]?.subType),
          url: presignedUrl,
          body: null,
        });
      }
    }
  }, [getDocumentsRes, fileExtensionState]);

  const dispatchDetailsInfo = React.useMemo(
    () => ({
      numOfBoxes: dispatchDetailsRes.data?.numOfBoxes,
      totalWeightINKg: dispatchDetailsRes.data?.totalWeightINKg,
      status: dispatchDetailsRes.data?.status,
      destination: `${dispatchDetailsRes.data?.destinationAddress || ''}, ${
        dispatchDetailsRes.data?.destinationCity || ''
      } ${dispatchDetailsRes.data?.destinationZipCode || ''}`,
      termsOfDelivery: dispatchDetailsRes.data?.termsOfDelivery,
      invoiceInfo: {
        id: dispatchDetailsRes.data?.invoice?.id || '',
        refInvoiceNumber: dispatchDetailsRes.data?.invoice?.docNumber || '',
      },
      orderInfo: {
        id: dispatchDetailsRes.data?.orderIds?.[0] || '',
        refOrderNumber:
          dispatchDetailsRes.data?.orders?.[0]?.refOrderNumber || '',
      },
      dispatchDate: dispatchDetailsRes.data?.dispatchDate,
      dispatchBy: `Dispatch by ${userData?.firstName || 'N/A'}`,
      dispatchDocNumber: dispatchDetailsRes?.data?.dispatchDocNumber,
    }),
    [dispatchDetailsRes]
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={
          dispatchDetailsRes?.isLoading
            ? '....'
            : dispatchDetailsRes.data?.dispatchDocNumber
        }
        subHeaderText={Strings.DISPATCH_NOTE}
        onCrossPress={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        showBorderBottom
        extraAction={
          dispatchDetailsRes.data?.docs ? (
            downloadLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].secondaryBlack}
              />
            ) : (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onDownloadClick?.()}
              >
                <Icon
                  name={isFileExists ? 'eye' : 'download'}
                  type="feather"
                  size={24}
                  color={colors['lightTheme'].black}
                />
              </TouchableOpacity>
            )
          ) : undefined
        }
      />
      {dispatchDetailsRes?.isLoading ? (
        <Loader />
      ) : (
        <ScrollView
          style={[globalStyles.p16, globalStyles.mB20]}
          contentContainerStyle={[globalStyles.gap16]}
        >
          <DispatchCard {...dispatchDetailsInfo} />
          <DispatchTransportCard data={dispatchDetailsRes.data} />
        </ScrollView>
      )}
    </ScreenWrapper>
  );
};

const Loader = () => (
  <View>
    <View style={styles.container}>
      {Array(4)
        .fill(0)
        .map((_, index) => (
          <>
            <ShimmerView shimmerStyle={styles.shimmerStyle} />
            {index !== 3 && <Divider style={globalStyles.divider} />}
          </>
        ))}
    </View>
    <View style={styles.container}>
      <ShimmerView shimmerStyle={styles.shimmerStyle} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    ...globalStyles.mT20,
    ...globalStyles.mH16,
    ...globalStyles.gap20,
    ...globalStyles.p16,
    ...globalStyles.borderRd12,
    ...globalStyles.borderWidth1,
    backgroundColor: colors['lightTheme'].white,
    borderColor: colors['lightTheme'].snowColor,
  },
  shimmerStyle: {
    height: ACTUAL_HEIGHT * 0.04,
    width: ACTUAL_WIDTH * 0.8,
    ...globalStyles.borderRd12,
  },
});
