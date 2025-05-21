import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { SVGS } from '../assets';
import { Text } from './text';
import { getImageSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { Image } from 'react-native';
import { Strings } from '../locales';
export interface ImageSearchLoaderProps {
  isLoading: boolean;
}

export const ImageSearchLoader: React.FC<ImageSearchLoaderProps> = ({
  isLoading,
}) => {
  const imageSearchKey = useAppSelector(getImageSearchKey);
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
        {
          backgroundColor: colors['lightTheme'].mistGray,
          height: ACTUAL_HEIGHT * 0.8,
        },
      ]}
    >
      <View style={[globalStyles.borderRd20, globalStyles.p20]}>
        <Image
          source={{ uri: imageSearchKey?.path }}
          style={[
            globalStyles.borderRd20,
            {
              width: ACTUAL_WIDTH * 0.9,
              height: ACTUAL_HEIGHT * 0.6,
              resizeMode: 'contain',
            },
          ]}
        />
      </View>
      <View
        style={[
          globalStyles.p20,
          globalStyles.flexRowAlCenter,
          globalStyles.posAbsolute,
          globalStyles.borderRd12,
          globalStyles.gap12,
          globalStyles.flex1,
          {
            backgroundColor: isLoading
              ? colors['lightTheme'].black
              : colors['lightTheme'].paleRose,
          },
        ]}
      >
        {isLoading ? (
          <>
            <ActivityIndicator
              color={colors['lightTheme'].lynxBlue}
              size={'small'}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: colors['lightTheme'].white },
              ]}
            >
              {Strings.FETCHING_PRODUCTS_TXT}
            </Text>
          </>
        ) : (
          <View style={[globalStyles.alCentJcCenter, globalStyles.gap8]}>
            <SVGS.DangerM />
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: colors['lightTheme'].red70Opacity },
              ]}
            >
              {Strings.PRODUCT_NOT_FOUND_2}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
