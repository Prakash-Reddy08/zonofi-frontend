import React, { useEffect, useState } from 'react';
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

  const handleGoBack = () => navigation.goBack();
  const onItemPress = (item: OrderSourceFiles) => setSourceFileState(item);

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

      <View style={[globalStyles.flex1]}>
        <MediaReferenceContentView sourceFileItem={sourceFileState}/>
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
