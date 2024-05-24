import React from 'react';
import { View, Text } from 'react-native';
import { Tag } from './tag';
import { getFormattedAmount } from '@zonofi/common';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import {
  Product,
  dispatch,
  getLinkedWorkspaces,
  getUserData,
  getWorkspaceId,
  store,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_WIDTH, Strings } from '../constants';

const IMAGE_SIZE = 50;

interface Props {
  product: Product;
}

export const NewProductCard: React.FC<Props> = ({ product }) => {
  const userName = useAppSelector(getUserData)?.firstName;
  const workspaceId = getWorkspaceId(store.getState());
  const productVariant = product.productVariants?.[0];
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const navigation = useNavigation();
  const foundPrincipal = linkedWorkSpaces.find(
    (principalWorkspace) =>
      principalWorkspace.principalWorkspaceId == workspaceId
  );

  const viewDetailsHandler = () => {
    if (foundPrincipal) {
      dispatch(
        updateSelectedPrincipal({
          customerName: foundPrincipal?.spaceName,
          id: foundPrincipal?.id,
          inviteId: foundPrincipal?.inviteId,
          principalWorkspaceId: foundPrincipal.principalWorkspaceId,
          spaceName: foundPrincipal?.spaceName,
          workspaceId: foundPrincipal?.clientWorkspaceId,
          profilePic: foundPrincipal?.profilePic,
          customerCode: foundPrincipal?.customerCode,
        })
      );
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
        params: { id: productVariant.id },
      });
    }
  };

  return (
    <View
      style={[
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: '#F1F2F4',
          borderWidth: 1,
          gap: 10,
          paddingLeft: 16,
          paddingRight: 16,
          paddingBottom: 12,
          borderRadius: 16,
          position: 'relative',
          justifyContent: 'space-between',
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn]}>
        {foundPrincipal?.profilePic && (
          <Image
            source={{ uri: foundPrincipal?.profilePic || '' }}
            style={{
              width: IMAGE_SIZE,
              height: IMAGE_SIZE,
              resizeMode: 'contain',
            }}
          />
        )}
        {!foundPrincipal?.profilePic && <View></View>}
        <Tag
          backgroundColor="#E7FFAF"
          text="New"
          textColor="#172B4D"
          containerStyle={[globalStyles.mT12, globalStyles.alignSelfFlexEnd]}
          font={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.lineHeight14,
            globalStyles.pH2,
          ]}
        />
      </View>
      <View style={[globalStyles.gap16]}>
        {foundPrincipal?.spaceName && (
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 12, color: '#8590A2' }]}
          >
            {foundPrincipal?.spaceName}
          </Text>
        )}
        <Text
          // numberOfLines={2}
          style={[
            fonts.ttHovesMedium,
            { fontSize: 14, color: '#2C3E5D', maxWidth: ACTUAL_WIDTH * 0.3 },
          ]}
        >
          {/* {`${props.productName} ${props.qnty}`} */}
          {`${productVariant?.name || ''} ${productVariant?.minOrderQty}`}
        </Text>

        <View>
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 16, color: '#091E42' }]}
          >
            {getFormattedAmount(productVariant?.price)}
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
              {getFormattedAmount(productVariant?.PTR)}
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
              {productVariant?.margin || 0}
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
            alignContent: 'flex-end',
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
