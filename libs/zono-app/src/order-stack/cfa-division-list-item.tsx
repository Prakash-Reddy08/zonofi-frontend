import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { AccordionT, AccordionTouchable, Tag } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Animated, {
  Easing,
  measure,
  runOnUI,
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
  const listTyped: POLines[] = list;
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

  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<POLines[]>([]);
  const itemsPerPage = 5;

  const handleEndReached = () => {
    // Calculate the maximum number of pages
    const maxPage = Math.ceil(listTyped?.length / itemsPerPage);

    // If the current page is less than the maximum page, increment the page
    if (currPage < maxPage) {
      setCurrPage(currPage + 1);
    }
  };

  React.useEffect(() => {
    if (!_.isNil(listTyped) && !_.isEmpty(listTyped) && currPage >= 1) {
      // Calculate the start and end indices for the current page
      const startIndex = (currPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const d = listTyped?.slice(startIndex, endIndex); // Get the items for the current page

      setData((prevData) => [...prevData, ...d]);
    }
  }, [currPage]);

  // React.useEffect(() => {
  //   if (data.length > 0) {
  //     console.log('LOGGGGG');
  //     runOnUI(() => {
  //       'worklet';
  //       const measurement = measure(animatedRef);
  //       height.value = measurement?.height;
  //     })();
  //   }
  // }, [data]);

  return (
    <>
      <Divider
        style={[more ? globalStyles.divider : globalStyles.dividerBlack]}
      />
      <AccordionTouchable
        animatedRef={animatedRef}
        height={height}
        open={open}
        touchableStyle={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV16,
          !more && {
            backgroundColor: colors['lightTheme'].lightGreyOpacity50,
            borderBottomColor: colors['lightTheme'].chineseWhite,
            borderBottomWidth: 1,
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
            data={data}
            renderItem={renderListItem}
            ItemSeparatorComponent={() => (
              <View style={[globalStyles.divider]} />
            )}
          />
          <TouchableOpacity onPress={handleEndReached}>
            <Text
              style={[
                globalStyles.poppinMedium20,
                { color: colors['lightTheme'].persianBlue },
              ]}
            >
              Load More
            </Text>
          </TouchableOpacity>
        </View>
      </AccordionT>
    </>
  );
};
