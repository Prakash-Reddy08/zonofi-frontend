import React, { useCallback } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text, SVGS, colors, globalStyles, Strings } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface DivisionItem {
  id: any;
  name: string;
  assignedToCustomer?: boolean;
}

interface CfaData {
  id: number;
  name: string;
  divisions: DivisionItem[];
}

interface CFADivisonListItem {
  item: CfaData;
  index: number;
  isEdit: boolean;
  itemIndex: number;
  handleEditPress: (index: number) => void;
  handleCancelPress: (index: number) => void;
  onDivisionSelection: (item: any, divIndex: number, cfaIndex: number) => void;
}

export const CFADivisonListItem: React.FC<CFADivisonListItem> = ({
  item,
  index,
  isEdit,
  itemIndex,
  handleEditPress,
  handleCancelPress,
  onDivisionSelection,
}) => {
  const renderDivisionItem = useCallback(
    (item: DivisionItem, divIndex: number, cfaIndex: number) => (
      <TouchableOpacity
        key={item?.name}
        activeOpacity={0.7}
        disabled={!(isEdit && itemIndex === cfaIndex)}
        style={globalStyles.m4}
        onPress={() => onDivisionSelection(item, divIndex, cfaIndex)}
      >
        <View
          style={[
            globalStyles.pH8,
            globalStyles.pV6,
            globalStyles.borderRd6,
            globalStyles.flexRowAlCenter,
            {
              backgroundColor: item?.assignedToCustomer
                ? colors['lightTheme'].background
                : colors['lightTheme'].cerulean,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium13,
              {
                color: item?.assignedToCustomer
                  ? colors['lightTheme'].textPrimary
                  : colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {item?.name}
          </Text>
          {isEdit && itemIndex === cfaIndex && (
            <View style={globalStyles.mL5}>
              <Icon
                type="feather"
                name={item?.assignedToCustomer ? 'x-circle' : 'plus-circle'}
                color={
                  item?.assignedToCustomer
                    ? colors['lightTheme'].secondaryTextBlack
                    : colors['lightTheme'].brandiesBlue
                }
                size={14}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    ),
    [isEdit, itemIndex]
  );

  return (
    <View key={item?.id} style={globalStyles.mB8}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.pT20,
          globalStyles.borderRdTop12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={globalStyles.flexRowAlCenter}>
          <Icon
            type="feather"
            name="map-pin"
            color={colors['lightTheme'].secondaryTextBlack}
            size={16}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mL8,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {item?.name}
          </Text>
        </View>
        {!isEdit || index !== itemIndex ? (
          <TouchableOpacity
            activeOpacity={0.7}
            style={globalStyles.flexRowAlCenter}
            onPress={() => handleEditPress(index)}
          >
            <SVGS.FirmEdit />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mL8,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.EDIT}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <Divider style={globalStyles.divider} />
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRow,
          globalStyles.flexWrap,
          globalStyles.pH12,
          {
            backgroundColor: colors['lightTheme'].white,
            borderBottomLeftRadius: isEdit && index === itemIndex ? 0 : 12,
            borderBottomRightRadius: isEdit && index === itemIndex ? 0 : 12,
          },
        ]}
      >
        {item?.divisions?.map((division, divIndex = index) =>
          renderDivisionItem(division, divIndex, index)
        )}
      </View>
      {isEdit && index === itemIndex && (
        <>
          <Divider style={globalStyles.divider} />
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.borderRdBottom12,
              globalStyles.p16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity onPress={() => {}} activeOpacity={0.7}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {Strings.REMOVE_CFA}
              </Text>
            </TouchableOpacity>
            <View style={globalStyles.flexRowAlCenter}>
              <TouchableOpacity
                onPress={() => handleCancelPress(index)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {Strings.CANCEL}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {}} activeOpacity={0.7}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mL22,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.SAVE}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );
};
