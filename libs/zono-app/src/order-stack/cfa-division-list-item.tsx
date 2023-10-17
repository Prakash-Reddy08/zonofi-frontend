import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Animated, {
  Easing,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import React, { useMemo } from 'react';
import { mix } from '@shopify/react-native-skia';
import { getOrderStatus, getOrderStyle } from '../helpers';
import { Divider } from 'react-native-paper';

interface CfaDivisionListItemProps {
  list: any[];
  renderListItem: (item: any) => JSX.Element;
  name: string;
  skuCount: number;
  orderId?: number;
  status?: string;
  splitId: string;
  showDelete?: boolean;
  showStatus?: boolean;
  onDeletePress?: () => void;
  activeOrder: boolean;
  orderedProductCount?: number;
}
export const CfaDivisionListItem: React.FC<CfaDivisionListItemProps> = ({
  list,
  renderListItem,
  name,
  orderId,
  skuCount,
  status,
  splitId,
  showDelete = false,
  onDeletePress,
  activeOrder,
  orderedProductCount,
}) => {
  const animatedRef = useAnimatedRef<View>();
  const open = useSharedValue(false);
  const [more, setMore] = React.useState(true);
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const height = useSharedValue(0);
  const animatedStyle = {
    //@ts-ignore
    icon: useAnimatedStyle(() => {
      return {
        transform: [{ rotateZ: `${mix(progress.value, 0, Math.PI)}rad` }],
      };
    }),
  };

  const isUnmapped = splitId === 'TBD';

  const splitBy = useMemo(() => {
    if (splitId === 'TBD') {
      if (activeOrder) {
        return Strings.TO_BE_ADDED;
      } else {
        return Strings.UNMAPPED_PRODUCTS;
      }
    } else {
      return `${splitId}: `;
    }
  }, [activeOrder, splitId]);

  return (
    <>
      <AccordionTouchable
        animatedRef={animatedRef}
        height={height}
        open={open}
        touchableStyle={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV20,
          !more && { backgroundColor: colors['lightTheme'].lightGreyOpacity50 },
        ]}
        sideEffects={() => {
          setMore(!more);
        }}
      >
        <View
          style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pH12]}
        >
          <View style={[globalStyles.flexRow]}>
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {splitBy}
            </Text>
            {!isUnmapped && (
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                    textDecorationLine: 'underline',
                  },
                ]}
              >
                {name}
              </Text>
            )}
          </View>
          <View style={[globalStyles.flexRow, globalStyles.mV4]}>
            <Text
              style={[
                globalStyles.poppinMedium12,
                {
                  color: colors['lightTheme'].grey,
                },
              ]}
            >
              {Strings.X_SKUS.replace('X', skuCount.toString())}
            </Text>
            {!isUnmapped && orderId && (
              <>
                <View
                  style={[
                    globalStyles.width2,
                    globalStyles.mH8,
                    globalStyles.mV2,
                    { backgroundColor: colors['lightTheme'].grey },
                  ]}
                />
                <Text
                  style={[
                    globalStyles.poppinMedium12,
                    {
                      color: colors['lightTheme'].grey,
                    },
                  ]}
                >
                  {` ${Strings.LINE_SEPARATOR} ${Strings.ORDER_X.replace(
                    'X',
                    orderId.toString()
                  )}`}
                </Text>
              </>
            )}
          </View>
          {!isUnmapped && status && (
            <Tag
              backgroundColor={getOrderStyle(status).backgroundColor}
              textColor={getOrderStyle(status).text}
              text={Strings.STATUS_X.replace('X', getOrderStatus(status))}
            />
          )}
        </View>
        <View style={[globalStyles.flexRowAlCenter]}>
          {!isUnmapped && showDelete && (
            <TouchableOpacity onPress={onDeletePress}>
              <Icon
                name="trash"
                type="evilicon"
                color={colors['lightTheme'].grey}
                size={25}
                style={[globalStyles.mR16]}
              />
            </TouchableOpacity>
          )}
          <Animated.View style={[animatedStyle.icon, globalStyles.pH12]}>
            <Icon
              name="chevron-thin-down"
              type="entypo"
              color={colors['lightTheme'].crayolaBlue}
              size={27}
            />
          </Animated.View>
        </View>
      </AccordionTouchable>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View style={[globalStyles.pH12]}>
          <FlatList
            data={list}
            renderItem={renderListItem}
            ItemSeparatorComponent={() => (
              <View style={[globalStyles.divider]} />
            )}
          />
        </View>
      </AccordionT>
      <Divider
        style={[more ? globalStyles.divider : globalStyles.dividerBlack]}
      />
    </>
  );
};
