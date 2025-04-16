import { colors, globalStyles, SVGS } from '@zonofi/zono-app';
import { View, Text } from 'react-native';
import { CustomerSegment, useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

type TagGroupCardProps = {
  title: String;
  data: CustomerSegment[]
};


export const SegmentsTagGroup: React.FC<TagGroupCardProps> = ({ title, data }) => {
  const LoggedInUserType = useGetLoggedInUserType()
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
            globalStyles.ttHovesRegular16,
            globalStyles.mB8,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {title}
        </Text>
        
        {LoggedInUserType !== 'sales' && (
        <SVGS.Add />
        ) }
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
              {item.channelName}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
