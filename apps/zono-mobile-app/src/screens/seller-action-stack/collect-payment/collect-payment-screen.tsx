import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Image, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  Divider,
  ACTUAL_HEIGHT,
  SellerActionStackNavProps,
  UploadFileToBotApi,
  formatTo12Hour,
  PaymentFieldKeys,
  PaymentModeType,
  PaymentDetailsList,
  GradientButton,
  paymentTypeFields,
  MoreOptionTootlip,
  MoreOptionToolTipItem,
  SVGS,
  CollectPaymentModalGroup,
  CollectPaymentModalRef,
  MediaFile,
  formatToIndianCurrency,
  PaymentInfoLoader,
} from '@zonofi/zono-app';
import {
  ChannelDetails,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  updatePaymentModeData,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const { fileSource = '', contentType = '' } = route?.params ?? {};

  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { id: channelId, customerId, channelName, sellerWorkspaceId } = channel;

  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const workspaceId = getWorkspaceId(store.getState());

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [parsedPaymentDetails, setParsedPaymentDetails] = useState<
    Record<string, string>
  >({});
  const [paymentFields, setPaymentFields] = useState<
    Array<{ key: PaymentFieldKeys; label: string }>
  >([]);
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [isParsingLoader, setIsParsingLoader] = useState<boolean>(false);
  const collectPaymentGroupRef = useRef<CollectPaymentModalRef>(null);

  useEffect(() => {
    if (fileSource) {
      setIsParsingLoader(true);
      setMediafile({
        path: fileSource,
        type: contentType,
      });
    }
  }, [contentType, fileSource]);

  useEffect(() => {
    if (mediafile?.path) {
      parsePaymentFile();
    }
  }, [mediafile?.path]);

  const parsePaymentFile = async () => {
    setMoreOptionsOpen(false);
    const file = {
      fileSource: String(mediafile?.path),
      contentType: String(mediafile?.type) || 'image/jpeg',
    };
    const activity = {
      type: 'upload',
      intent: 'payment',
      conversation: { id: uuidv4() },
      channelId: channelId,
      inviteId: customerId,
      workspaceId: workspaceId,
      sellerInviteId: inviteId,
      text: 'Payment',
      isParse: true,
    };

    await UploadFileToBotApi(
      sellerWorkspaceId || workspaceId,
      file,
      activity,
      onSuccess,
      onError
    );
  };

  const onSuccess = (res: any) => {
    if (res?.paymentMode) {
      const modeKey = Object.keys(PaymentModeType).find(
        (key) => key === res.paymentMode.toUpperCase()
      ) as keyof typeof PaymentModeType;
      const mode = PaymentModeType[modeKey];

      dispatch(updatePaymentModeData(mode));
      const fields = paymentTypeFields[mode] || [];
      setPaymentFields(fields);

      const extractedData: Record<string, string> = {};
      fields.forEach((field) => {
        if (field.key === PaymentFieldKeys.PAYMENT_MODE) {
          extractedData[field.key] = mode;
        } else if (
          field.key === PaymentFieldKeys.AMOUNT_PAID &&
          res[field.key]
        ) {
          extractedData[field.key] = `${
            Strings.RUPEE_SIGN
          } ${formatToIndianCurrency(res[field.key])}`;
        } else if (field.key === PaymentFieldKeys.PAYMENT_DATE) {
          if (res[field.key] === 'Invalid Date') {
            extractedData[field.key] = 'N/A';
          } else {
            extractedData[field.key] = moment(res[field.key]).format(
              'DD/MM/YYYY'
            );
          }
        } else if (field.key === PaymentFieldKeys.PAYMENT_TIME) {
          extractedData[field.key] = formatTo12Hour(res[field.key]);
        } else {
          extractedData[field.key] = res[field.key] || 'N/A';
        }
      });
      setParsedPaymentDetails(extractedData);
      setIsParsingLoader(false);
    }
  };

  const onError = () => {
    dispatch(
      showToast({
        message: Strings.NOT_ABLE_PARSE,
        type: ErrorVariants.DANGER,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
    setIsParsingLoader(false);
  };

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const renderPaymentDetails = () => {
    const data = Object.entries(parsedPaymentDetails);
    return (
      <PaymentDetailsList
        data={data}
        fields={paymentFields}
        onPaymentModeModal={() =>
          collectPaymentGroupRef.current?.onPaymentModeModal()
        }
      />
    );
  };

  const moreOptionActionItems: MoreOptionToolTipItem[] = useMemo(
    () => [
      {
        text: 'Re-upload',
        onPress: () => {
          collectPaymentGroupRef?.current?.onReUploadModal();
          setMoreOptionsOpen(false);
        },
        icon: <SVGS.ReUpload />,
      },
      {
        text: 'Parse Again',
        onPress: () => {
          setIsParsingLoader(true);
          setParsedPaymentDetails({});
          parsePaymentFile();
        },
        icon: <SVGS.ParseAgain />,
      },
    ],
    [mediafile]
  );

  const onMenuOptionClick = useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

  const handleUploadPic = (media: { path: string; mime: string }) => {
    setIsParsingLoader(true);
    setParsedPaymentDetails({});
    setMediafile({
      path: media?.path,
      type: media?.mime,
    });
    collectPaymentGroupRef.current?.closeReUploadModal();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.justifyContentSpcbtwn,
        { backgroundColor: colors['lightTheme'].whisperBlue },
      ]}
    >
      <View>
        <TopHeader
          headerText={startCase(camelCase(Strings.PAYMENT_DETAILS))}
          onCrossPress={onBackPress}
          subHeaderText={`${Strings.THREADS} / ${channelName}`}
          subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
          truncateText={false}
          onMenuOptionClick={onMenuOptionClick}
        />
        <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />
        <View
          style={[
            globalStyles.pV8,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.PAYMENT_PROOF}
          </Text>
        </View>
        {mediafile?.path && (
          <View style={[globalStyles.alCentJcCenter, globalStyles.pV20]}>
            <Image
              source={{ uri: mediafile?.path }}
              style={{
                width: ACTUAL_WIDTH * 0.85,
                height: ACTUAL_HEIGHT * 0.3,
              }}
              resizeMode={'contain'}
            />
          </View>
        )}
      </View>

      <View
        style={[
          globalStyles.pH16,
          globalStyles.pV20,
          globalStyles.borderRdTop16,
          {
            backgroundColor: colors['lightTheme'].whiteSmoke,
            elevation: 10,
          },
        ]}
      >
        <View style={[globalStyles.pH4]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {startCase(camelCase(Strings.PAYMENT_DETAILS))}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].ironGray },
            ]}
          >
            {Strings.PRE_POPULATED_IMAGE_INFO}
          </Text>

          <View
            style={[
              globalStyles.mV16,
              globalStyles.pV4,
              globalStyles.pH20,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
                maxHeight: ACTUAL_HEIGHT * 0.32,
              },
            ]}
          >
            {isParsingLoader ? <PaymentInfoLoader /> : renderPaymentDetails()}
          </View>
        </View>

        <View>
          <GradientButton
            onPress={() => {}}
            text={Strings.UPLOAD_PAYMENT}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={true}
            isLoading={false}
          />
        </View>
      </View>
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
      <CollectPaymentModalGroup
        ref={collectPaymentGroupRef}
        handleUploadPic={handleUploadPic}
      />
    </View>
  );
};
