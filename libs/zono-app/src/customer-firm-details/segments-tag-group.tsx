import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  CustomerSegment,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Text } from '../common';

type TagGroupCardProps = {
  title: string;
  data: CustomerSegment[];
  showBottomSheetModal: (clickedTitle: string) => void;
};

export const SegmentsTagGroup: React.FC<TagGroupCardProps> = ({
  title,
  data,
  showBottomSheetModal,
}) => {
  const LoggedInUserType = useGetLoggedInUserType();
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.p12,
        globalStyles.mH10,
        globalStyles.mT10,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRow,
          globalStyles.justifyContentSpcbtwn,
          { marginHorizontal: 4 },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.mB8,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {title}
        </Text>
        {LoggedInUserType !== 'sales' && (
          <TouchableOpacity
            onPress={() => {
              showBottomSheetModal(title);
            }}
          >
            <SVGS.Add />
          </TouchableOpacity>
        )}
      </View>
      <View
        style={[globalStyles.flexRow, globalStyles.flexWrap, globalStyles.gap8]}
      >
        {data.map((item, index) => (
          <View
            key={index}
            style={[
              globalStyles.pH10,
              globalStyles.pV6,
              globalStyles.m4,
              globalStyles.borderRd4,
              {
                backgroundColor: colors['lightTheme'].snowColor,
              },
            ]}
          >
            <Text
              style={[
                { color: colors['lightTheme'].textPrimary },
                globalStyles.ttHovesRegular14,
              ]}
            >
              {item?.channelName?.trim() || item?.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
