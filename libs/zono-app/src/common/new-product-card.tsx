import React from 'react';
import { View, Text } from 'react-native';
import { Tag } from './tag';
import {
  ACTUAL_WIDTH,
  CumulativeProductDetails,
  Strings,
  ZONOAPPROUTES,
  colors,
  fonts,
  getFormattedAmount,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import {
  dispatch,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

export const NewProductCard: React.FC<CumulativeProductDetails> = (props) => {
  const userName = useAppSelector(getUserData)?.firstName;
  const navigation = useNavigation();
  const viewDetailsHandler = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: props.spaceName,
        id: props?.id,
        inviteId: props?.inviteId,
        principalWorkspaceId: props?.principalWorkspaceId,
        spaceName: props?.spaceName,
        workspaceId: props?.clientWorkspaceId,
        profilePic: props?.profilePic,
        customerCode: props?.customerCode,
      })
    );
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
      params: { id: props.productVariantId },
    });
  };

  return (
    <View
      style={[
        {
          width: ACTUAL_WIDTH * 0.42,
          height: 256,
          backgroundColor: colors['lightTheme'].white,
          borderColor: '#F1F2F4',
          borderWidth: 1,
          gap: 30,
          paddingLeft: 16,
          paddingRight: 16,
          paddingBottom: 12,
          borderRadius: 16,
          position: 'relative',
        },
      ]}
    >
      <Image
        source={{ uri: props.imageUrl }}
        style={{
          position: 'absolute',
          top: -23,
          left: 12,
          width: 60,
          height: 80,
          resizeMode: 'contain',
        }}
      />
      <View style={[globalStyles.flexRowAlCenterJcFlexEnd, globalStyles.pT12]}>
        <Tag
          backgroundColor="#E7FFAF"
          text="New"
          textColor="#172B4D"
          font={{
            ...fonts.ttHovesDemiBold,
            fontSize: 10,
            lineHeight: 14,
            paddingHorizontal: 2,
          }}
        />
      </View>
      <View style={[globalStyles.gap16]}>
        <Text
          style={[fonts.ttHovesDemiBold, { fontSize: 12, color: '#8590A2' }]}
        >
          {props.spaceName}
        </Text>
        <Text
          numberOfLines={2}
          style={[
            fonts.ttHovesMedium,
            { fontSize: 14, color: '#2C3E5D', maxWidth: ACTUAL_WIDTH * 0.3 },
          ]}
        >
          {`${props.productName} ${props.qnty}`}
        </Text>

        <View>
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 16, color: '#091E42' }]}
          >
            {getFormattedAmount(props.price)}
          </Text>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                fonts.ttHovesRegular,
                { fontSize: 12, lineHeight: 18, color: '#8590A2' },
              ]}
            >
              PTR:
            </Text>
            <Text
              style={[
                fonts.ttHovesMedium,
                globalStyles.pL4,
                { fontSize: 12, lineHeight: 18, color: '#8590A2' },
              ]}
            >
              {getFormattedAmount(props.ptr)}
            </Text>
            <Text
              style={[
                globalStyles.mH4,
                fonts.ttHovesRegular,

                { fontSize: 18, lineHeight: 18, color: '#8590A2' },
              ]}
            >
              •
            </Text>
            <Text
              style={[
                fonts.ttHovesRegular,
                { fontSize: 12, lineHeight: 18, color: '#8590A2' },
              ]}
            >
              Margin:
            </Text>
            <Text
              style={[
                globalStyles.pL4,
                fonts.ttHovesMedium,
                { fontSize: 12, lineHeight: 18, color: '#5100C6' },
              ]}
            >
              {getFormattedAmount(props.margin)}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.borderRd16,
          globalStyles.alignSelfFlexStart,
          {
            backgroundColor: colors['lightTheme'].black,
          },
        ]}
        onPress={viewDetailsHandler}
      >
        <Text
          style={[
            globalStyles.pH12,
            globalStyles.pV6,
            fonts.ttHovesDemiBold,
            { fontSize: 14, color: colors['lightTheme'].white },
          ]}
        >
          {Strings.VIEW_DETS}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
