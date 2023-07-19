import {
  Avatar,
  Button,
  DropDownOptions,
  Modal,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface CfaSelectionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const CfaSelectionModal: React.FC<CfaSelectionModalProps> = ({
  open,
  onClose,
  onSubmit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const cfaList: DropDownOptions[] = [
    {
      id: '1',
      mainText: 'Rakesh Bhandari - 3248RUE38',
      icon: (
        <Avatar
          title={'Rakesh Bhandari - 3248RUE38'}
          cfa={true}
          profileUrl={''}
          size={20}
        />
      ),
    },
  ];

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{
        backgroundColor: colors.manatee.color,
        color: theme.closeIcon,
        height: 24,
        width: 24,
        borderRadius: 24,
        alignSelf: 'center',
      }}
      customModalStyle={{
        borderRadius: 22,
        width: '30%',
      }}
      modalContent={
        <View style={{ paddingHorizontal: '10%', paddingVertical: '5%' }}>
          <View style={{ alignItems: 'center' }}>
            <Text
              style={{
                ...theme.fontConfig.bold,
                color: theme.text.primary,
                fontSize: 22,
                lineHeight: 25,
                textAlign: 'center',
              }}
            >
              CFA Selection
            </Text>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: theme.text.primary,
                fontSize: 16,
                lineHeight: 19,
                marginVertical: 10,
                textAlign: 'center',
              }}
            >
              Find and choose the CFA with whom you wish to place the returns
              order.
            </Text>
          </View>
          <View style={{ marginVertical: 20 }}>
            <SelectDropDown
              title={'CFA Selection*'}
              optionList={cfaList}
              inlineView={true}
            />
          </View>
          <Button
            variant="gradient"
            gradientColors={Object.values(theme.gradientFilter)}
            text={'Continue'}
            textStyle={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: colors.white.color,
            }}
            outerStyle={{ marginHorizontal: '10%' }}
            onPress={onSubmit}
          />
        </View>
      }
    />
  );
};

export default CfaSelectionModal;
