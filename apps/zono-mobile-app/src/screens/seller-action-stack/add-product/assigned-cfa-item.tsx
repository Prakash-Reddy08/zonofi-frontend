import { getBackgroundColor } from '@zonofi/chats-common';
import {
    AnimatedTextInput,
    colors,
    globalStyles,
    InputKeyboardType,
    SVGS,
    Text
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
interface Props {
  id: string;
  name: string;
  moq: string;
  onDelete: (id: string) => void;
  onUpdateMOQ: (id: string, moq: string) => void;
}
export const AssignCfaItem: React.FC<Props> = ({
  id,
  name,
  moq,
  onDelete,
  onUpdateMOQ,
}) => {
  const [isEdit, setIsEdit] = React.useState<boolean>(false);
  const onEditPress = () => {
    setIsEdit((prev) => !prev);
  };
  const avatarBgColor = getBackgroundColor(name);
  const actions = [
    {
      icon: <SVGS.EditBlack />,
      onPress: () => onDelete(id),
    },
    {
      icon: <SVGS.RemoveThread />,
      onPress: onEditPress,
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
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
        <View
          style={[
            globalStyles.p16,
            globalStyles.borderR45,
            {
              backgroundColor: avatarBgColor,
            },
          ]}
        >
          <SVGS.CFASLocation />
        </View>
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
          {!isEdit ? (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textPrimaryGrey,
                },
              ]}
            >
              {`MOQ: ${moq}`}
            </Text>
          ) : (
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
      <Actions items={actions} />
    </View>
  );
};

interface ActionItem {
  icon: React.JSX.Element;
  onPress: () => void;
}

interface ActionProps {
  items: ActionItem[];
}

const Actions: React.FC<ActionProps> = ({ items }) => {
  return (
    <View style={[globalStyles.flexRow, globalStyles.gap12]}>
      {items.map((item, index) => (
        <TouchableOpacity key={index} onPress={item.onPress}>
          {item.icon}
        </TouchableOpacity>
      ))}
    </View>
  );
};
