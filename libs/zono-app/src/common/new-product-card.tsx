import React from 'react';
import { View, Text } from 'react-native';
import { Tag } from './tag';
import {
  ACTUAL_WIDTH,
  Strings,
  colors,
  fonts,
  getFormattedAmount,
  globalStyles,
} from '@zonofi/zono-app';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import {
  Product,
  ProductVariants,
  dispatch,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

const IMAGE_SIZE = 50;

interface Props {
  product: ProductVariants;
}

export const NewProductCard: React.FC<Props> = ({ product }) => {
  const userName = useAppSelector(getUserData)?.firstName;
  const navigation = useNavigation();
  // const viewDetailsHandler = () => {
  //   dispatch(
  //     updateSelectedPrincipal({
  //       customerName: props.spaceName,
  //       id: props?.id,
  //       inviteId: props?.inviteId,
  //       principalWorkspaceId: props?.principalWorkspaceId,
  //       spaceName: props?.spaceName,
  //       workspaceId: props?.clientWorkspaceId,
  //       profilePic: props?.profilePic,
  //       customerCode: props?.customerCode,
  //     })
  //   );
  //   navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
  //     screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
  //     params: { id: props.productVariantId },
  //   });
  // };

  return (
    <View
      style={[
        {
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
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn]}>
        {/* <Image
          source={{ uri: props.imageUrl }}
          style={{
            width: IMAGE_SIZE,
            height: IMAGE_SIZE,
            resizeMode: 'contain',
          }}
        /> */}
        <View></View>
        <Tag
          backgroundColor="#E7FFAF"
          text="New"
          textColor="#172B4D"
          containerStyle={[globalStyles.mT12]}
          font={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.lineHeight14,
            globalStyles.pH2,
          ]}
        />
      </View>
      <View style={[globalStyles.gap16]}>
        {/* <Text
          style={[fonts.ttHovesDemiBold, { fontSize: 12, color: '#8590A2' }]}
        >
          {props.spaceName}
        </Text> */}
        <Text
          // numberOfLines={2}
          style={[
            fonts.ttHovesMedium,
            { fontSize: 14, color: '#2C3E5D', maxWidth: ACTUAL_WIDTH * 0.3 },
          ]}
        >
          {/* {`${props.productName} ${props.qnty}`} */}
          {`${product?.name || ''} ${product?.minOrderQty}`}
        </Text>

        <View>
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 16, color: '#091E42' }]}
          >
            {getFormattedAmount(product?.price)}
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
              {getFormattedAmount(product?.PTR)}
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
              {product?.margin || ''}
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
        // onPress={viewDetailsHandler}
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
