import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Text } from '../common';
import { InviteUserType } from '../types';

interface RouteSegmentTagsProps {
  title: string;
  data: any[];
  onPlusIconPress: () => void;
}

export const RouteSegmentTags: React.FC<RouteSegmentTagsProps> = ({
  title,
  data,
  onPlusIconPress,
}) => {
  const loggedInUserType = useGetLoggedInUserType();

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT6]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {title}
        </Text>

        {loggedInUserType !== InviteUserType.SALES_LOWER && (
          <TouchableOpacity
            onPress={onPlusIconPress}
            hitSlop={globalStyles.hitSlopStyle}
          >
            <SVGS.Add />
          </TouchableOpacity>
        )}
      </View>

      <View
        style={[
          globalStyles.flexRow,
          globalStyles.flexWrap,
          globalStyles.gap8,
          globalStyles.mT22,
        ]}
      >
        {data.map((item, index) => (
          <View
            key={index}
            style={[
              globalStyles.p8,
              globalStyles.borderRd4,
              { backgroundColor: colors['lightTheme'].snowColor },
            ]}
          >
            <Text
              style={[
                { color: colors['lightTheme'].textPrimary },
                globalStyles.ttHovesRegular14,
              ]}
            >
              {item?.channelName || item?.name || '-'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
