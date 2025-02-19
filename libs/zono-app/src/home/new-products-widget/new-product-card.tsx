import { useNavigation } from '@react-navigation/native';
import { getFormattedAmount } from '@zonofi/common';
import {
  Product,
  dispatch,
  getLinkedWorkspaces,
  store,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { Tag, Text } from '../../common';
import { getFormattedName } from '../../helpers';
import { Strings } from '../../locales';

const IMAGE_SIZE = 50;

interface Props {
  product: Product;
}

export const NewProductCard: React.FC<Props> = ({ product }) => {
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
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
        params: { id: productVariant.id },
      });
    }
  };

  return (
    <View
      style={[
        globalStyles.pH12,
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
        {foundPrincipal?.profilePic ? (
          <Image
            source={{ uri: foundPrincipal.profilePic }}
            style={{
              width: IMAGE_SIZE,
              height: IMAGE_SIZE,
              resizeMode: 'contain',
            }}
          />
        ) : (
          <View />
        )}
        <Tag
          backgroundColor={colors['lightTheme'].paleLime}
          text={getFormattedName(Strings.NEW)}
          textColor={colors['lightTheme'].textPrimary}
          containerStyle={[
            globalStyles.mT12,
            globalStyles.alignSelfFlexStart,
            globalStyles.borderRd2,
          ]}
          font={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.lineHeight14,
            globalStyles.pH2,
          ]}
        />
      </View>
      <View style={[globalStyles.gap10, globalStyles.pT10]}>
        {foundPrincipal?.spaceName && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              {
                color: colors['lightTheme'].textPrimaryGrey,
                maxWidth: ACTUAL_WIDTH * 0.4,
              },
            ]}
          >
            {getFormattedName(foundPrincipal?.spaceName || '')}
          </Text>
        )}
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            {
              color: colors['lightTheme'].tertiaryTextBlack,
              maxWidth: ACTUAL_WIDTH * 0.4,
            },
          ]}
        >
          {getFormattedName(productVariant?.name || '')}
        </Text>

        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mB2,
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
              {Strings.PTR_COLON}
            </Text>
            <Text
              style={[
                globalStyles.pL4,
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {getFormattedAmount((productVariant?.PTR || 0) / 100)}
            </Text>
            <Text
              style={[
                globalStyles.mH4,
                globalStyles.ttHovesRegular18,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.DOT_SEPERATOR_M}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.MARGIN}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].indigo },
              ]}
            >
              {getFormattedAmount(
                Math.abs(
                  ((productVariant?.PTR || 0) - productVariant?.price) / 100
                )
              ) || 0}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.borderRd16,
          globalStyles.alignSelfFlexStart,
          globalStyles.mB8,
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
