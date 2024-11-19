import { getBackgroundColor } from '@zonofi/chats-common';
import {
  CFAWithMOQ,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Divider } from 'react-native-paper';

interface Props {}

export const CfaPreviewSection: React.FC<Props> = () => {
  const { selectedCfaWithMOQ } = useAddProductContext();

  return (
    <View style={[globalStyles.gap16]}>
      <Text
        style={[
          globalStyles.pH16,
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
            letterSpacing: 1.2,
          },
        ]}
      >
        {Strings.CFAS}
      </Text>
      <View
        style={[
          globalStyles.borderRd12,
          globalStyles.gap16,
          globalStyles.pV24,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {selectedCfaWithMOQ.map((item, index) => (
          <React.Fragment key={index}>
            <CfaWithMOQCard key={index} item={item} />
            {index !== 0 && (
              <Divider key={index} style={globalStyles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

const CfaWithMOQCard: React.FC<{
  item: CFAWithMOQ;
}> = ({ item }) => {
  const avatarBgColor = getBackgroundColor(item.name);
  return (
    <View
      style={[
        globalStyles.gap10,
        {
          borderBottomColor: colors['lightTheme'].chineseWhite,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd100,
            globalStyles.WH36,
            { backgroundColor: avatarBgColor },
          ]}
        >
          <SVGS.CFASLocation />
        </View>
        <Text
          style={[
            globalStyles.pH16,
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {item?.name}
        </Text>
      </View>
      <View
        style={[
          globalStyles.pH16,
          globalStyles.flexWrap,
          globalStyles.flexRow,
          globalStyles.gap4,
        ]}
      >
        <Text
          style={[
            globalStyles.borderRd6,
            globalStyles.pH8,
            globalStyles.pV6,
            globalStyles.ttHovesDemiBold10,
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {`MOQ: ${item?.moq}`}
        </Text>
      </View>
    </View>
  );
};
