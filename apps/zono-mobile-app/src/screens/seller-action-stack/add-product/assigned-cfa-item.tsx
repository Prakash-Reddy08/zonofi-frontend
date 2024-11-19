import { getBackgroundColor } from '@zonofi/chats-common';
import {
  AnimatedTextInput,
  colors,
  globalStyles,
  InputKeyboardType,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import { padStart } from 'lodash';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Checkbox } from './check-box';
interface Props {
  id: string;
  name: string;
  moq: string;
  onDelete?: (id: string) => void;
  onUpdateMOQ: (id: string, moq: string) => void;
  onCheckboxPress?: (id: string) => void;
  totalCount: number;
  isSelected?: boolean;
  isEditFlow?: boolean;
  divisionCount?: number;
}
export const AssignCfaItem: React.FC<Props> = ({
  id,
  name,
  moq,
  onDelete,
  onUpdateMOQ,
  onCheckboxPress,
  totalCount,
  isSelected = false,
  isEditFlow = true,
  divisionCount = 0,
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
    ...(totalCount > 1
      ? [
          {
            icon: <SVGS.RemoveThread color={colors['lightTheme'].grey} />,
            isDisable: totalCount <= 1,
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
          onPress={() => onCheckboxPress?.(id)}
        />
      ),
      isDisable: true,
      onPress: () => {},
    },
  ];
  return (
    <View
      style={[
        globalStyles.borderRd12,
        globalStyles.p16,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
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
        <View style={[globalStyles.flex1, globalStyles.gap6]}>
          <View style={[globalStyles.flexRowJcSpaceBetn, globalStyles.flex1]}>
            <View style={[globalStyles.gap12]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {name}
              </Text>
              {!isEdit && isEditFlow && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {`MOQ: ${moq ? moq : '-'}`}
                </Text>
              )}
              {!isEditFlow && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {`${padStart(divisionCount?.toString(), 2, '0')}`}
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
              keyboardType={InputKeyboardType.NUMBER}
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
    </View>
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
