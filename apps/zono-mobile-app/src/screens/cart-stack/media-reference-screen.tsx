import React, { useEffect, useState } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import {
  CartStackNavProps,
  ScreenWrapper,
  colors,
  Text,
  globalStyles,
  SVGS,
  MediaReferenceItem,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  Strings,
} from '@zonofi/zono-app';
import {
  ChannelDetails,
  OrderSourceFiles,
  getCurrentChannel,
  getDefaultOrderSourceFiles,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { camelCase, isEmpty, startCase } from 'lodash';

const getFileNameFromUrl = (url: string) => {
  if (!url) return '';
  const parts = url.split('/');
  const lastPart = parts[parts.length - 1];
  return lastPart.split('?')[0];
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
    }
  }, [data]);
  const handleGoBack = () => navigation.goBack();

  const onItemPress = (item: OrderSourceFiles) => {
    setSourceFileState(item);
  };

  console.log('sourceFileState=-=-=--==-><>>>>', sourceFileState);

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
            {'References'}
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

      <View style={[globalStyles.flex1]}>
        {sourceFileState?.mediaType === 'image' ? (
          <View style={[globalStyles.alCentJcCenter]}>
            <Image
              source={{ uri: sourceFileState?.url }}
              style={[
                globalStyles.borderRd6,
                globalStyles.mT20,
                {
                  width: ACTUAL_WIDTH * 0.92,
                  height: ACTUAL_HEIGHT * 0.68,
                },
              ]}
              resizeMode="contain"
            />
          </View>
        ) : sourceFileState?.mediaType === 'text' ? (
          <View
            style={[
              globalStyles.p12,
              globalStyles.mH20,
              globalStyles.mV20,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
                alignSelf: 'flex-start',
                elevation: 10,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {sourceFileState?.parsedOutput}
            </Text>
          </View>
        ) : (
          <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
            <SVGS.Document width={120} height={120} />
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                globalStyles.mB8,
                globalStyles.mT16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {getFileNameFromUrl(String(sourceFileState?.url))}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].black },
              ]}
            >
              {'Click Open to view the file '}
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.pV12,
                globalStyles.pH12,
                globalStyles.borderRd4,
                globalStyles.mT20,
                { backgroundColor: colors['lightTheme'].black },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].white },
                ]}
              >
                {'Open'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
          contentContainerStyle={{
            gap: 12,
          }}
        >
          {defaultOrderSourceFiles?.map((item, index) => (
            <MediaReferenceItem
              item={item}
              onPress={() => onItemPress?.(item)}
            />
          ))}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};
