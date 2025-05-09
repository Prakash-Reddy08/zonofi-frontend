import React, { useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  colors,
  globalStyles,
  SellerActionStackNavProps,
  TopHeader,
  ScreenWrapper,
  Strings,
  useDownloadFile,
  getDispatchStatus,
  Text,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  DispatchSectionCard,
  SVGS,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  dispatch,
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
import moment from 'moment';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

const getFileExtension = (url: string) => {
  const match = url.match(/\.([a-zA-Z0-9]+)(?=\?|$)/);
  return match?.[1];
};

export const DispatchDetailsScreen: React.FC<
  SellerActionStackNavProps<'DispatchDetailsScreen'>
> = ({ navigation, route }) => {
  const dispatchId = route.params?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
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
  const [loading, setLoading] = useState<boolean>(true);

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

  useEffect(() => {
    if (dispatchDetailsRes.isSuccess && dispatchDetailsRes.data) {
      setLoading(false);
    }
  }, [dispatchDetailsRes]);

  const dispatchStatusObj = getDispatchStatus(
    String(dispatchDetailsRes.data?.status)
  );

  const dispatchInfo = {
    title: 'Dispatch Details',
    value: [
      {
        icon: <SVGS.DispatchNumber />,
        title: 'AWR/LR/Docket Number',
        value: dispatchDetailsRes.data?.dispatchDocNumber || 'N/A',
      },
      {
        icon: <SVGS.DispatchUser />,
        title: 'Customer Name',
        value: 'N/A',
      },
      {
        icon: <SVGS.DispatchBox />,
        title: 'Box',
        value: dispatchDetailsRes.data?.numOfBoxes || 'N/A',
      },
      {
        icon: <SVGS.DispatchWeight />,
        title: 'Total Weight',
        value: dispatchDetailsRes.data?.totalWeightINKg || 'N/A',
      },
      {
        icon: <SVGS.DispatchCalendar />,
        title: 'Dispatch Date',
        value: dispatchDetailsRes.data?.dispatchDate
          ? moment(dispatchDetailsRes.data?.dispatchDate).format('DD/MM/YYYY')
          : 'N/A',
      },
      {
        icon: <SVGS.DispatchCalendar />,
        title: 'Delivery Date',
        value: dispatchDetailsRes.data?.deliveryDate
          ? moment(dispatchDetailsRes.data?.deliveryDate).format('DD/MM/YYYY')
          : 'N/A',
      },
    ],
  };

  const transporterInfo = {
    title: 'Transporter & Vehicle Details ',
    value: [
      {
        icon: <SVGS.DispatchTransit />,
        title: 'Transporter Name',
        value: dispatchDetailsRes.data?.transporterName || 'N/A',
      },
      {
        icon: <SVGS.DispatchWheel />,
        title: 'Vehicle Number',
        value: dispatchDetailsRes.data?.vehicleNumber || 'N/A',
      },
      {
        icon: <SVGS.DispatchDriver />,
        title: 'Driver Name',
        value: dispatchDetailsRes.data?.driverName || 'N/A',
      },
      {
        icon: <SVGS.DispatchPhone />,
        title: 'Phone Number',
        value: dispatchDetailsRes.data?.driverPhone || 'N/A',
      },
    ],
  };

  const destinationInfo = {
    title: 'Transporter & Vehicle Details ',
    value: [
      {
        icon: <SVGS.DispatchMap />,
        title: 'City Name',
        value: dispatchDetailsRes.data?.destinationCity || 'N/A',
      },
      {
        icon: <SVGS.DispatchPhone />,
        title: 'Pin code',
        value: dispatchDetailsRes.data?.destinationZipCode || 'N/A',
      },
      {
        icon: <SVGS.DispatchAddress />,
        title: 'Address',
        value: dispatchDetailsRes.data?.destinationAddress || 'N/A',
      },
    ],
  };

  const termsOfDeliveryInfo = {
    title: 'Terms of Delivery',
    value: dispatchDetailsRes.data?.termsOfDelivery || 'N/A',
  };

  const referenceInfo = {
    title: 'Reference',
    value: [
      {
        icon: <SVGS.DispatchOrder />,
        title: 'Order',
        value: dispatchDetailsRes.data?.orders?.[0]?.refOrderNumber || 'N/A',
      },
      {
        icon: <SVGS.DispatchInvoice />,
        title: 'Invoice',
        value: dispatchDetailsRes.data?.invoice?.docNumber || 'N/A',
      },
    ],
  };

  const allInfosections = [
    dispatchInfo,
    transporterInfo,
    destinationInfo,
    termsOfDeliveryInfo,
    referenceInfo,
  ];

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={
          loading ? '....' : dispatchDetailsRes.data?.dispatchDocNumber
        }
        subHeaderText={Strings.DISPATCH_NOTE}
        onCrossPress={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        containerStyles={{ elevation: 2 }}
        showBorderBottom
        extraAction={
          <>
            {loading ? (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.026}
                width={ACTUAL_WIDTH * 0.24}
                visible={false}
                shimmerStyle={[globalStyles.borderRd6]}
              />
            ) : (
              <View
                style={[
                  globalStyles.pV2,
                  globalStyles.pH8,
                  globalStyles.borderRd3,
                  { backgroundColor: dispatchStatusObj?.background },
                ]}
              >
                <Text
                  style={[
                    globalStyles.textAlignCenter,
                    globalStyles.ttHovesMedium14,
                    { color: dispatchStatusObj?.color },
                  ]}
                >
                  {dispatchStatusObj?.text}
                </Text>
              </View>
            )}

            {dispatchDetailsRes.data?.docs &&
              (downloadLoading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].secondaryBlack}
                />
              ) : (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => onDownloadClick?.()}
                  hitSlop={globalStyles.hitSlopStyle}
                >
                  <Icon
                    name={isFileExists ? 'eye' : 'download'}
                    type="feather"
                    size={22}
                    color={colors['lightTheme'].black}
                  />
                </TouchableOpacity>
              ))}
          </>
        }
      />

      <ScrollView
        contentContainerStyle={[
          globalStyles.gap12,
          globalStyles.p16,
          globalStyles.pB50,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {allInfosections.map((section, index) => (
          <DispatchSectionCard
            key={index}
            sectionTitle={section.title}
            sectionData={section.value}
            isLoading={loading}
          />
        ))}
      </ScrollView>
    </ScreenWrapper>
  );
};
