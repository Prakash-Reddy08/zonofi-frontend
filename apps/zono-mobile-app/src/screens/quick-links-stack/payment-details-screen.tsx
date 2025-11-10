import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  CollectMediaItem,
  ParsedPaymentDetails,
  PaymentFieldKeys,
  PaymentMediaDetails,
  QuickLinksStackNavProps,
  ScreenWrapper,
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
  MappedPaymentDetailsState,
  usePaymentDetailsData,
} from '@zonofi/zono-app';
import { camelCase, isEmpty, startCase } from 'lodash';
import {
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { i18nService } from '@zonofi/i18n';

export const PaymentDetailsScreen: React.FC<
  QuickLinksStackNavProps<'PaymentDetailsScreen'>
> = ({ navigation, route }) => {
  const collectPaymentModalRef = useRef<CollectPaymentModalRef>(null);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const [paymentDetails, setPaymentDetails] =
    useState<MappedPaymentDetailsState>({
      mappedPaymentDetails: [],
      paymentMediaFiles: [],
      mappedPaymentInvoice: [],
    });
  const [selectedFile, setSelectedFile] = useState<CollectMediaItem>();
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [paymentType, setPaymentType] = useState<string>('');

  const isPermittedToEdit = useGetIsUserPermitted(['payments_write']);
  const { response: paymentDetailsResponse } = useGetPaymentDetails({
    paymentId: route.params?.id,
  });
  const isPermittedToAcceptReject =
    isPermittedToEdit && paymentDetailsResponse.data?.status === 'SNT';

  const { onAcceptPress, onRejectPress, rejectLoader, acceptLoader } =
    usePaymentDetailsButton({
      paymentDetails: paymentDetails.mappedPaymentDetails,
      paymentType,
      paymentId: route.params?.id,
      collectPaymentModalRef,
      customer_Id: paymentDetailsResponse?.data?.inviteId,
      type:
        route?.params?.screen === ZONOAPPROUTES.DAYBOOK_SCREEN
          ? 'daybook'
          : 'thread',
    });

  const { ProcessedPaymentDataMapping } = usePaymentDetailsData();

  useEffect(() => {
    if (paymentDetailsResponse.isSuccess && paymentDetailsResponse.data) {
      const { paymentDetails, paymentType } = ProcessedPaymentDataMapping({
        paymentData: paymentDetailsResponse.data,
      });
      setPaymentDetails(paymentDetails);
      setPaymentType(paymentType);
    }
  }, [paymentDetailsResponse]);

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
                    .replace(i18nService.getCurrencySymbol(), '')
                    .replace(/,/g, '')
                    .trim();
                  acc[item.key] = parseFloat(amountValue) || 0;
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
            customerId: paymentDetailsResponse.data?.inviteId,
          };

          setMoreOptionsOpen(false);
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN,
            params: paramsData,
          });
        },
        icon: <SVGS.EditBlack />,
      },
    ],
    [paymentDetails]
  );

  const onViewImagePress = useCallback(() => {
    if (selectedFile) {
      collectPaymentModalRef.current?.closeThreeDotModal();
      collectPaymentModalRef.current?.viewImageModal(selectedFile);
    }
  }, [selectedFile]);

  const onMenuOptionClick = () => {
    setMoreOptionsOpen((prev) => !prev);
  };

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
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
            screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
            params: {
              id: 2,
            },
          });
        }}
        onMenuOptionClick={isPermittedToAcceptReject && onMenuOptionClick}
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
      {!isEmpty(paymentDetails.mappedPaymentDetails) &&
        isPermittedToAcceptReject && (
          <PaymentFooterDualButton
            leftTitle={Strings.REJECT}
            rightTitle={Strings.ACCEPT_}
            onLeftPress={
              route?.params?.screen === ZONOAPPROUTES.DAYBOOK_SCREEN
                ? () => {}
                : onRejectPress
            }
            onRightPress={onAcceptPress}
            rightLoader={acceptLoader}
            leftLoader={rejectLoader}
            screen={route?.params?.screen}
          />
        )}
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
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
