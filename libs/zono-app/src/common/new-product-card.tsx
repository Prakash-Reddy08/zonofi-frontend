import { useNavigation } from '@react-navigation/native';
import { getFormattedAmount } from '@zonofi/common';
import {
  Product,
  dispatch,
  getLinkedWorkspaces,
  getWorkspaceId,
  store,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { colors, fonts, globalStyles } from '../styles';
import { Tag } from './tag';
import { camelCase, lowerCase, startCase, upperCase } from 'lodash';

const IMAGE_SIZE = 50;

interface Props {
  product: Product;
}

export const NewProductCard: React.FC<Props> = ({ product }) => {
  const workspaceId = getWorkspaceId(store.getState());
  const productVariant = product.productVariants?.[0];
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const navigation = useNavigation();
  const foundPrincipal = linkedWorkSpaces.find(
    (principalWorkspace) =>
      principalWorkspace.principalWorkspaceId === product?.workspaceId
  );

  const viewDetailsHandler = () => {
    if (foundPrincipal) {
      dispatch(
        updateSelectedPrincipal({
          customerName: foundPrincipal.spaceName,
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
        globalStyles.pH16,
        globalStyles.pB12,
        globalStyles.borderRd16,
        globalStyles.gap10,
        globalStyles.flexColJcSpaceBetn,
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn]}>
        {foundPrincipal?.profilePic && (
          <Image
            source={{ uri: foundPrincipal.profilePic || '' }}
            style={{
              width: IMAGE_SIZE,
              height: IMAGE_SIZE,
              resizeMode: 'contain',
            }}
          />
        )}
        {!foundPrincipal?.profilePic && <View></View>}
        <Tag
          backgroundColor={colors['lightTheme'].paleLime}
          text={startCase(lowerCase(Strings.NEW))}
          textColor={colors['lightTheme'].textPrimary}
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
            style={[
              globalStyles.ttHovesDemiBold12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {foundPrincipal.spaceName}
          </Text>
        )}
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            {
              color: colors['lightTheme'].tertiaryTextBlack,
              maxWidth: ACTUAL_WIDTH * 0.3,
            },
          ]}
        >
          {/* {`${props.productName} ${props.qnty}`} */}
          {`${productVariant?.name || ''} ${productVariant?.minOrderQty}`}
        </Text>

        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {getFormattedAmount(productVariant?.price)}
          </Text>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              PTR:
            </Text>
            <Text
              style={[
                globalStyles.pL4,
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {getFormattedAmount(productVariant?.PTR / 100)}
            </Text>
            <Text
              style={[
                globalStyles.mH4,
                globalStyles.ttHovesRegular18,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              •
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              Margin:
            </Text>
            <Text
              style={[
                globalStyles.pL4,
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].indigo },
              ]}
            >
              {getFormattedAmount(
                (productVariant?.PTR - productVariant?.price) / 100
              ) || 0}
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
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.VIEW_DETS}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
