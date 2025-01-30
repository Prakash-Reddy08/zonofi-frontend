import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';

interface AssignComponentProps {
  data: any[];
  renderItem: ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => React.ReactElement;
  onSelectPress?: () => void;
  title: string;
  subTitle?: string;
  selectButtonLabel: string;
  margintop?: number;
  onSelectTop?: number;
}

export const AssignComponent: React.FC<AssignComponentProps> = ({
  data,
  renderItem,
  onSelectPress,
  title,
  subTitle,
  selectButtonLabel,
  margintop,
  onSelectTop,
}) => (
  <>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        globalStyles.letterSpaceOneAndtwoTenth,
        { color: colors['lightTheme'].secondaryBlack, marginTop: margintop },
      ]}
    >
      {title}
    </Text>
    <Text
      style={[
        globalStyles.ttHovesRegular14,
        globalStyles.mV10,
        { color: colors['lightTheme'].darkGrey },
      ]}
    >
      {subTitle}
    </Text>
    {data?.length > 0 && (
      <FlatList
        data={data}
        renderItem={({ item, index }) => renderItem({ item, index })}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
      />
    )}
    <TouchableOpacity
      onPress={onSelectPress}
      activeOpacity={0.7}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white, marginTop: onSelectTop },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View
          style={[
            globalStyles.borderRd50,
            globalStyles.alCentJcCenter,
            {
              width: 24,
              height: 24,
              backgroundColor: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          <Icon
            type={'feather'}
            name={'plus'}
            size={18}
            color={colors['lightTheme'].white}
          />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.mL8,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {selectButtonLabel}
        </Text>
      </View>
      <Icon
        type={'feather'}
        name={'chevron-right'}
        size={28}
        color={colors['lightTheme'].textSecondaryGRey}
      />
    </TouchableOpacity>
  </>
);
