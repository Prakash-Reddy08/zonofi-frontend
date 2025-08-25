import { Image, Pressable, View } from 'react-native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import {
  CumulativeScheme,
  dispatch,
  getLinkedWorkspaces,
  store,
  updateSelectedPrincipal,
  updatefromSellerAction,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { camelCase, startCase } from 'lodash';
import { PromotionTag } from '../cart-stack';
import moment from 'moment';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';
import { Text } from '../common';
import { Strings } from '../locales';

interface Props {
  scheme: CumulativeScheme;
}

const IMAGE_DIMENTION = 50;
export const CumulativeSchemeCard: React.FC<Props> = ({ scheme }) => {
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const foundPrincipal = linkedWorkSpaces.find(
    (linkedWorkSpace) =>
      linkedWorkSpace.principalWorkspaceId === scheme.workspaceId,
  );
  const navigation = useNavigation();

  const onPress = () => {
    if (foundPrincipal) {
      dispatch(updatefromSellerAction(false));
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces?.[0].spaceName,
          id: linkedWorkSpaces?.[0]?.id,
          inviteId: linkedWorkSpaces?.[0]?.inviteId,
          principalWorkspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
          spaceName: linkedWorkSpaces?.[0]?.spaceName,
          workspaceId: linkedWorkSpaces?.[0]?.clientWorkspaceId,
          profilePic: linkedWorkSpaces?.[0]?.profilePic,
          customerCode: linkedWorkSpaces?.[0]?.customerCode,
        }),
      );
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        params: {
          id: 1,
        },
      });
    }
  };

  const startMoment = moment(scheme.startsAt);
  const endMoment = moment(scheme.endsAt);

  const formattedStartDate = startMoment.format('Do MMMM');
  const formattedEndDate = endMoment.format('Do MMMM');

  const formattedDateRange = `${formattedStartDate} to ${formattedEndDate}`;
  return (
    <Pressable
      style={[
        globalStyles.p16,
        globalStyles.borderRd16,
        {
          backgroundColor: colors['lightTheme'].white,
          borderWidth: 1,
          borderColor: colors['lightTheme'].background,
          width: ACTUAL_WIDTH * 0.9,
        },
      ]}
      onPress={onPress}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.gap8]}>
          <View style={[globalStyles.flexRowJcSpaceBetn, globalStyles.gap8]}>
            <View style={[globalStyles.gap8]}>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
                <Icon
                  type={'material-community'}
                  name={'check-decagram'}
                  size={14}
                  color={colors['lightTheme'].checkGreen}
                />
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.letterSpaceMinusZeroPointOneTwo,
                    { color: colors['lightTheme'].darkGrey },
                  ]}
                >
                  {' '}
                  {startCase(camelCase(foundPrincipal?.spaceName || ''))}
                </Text>
                <PromotionTag
                  promotionType={scheme?.promotionType}
                  baseQty={Number(scheme?.promotionMetaData?.minQtyASC)}
                  freeQty={Number(scheme?.promotionMetaData?.freeQtyASC)}
                  discount={Number(scheme?.promotionMetaData?.discountASC)}
                />
              </View>

              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {scheme?.name || ''}
              </Text>
            </View>
            {foundPrincipal?.profilePic && (
              <Image
                source={{ uri: foundPrincipal.profilePic }}
                style={[
                  globalStyles.borderWidth1,
                  {
                    width: IMAGE_DIMENTION,
                    height: IMAGE_DIMENTION,
                  },
                ]}
              />
            )}
          </View>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap8,
              globalStyles.flexWrap,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
              <SVGS.Valid />
              <Text
                style={
                  (globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight22,
                  { color: colors['lightTheme'].midGrey })
                }
              >
                {Strings.VALID}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight14,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {formattedDateRange}
              </Text>
            </View>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.DOT}
            </Text>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
              <SVGS.MOQ />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight22,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {Strings.MOQ}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight22,
                  { color: colors['lightTheme'].grass },
                ]}
              >
                {' '}
                {scheme.promotionMetaData?.minQtyASC}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          globalStyles.mV4,
          { backgroundColor: colors['lightTheme'].background },
        ]}
      />
      <View style={[globalStyles.flexRow, globalStyles.gap8]}>
        <Text style={[globalStyles.ttHovesMedium14, globalStyles.lineHeight22]}>
          {Strings.PTR}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {getFormattedAmount(
            scheme?.promotionMetaData?.productVariant?.priceWithTax || 0,
          )}
        </Text>
      </View>
    </Pressable>
  );
};
