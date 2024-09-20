import { TouchableOpacity, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH, Strings } from '../constants';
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
import { POLines } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface CfaDivisionListItemProps {
  list: any[];
  index?: number;
  isLastItem?: number;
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
  index,
  isLastItem,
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
  const listTyped: POLines[] = list;
  const animatedRef = useAnimatedRef<View>();
  const open = useSharedValue(true);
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
      return ``;
    }
  }, [activeOrder, splitId]);

  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<POLines[]>([]);
  const itemsPerPage = 5;
  // Calculate the maximum number of pages
  const maxPage = Math.ceil(listTyped?.length / itemsPerPage);

  const handleEndReached = () => {
    // If the current page is less than the maximum page, increment the page
    if (currPage < maxPage) {
      setCurrPage(currPage + 1);
    }
  };

  React.useEffect(() => {
    if (!_.isNil(listTyped) && !_.isEmpty(listTyped)) {
      // Calculate the start and end indices for the current page
      const endIndex = currPage * itemsPerPage;
      const d = listTyped?.slice(0, endIndex); // Get the items for the current page
      setData([...d]);
    }
  }, [currPage, list]);

  return (
    <>
      <AccordionTouchable
        animatedRef={animatedRef}
        height={height}
        open={open}
        touchableStyle={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV16,
          globalStyles.borderRdTop16,
          index === isLastItem && globalStyles.borderRdBottom16,
          !more && {
            backgroundColor: colors['lightTheme'].white,
            borderBottomColor: colors['lightTheme'].chineseWhite,
          },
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
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].orange },
              ]}
            >
              {splitBy}
            </Text>
            {!isUnmapped && (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  {
                    color: colors['lightTheme'].secondaryTextBlack,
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
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {Strings.X_SKUS.replace('X', skuCount.toString())}
            </Text>
            {!isUnmapped && orderId && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {` ${Strings.LINE_SEPARATOR} ${Strings.ORDER_X.replace(
                  'X',
                  orderId.toString()
                )}`}
              </Text>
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
            <TouchableOpacity
              onPress={onDeletePress}
              style={[
                globalStyles.padding7,
                globalStyles.mR10,
                {
                  borderWidth: 1,
                  borderRadius: 50,
                  borderColor: colors['lightTheme'].danger,
                },
              ]}
            >
              <Icon
                name="trash-2"
                type="feather"
                color={colors['lightTheme'].danger}
                size={20}
              />
            </TouchableOpacity>
          )}
          <Animated.View style={[animatedStyle.icon, globalStyles.pH12]}>
            <Icon
              name="chevron-thin-down"
              type="entypo"
              color={colors['lightTheme'].primary}
              size={24}
            />
          </Animated.View>
        </View>
      </AccordionTouchable>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.alignSelfCenter,
          { width: more ? ACTUAL_WIDTH * 0.88 : ACTUAL_WIDTH * 0.82 },
        ]}
      />
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View
          style={[
            globalStyles.pH12,
            globalStyles.pT10,
            globalStyles.pB8,
            isLastItem && globalStyles.borderRdBottom16,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          {data?.map((item, index) => {
            const isLastItem = index === data?.length - 1;
            return renderListItem({ item, isLastItem });
          })}
          {currPage < maxPage && (
            <TouchableOpacity
              onPress={handleEndReached}
              style={[
                globalStyles.alignSelfCenter,
                globalStyles.borderRd16,
                globalStyles.pV4,
                globalStyles.pH8,
                globalStyles.mB10,
                { backgroundColor: colors['lightTheme'].persianBlue },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                Load More
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </AccordionT>
    </>
  );
};
