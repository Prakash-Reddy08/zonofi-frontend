import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  CartStackNavProps,
  ScreenWrapper,
  colors,
  Text,
  globalStyles,
  SVGS,
  MediaReferenceItem,
  Strings,
  MediaReferenceContentView,
  useDownloadFile,
  getFileNameFromUrl,
  Toast,
} from '@zonofi/zono-app';
import {
  ChannelDetails,
  ErrorVariants,
  OrderSourceFiles,
  dispatch,
  getCurrentChannel,
  getDefaultOrderSourceFiles,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import ReactNativeBlobUtil from 'react-native-blob-util';

const MIMEMAP: Record<string, string> = {
  csv: 'text/csv',
  pdf: 'application/pdf',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

export const MediaReferenceScreen: React.FC<
  CartStackNavProps<'MediaReferenceScreen'>
> = ({ navigation, route }) => {
  const { data } = route?.params || {};
  const defaultOrderSourceFiles = useAppSelector(getDefaultOrderSourceFiles);
  const { channelName } = useAppSelector(getCurrentChannel) as ChannelDetails;
  const insets = useSafeAreaInsets();
  const [sourceFileState, setSourceFileState] = useState<
    OrderSourceFiles | undefined
  >();

  useEffect(() => {
    if (!isEmpty(data)) {
      setSourceFileState(data);
    } else if (defaultOrderSourceFiles && defaultOrderSourceFiles.length > 0) {
      setSourceFileState(defaultOrderSourceFiles[0]);
    }
  }, [data, defaultOrderSourceFiles]);

  const fileExtension = useMemo(() => {
    if (sourceFileState?.url) {
      const url = sourceFileState.url;
      const match = url.match(/\.([a-zA-Z0-9]+)(?=\?|$)/);
      return match?.[1];
    }
  }, [sourceFileState]);

  const handleGoBack = () => navigation.goBack();
  const onItemPress = (item: OrderSourceFiles) => setSourceFileState(item);

  const { downloadFile, isFileExists, isLoading } = useDownloadFile({
    downloadFormat: String(fileExtension),
    onClose: () => {},
    onSuccess: async () => {
      if (!sourceFileState?.url || !fileExtension) return;
      try {
        const fileName = getFileNameFromUrl(sourceFileState.url);
        const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${fileName}.${fileExtension}`;
        const mimeType = MIMEMAP[fileExtension.toLowerCase()];

        setTimeout(async () => {
          if (isFileExists) {
            await ReactNativeBlobUtil.android.actionViewIntent(
              filePath,
              mimeType
            );
          }
        }, 500);
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        dispatch(
          showToast({
            message:
              errorMessage ===
              `No app installed for ${MIMEMAP[fileExtension.toLowerCase()]}`
                ? Strings.NO_APP_AVAILABLE
                : Strings.FILE_DOWNLOAD_FAIL,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      }
    },
  });

  const onOpenPress = () => {
    const fileName = `order-source-${fileExtension}-${moment().format(
      'DD-YYYY-MM'
    )}`;
    downloadFile({
      filename: fileName,
      method: 'GET',
      url: String(sourceFileState?.url),
      body: null,
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.justifyContentSpcbtwn,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl,
          marginTop: insets.top,
        },
      ]}
    >
      <View
        style={[
          globalStyles.p16,
          globalStyles.flexRowAlCenter,
          globalStyles.bottomBorderR16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleGoBack}
          hitSlop={globalStyles.hitSlopStyle}
        >
          <SVGS.BackIcon />
        </TouchableOpacity>
        <View style={[globalStyles.mL16]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.REFERENCES}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].dimGray },
            ]}
          >
            {`${channelName} ${Strings.DOT_SEPERATOR_M} ${startCase(
              camelCase(sourceFileState?.mediaType)
            )}`}
          </Text>
        </View>
      </View>
      <Toast position={globalStyles.posTop60} />

      <View style={[globalStyles.flex1]}>
        <MediaReferenceContentView
          sourceFileItem={sourceFileState}
          onOpenPress={onOpenPress}
          isLoading={isLoading}
          isFileExists={Boolean(isFileExists)}
        />
      </View>

      <View
        style={[
          globalStyles.pT16,
          globalStyles.pH16,
          globalStyles.pB24,
          globalStyles.borderRdTop16,
          globalStyles.borderWidth1,
          {
            backgroundColor: colors['lightTheme'].white,
            borderColor: colors['lightTheme'].mistGray,
          },
        ]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12 }}
        >
          {defaultOrderSourceFiles?.map((item, index) => (
            <MediaReferenceItem
              key={index}
              item={item}
              onPress={() => onItemPress(item)}
              isSelected={sourceFileState?.id === item?.id}
            />
          ))}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};
