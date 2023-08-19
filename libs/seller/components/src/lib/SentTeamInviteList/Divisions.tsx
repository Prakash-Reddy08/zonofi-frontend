import React, { useContext, useState } from 'react';
import { TeamMember, UserType } from '@zonofi/seller-rtk-store';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import {
  ThemeContext,
  imageTitle,
  Button,
  fontConfig,
  colors,
} from '@zonofi/shared';
import { getTag } from './TeamInviteList';

interface DivisionsProps {
  divisions: any[];
}

export const Divisions: React.FC<DivisionsProps> = ({ divisions }) => {
  const [isEdit, setIsEdit] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const saveChanges = () => {};

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        <Text
          style={{
            fontSize: 16,
            marginTop: 12,
            marginBottom: 3,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Divisions
        </Text>
        <View
          style={{
            flexDirection: 'row',
            height: 'auto',
            flexWrap: 'wrap',
            width: 'auto',
            maxWidth: '100%',
          }}
        >
          {divisions.map((item) => getTag(item.name, 12, theme?.enableEdit))}
        </View>
      </View>
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={isEdit ? 'Save Changes' : 'Assign Divisions'}
          onPress={() => {
            !isEdit ? setIsEdit(true) : saveChanges();
          }}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '83.5%',
    width: '100%',
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  textInputStyle: {
    fontSize: 16,
  },
  flexRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  button: { height: 56, width: '100%' },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});
