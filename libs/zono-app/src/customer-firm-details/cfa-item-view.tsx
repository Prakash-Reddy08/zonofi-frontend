import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles, Strings, Text, SVGS } from '@zonofi/zono-app';
import { hash } from '@zonofi/common';

interface CfaItemViewProps {
  item: any;
  index: number;
  onItemPress: (id: string) => void;
  isLast?: boolean;
}

export const CfaItemView: React.FC<CfaItemViewProps> = ({
  item,
  index,
  onItemPress,
  isLast,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(item?.supplierName, backGrounds.length)];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        index === 0 && globalStyles.borderRdTop12,
        isLast && globalStyles.borderRdBottom12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      onPress={() => onItemPress(item?.id)}
      disabled={item.disabledCFA}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV10,
          globalStyles.pL14,
          globalStyles.pR18,
        ]}
      >
        <View style={[globalStyles.flexRow]}>
          <View
            style={[
              globalStyles.p10,
              globalStyles.borderRd100,
              { backgroundColor: bgColor },
            ]}
          >
            <SVGS.CFASLocation />
          </View>

          <View style={[globalStyles.mL12]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item?.supplierName}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {`${item?.numberOfDivisions} ${Strings.DIVISIONS}`}
            </Text>
          </View>
        </View>
        <Icon
          type={'material-community'}
          name={
            item?.disabledCFA
              ? 'checkbox-marked-circle'
              : item?.selected
              ? 'checkbox-marked-circle'
              : 'checkbox-blank-circle-outline'
          }
          size={20}
          color={
            item?.disabledCFA
              ? colors['lightTheme'].textSecondaryGRey
              : item?.selected
              ? colors['lightTheme'].brandiesBlue
              : colors['lightTheme'].textSecondaryGRey
          }
        />
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.alignSelfFlexEnd,
          { width: '84%' },
        ]}
      />
    </TouchableOpacity>
  );
};
