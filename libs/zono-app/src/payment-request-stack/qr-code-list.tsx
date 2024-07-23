import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { globalStyles, colors } from '../styles';
import { Strings } from '../constants';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedRef,
} from 'react-native-reanimated';
import { Pagination } from './pagination';
import { QRImageView } from './qr-image-view';

interface QRCodeListProps {
  QRcodeData: any[];
  handleSelect: (index: number) => void;
  onAddNewQRPress?: () => void;
  onManagePress?: (item: any) => void;
  screen?: string;
}

export const QRCodeList: React.FC<QRCodeListProps> = ({
  QRcodeData = [],
  handleSelect,
  onAddNewQRPress,
  onManagePress,
  screen = '',
}) => {
  const scrollViewRef = useAnimatedRef(null);
  const [newData, setNewData] = useState([
    { key: 'spacer-left' },
    ...QRcodeData,
    { key: 'spacer-right' },
  ]);
  const { width } = useWindowDimensions();
  const SIZE = width * 0.8;
  const SPACER = (width - SIZE) / 2;
  const x = useSharedValue(0);
  const offSet = useSharedValue(0);

  useEffect(() => {
    setNewData([
      { key: 'spacer-left' },
      ...QRcodeData,
      { key: 'spacer-right' },
    ]);
  }, [QRcodeData]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
    onMomentumEnd: (e) => {
      offSet.value = e.contentOffset.x;
    },
  });

  const AddNewQRComponent = () => (
    <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mB18]}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.p4]}
        onPress={onAddNewQRPress}
      >
        <Icon
          type={'entypo'}
          name={'plus'}
          size={16}
          color={colors['lightTheme'].brandiesBlue}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.mL4,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.ADD_NEW_QR}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View>
      <Animated.ScrollView
        ref={scrollViewRef}
        onScroll={onScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={SIZE}
        horizontal
        bounces={false}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
      >
        {newData.map((item, index) => {
          return (
            <View>
              <QRImageView
                key={index}
                index={index}
                item={item}
                x={x}
                size={SIZE}
                spacer={SPACER}
                handleSelect={handleSelect}
                onManagePress={onManagePress}
              />
            </View>
          );
        })}
      </Animated.ScrollView>
      <Pagination data={QRcodeData} x={x} size={SIZE} />
      {screen === 'paymentview' && <AddNewQRComponent />}
    </View>
  );
};
