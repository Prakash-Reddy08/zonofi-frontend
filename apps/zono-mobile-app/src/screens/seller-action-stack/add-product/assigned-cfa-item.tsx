import { getBackgroundColor } from '@zonofi/chats-common';
import {
  AnimatedTextInput,
  CFAWithMOQ,
  colors,
  globalStyles,
  InputKeyboardType,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import {
  KeyboardAvoidingView,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Checkbox } from './check-box';
import { isIos } from '@zonofi/common';
interface Props {
  id: string;
  name: string;
  moq: string;
  onDelete?: (id: string) => void;
  onUpdateMOQ: (id: string, moq: string) => void;
  onCheckboxPress?: (item: CFAWithMOQ) => void;
  totalCfaCount: number;
  isSelected?: boolean;
  isEditFlow?: boolean;
  divisionCount?: number;
  containerStyle?: StyleProp<ViewStyle>;
  index: number;
  containerLength: number;
  item: CFAWithMOQ;
  isDefault?: boolean;
}
export const AssignCfaItem: React.FC<Props> = ({
  id,
  name,
  moq,
  onDelete,
  onUpdateMOQ,
  onCheckboxPress,
  totalCfaCount,
  isSelected = false,
  isEditFlow = true,
  divisionCount = 0,
  item,
  containerStyle,
  containerLength,
  index,
  isDefault = false,
}) => {
  const [isEdit, setIsEdit] = React.useState<boolean>(false);
  const onEditPress = () => {
    setIsEdit((prev) => !prev);
  };
  const avatarBgColor = getBackgroundColor(name);
  const editFLowActions = [
    {
      icon: <SVGS.EditBlack />,
      isDisable: false,
      onPress: onEditPress,
    },
    ...(!isDefault
      ? [
          {
            icon: <SVGS.RemoveThread color={colors['lightTheme'].grey} />,
            isDisable: !!isDefault,
            onPress: () => onDelete?.(id),
          },
        ]
      : []),
  ];

  const selectActions = [
    {
      icon: (
        <Checkbox
          isSelected={isSelected}
          id={id}
          isDisable={!!isDefault}
          onPress={() => onCheckboxPress?.(item)}
        />
      ),
      isDisable: true,
      onPress: () => {},
    },
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        { backgroundColor: colors['lightTheme'].white },
        containerStyle,
      ]}
      onPress={() => onCheckboxPress?.(item)}
    >
      <View style={[globalStyles.flexRow, globalStyles.gap12]}>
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
        <View
          style={[
            globalStyles.flex1,
            globalStyles.gap6,
            !isEditFlow && [
              index + 1 !== containerLength && globalStyles.borderBWith1,
              globalStyles.pB16,
              globalStyles.pR16,
              { borderBottomColor: colors['lightTheme'].lightGreyOpacity50 },
            ],
          ]}
        >
          <View style={[globalStyles.flexRowJcSpaceBetn, globalStyles.flex1]}>
            <View style={[globalStyles.gap12]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {name}
              </Text>
              {!isEdit && isEditFlow && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >
                  {`MOQ: ${moq ? moq : '-'}`}
                </Text>
              )}
            </View>
            <Actions items={isEditFlow ? editFLowActions : selectActions} />
          </View>
          {(isEdit || isSelected) && (
            <AnimatedTextInput
              label="MOQ"
              value={moq}
              onChangeText={(text) => {
                onUpdateMOQ(id, text);
              }}
              keyboardType={InputKeyboardType.PHONE}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              checkFocus={false}
              containerStyle={[globalStyles.flex1]}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

interface ActionItem {
  icon: React.JSX.Element;
  isDisable: boolean;
  onPress: () => void;
}

interface ActionProps {
  items: ActionItem[];
}

const Actions: React.FC<ActionProps> = ({ items }) => {
  return (
    <View style={[globalStyles.flexRow, globalStyles.gap12]}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          disabled={item.isDisable}
          onPress={item.onPress}
        >
          {item.icon}
        </TouchableOpacity>
      ))}
    </View>
  );
};
