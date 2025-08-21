import React from 'react';
import { View } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { CollectMediaItem } from '../../types';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { MediaFileItem } from '../../seller-action-stack';
import { Strings } from '../../locales';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface PaymentMediaDetailsProps {
  isLoading: boolean;
  paymentMediaFiles: CollectMediaItem[];
  onMediaThreeDotPress: (item: CollectMediaItem) => void;
  selectedFileName?: string;
}

export const PaymentMediaDetails: React.FC<PaymentMediaDetailsProps> = ({
  isLoading,
  paymentMediaFiles = [],
  onMediaThreeDotPress,
  selectedFileName = '',
}) => {
  return (
    <View style={[globalStyles.mB24]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.UPLOAD_PAYMENT_RECEIPT}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mT4,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {Strings.UPLOAD_PAYMENT_REQUEST}
      </Text>

      <View
        style={[
          globalStyles.mT16,
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {isLoading ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.05}
            width={ACTUAL_WIDTH * 0.85}
            visible={false}
            shimmerStyle={[globalStyles.borderRd6]}
          />
        ) : (
          paymentMediaFiles?.map((item, index) => (
            <View key={index}>
              <MediaFileItem
                item={item}
                isDisable={true}
                needSpace={index !== 0}
                onMediaThreeDotPress={onMediaThreeDotPress}
                selectedFileName={selectedFileName}
              />
            </View>
          ))
        )}
      </View>
    </View>
  );
};
