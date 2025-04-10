import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  CollectMediaItem,
  ParsedPaymentDetails,
  PaymentFieldKeys,
  PaymentFieldState,
  PaymentMediaDetails,
  PaymentModeType,
  QuickLinksStackNavProps,
  ScreenWrapper,
  defaultPaymentDetails,
  formatToIndianCurrency,
  paymentTypeFields,
  colors,
  globalStyles,
  Strings,
  TopHeader,
  useGetPaymentDetails,
  CollectPaymentModalGroup,
  CollectPaymentModalRef,
  MoreOptionTootlip,
  SVGS,
  MoreOptionToolTipItem,
  PaymentFooterDualButton,
  usePaymentDetailsButton,
  PaymentInvoiceDetails,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { camelCase, isEmpty, startCase } from 'lodash';
import {
  Invoice,
  OfflinePaymentDetails,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface PaymentDetailsState {
  mappedPaymentDetails: PaymentFieldState[];
  paymentMediaFiles: CollectMediaItem[];
  mappedPaymentInvoice: Invoice[];
}

export const PaymentDetailsScreen: React.FC<
  QuickLinksStackNavProps<'PaymentDetailsScreen'>
> = ({ navigation, route }) => {
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);
  const { response: paymentDetailsResponse } = useGetPaymentDetails({
    paymentId: route.params?.id,
  });

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsState>({
    mappedPaymentDetails: [],
    paymentMediaFiles: [],
    mappedPaymentInvoice: [],
  });

  const [selectedFile, setSelectedFile] = useState<CollectMediaItem>();
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [paymentType, setPaymentType] = useState<string>('');

  const { onAcceptPress, onRejectPress, rejectLoader, acceptLoader } =
    usePaymentDetailsButton({
      paymentDetails: paymentDetails.mappedPaymentDetails,
      paymentType,
      paymentId: route.params?.id,
      collectPaymentModalRef,
    });

  const getPaymentDetailsData = useCallback(() => {
    if (!paymentDetailsResponse.data) return;

    const updates: Partial<PaymentDetailsState> = {};
    if (paymentDetailsResponse.data?.files?.length) {
      updates.paymentMediaFiles = paymentDetailsResponse.data.files.map(
        (file) => ({
          id: Math.ceil(Math.random() * 1000),
          path: file.url,
          name: file.fileName,
          mime: 'image/jpeg',
        })
      );
    }

    if (paymentDetailsResponse.data.paymentInvoiceMap?.length) {
      updates.mappedPaymentInvoice =
        paymentDetailsResponse.data.paymentInvoiceMap.map(
          (item) => item.invoice
        ) as Invoice[];
    }

    const modeKey = Object.keys(PaymentModeType).find(
      (key) => key === paymentDetailsResponse.data?.paymentMode.toUpperCase()
    ) as keyof typeof PaymentModeType;
    const mode = PaymentModeType[modeKey];
    const allFields = [
      ...defaultPaymentDetails,
      ...(paymentTypeFields[mode] || []),
    ];

    const mappedPaymentDetails = allFields.map((field) => {
      const responseKey = paymentDetailsResponse.data
        ? Object.keys(paymentDetailsResponse.data).find(
            (key) => key.toLowerCase() === field.key.toLowerCase()
          )
        : undefined;
      let value = responseKey
        ? paymentDetailsResponse.data?.[
            responseKey as keyof OfflinePaymentDetails
          ]
        : 'N/A';

      switch (field.key) {
        case PaymentFieldKeys.PAYMENT_MODE:
          value = String(mode);
          break;
        case PaymentFieldKeys.AMOUNT_PAID:
          value = `${Strings.RUPEE_SIGN} ${formatToIndianCurrency(
            String(value)
          )}`;
          break;
        case PaymentFieldKeys.PAYMENT_TYPE:
          setPaymentType(value);
          break;
      }

      return {
        ...field,
        value: value != null ? String(value) : 'N/A',
      };
    });

    updates.mappedPaymentDetails = mappedPaymentDetails;
    setPaymentDetails((prev) => ({ ...prev, ...updates }));
  }, [paymentDetailsResponse.data]);

  useEffect(() => {
    if (paymentDetailsResponse.isSuccess && paymentDetailsResponse.data) {
      getPaymentDetailsData();
    }
  }, [paymentDetailsResponse, getPaymentDetailsData]);

  const moreOptionActionItems: MoreOptionToolTipItem[] = useMemo(
    () => [
      {
        text: Strings.EDIT,
        onPress: () => {
          const paymentEditDetails =
            paymentDetails.mappedPaymentDetails?.reduce(
              (acc: Record<string, string | number>, item) => {
                if (item.key === PaymentFieldKeys.AMOUNT_PAID && item.value) {
                  const amountValue = item.value
                    .replace(Strings.RUPEE_SIGN, '')
                    .replace(/,/g, '')
                    .trim();
                  acc[item.key] = parseFloat(amountValue) || 0;
                } else if (
                  item.key === PaymentFieldKeys.PAYMENT_DATE &&
                  item.value
                ) {
                  const [year, month, day] = item.value.split('-');
                  acc[item.key] = `${day}/${month}/${year}`;
                } else {
                  acc[item.key] = item.value ?? '';
                }
                return acc;
              },
              {} as Record<string, string | number>
            );

          const paramsData = {
            paymentData: paymentEditDetails,
            mediaData: paymentDetails.paymentMediaFiles,
            invoiceData: paymentDetails.mappedPaymentInvoice,
            isEditMode: true,
            paymentId: route.params?.id,
          };

          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN,
            params: paramsData,
          });
        },
        icon: <SVGS.EditBlack />,
      },
    ],
    [paymentDetails, route.params?.id]
  );

  const onViewImagePress = useCallback(() => {
    if (selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(selectedFile);
    }
  }, [selectedFile]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.PAYMENT_DETAILS))}
        subHeaderText={
          selectedPrincipal?.spaceName || userData?.firstName || '-'
        }
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        onMenuOptionClick={() => setMoreOptionsOpen((prev) => !prev)}
      />

      <ScrollView
        contentContainerStyle={[globalStyles.pB80]}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.flex1]}
      >
        <View style={[globalStyles.p16]}>
          {/* PAYMENT MEDIA DETAILS */}
          {!isEmpty(paymentDetails.paymentMediaFiles) && (
            <PaymentMediaDetails
              isLoading={
                paymentDetailsResponse.isFetching ||
                paymentDetailsResponse.isLoading
              }
              paymentMediaFiles={paymentDetails.paymentMediaFiles}
              onMediaThreeDotPress={(item) => {
                setSelectedFile(item);
                collectPaymentModalRef.current?.filesThreeDotModal();
              }}
            />
          )}

          {/* PARSED PAYMENT DETAILS */}
          <ParsedPaymentDetails
            isLoading={
              paymentDetailsResponse.isFetching ||
              paymentDetailsResponse.isLoading
            }
            paymentDetails={paymentDetails.mappedPaymentDetails}
          />

          {!isEmpty(paymentDetails.mappedPaymentInvoice) && (
            <PaymentInvoiceDetails
              isLoading={
                paymentDetailsResponse.isFetching ||
                paymentDetailsResponse.isLoading
              }
              invoiceDetails={paymentDetails.mappedPaymentInvoice}
            />
          )}
        </View>
      </ScrollView>
      {!isEmpty(paymentDetails.mappedPaymentDetails) && (
        <PaymentFooterDualButton
          leftTitle={Strings.REJECT}
          rightTitle={Strings.ACCEPT_}
          onLeftPress={onRejectPress}
          onRightPress={onAcceptPress}
          rightLoader={acceptLoader}
          leftLoader={rejectLoader}
        />
      )}
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
        top={50}
      />
      <CollectPaymentModalGroup
        ref={collectPaymentModalRef}
        onViewImagePress={onViewImagePress}
        showParseAction={false}
        showDeleteAction={false}
      />
    </ScreenWrapper>
  );
};
