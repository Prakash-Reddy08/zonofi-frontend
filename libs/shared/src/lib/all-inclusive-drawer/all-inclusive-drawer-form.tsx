import React, { useContext } from 'react';
import { Button } from '../button/button';
import { TabBarItem, TabNavigator } from '@zonofi/commerce-design-system';
import { colors } from '../colors/colors';
import { ThemeContext } from '../contexts/ThemeContext';

interface AllInclusiveDrawerFormProps {
  btnIsLoading: boolean;
  isBtnDisabled: boolean;
  onSubmit: () => any;
  tabs: TabBarItem[];
}

export const AllInclusiveDrawerForm = ({
  btnIsLoading,
  isBtnDisabled,
  onSubmit,
  tabs,
}: AllInclusiveDrawerFormProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <TabNavigator TabList={tabs} />
      <Button
        text={btnIsLoading ? 'Please Wait...' : 'Save'}
        variant={!isBtnDisabled ? 'gradient' : 'plain'}
        plainColor={colors.chineseWhite.primary}
        gradientColors={Object.values(theme.gradientButton)}
        onPress={onSubmit}
        disabled={isBtnDisabled}
        textStyle={{
          ...theme.fontConfig.regular,
          textAlign: 'center',
          fontSize: 16,
          color: colors.white.color,
        }}
        outerStyle={{
          paddingHorizontal: 15,
          marginVertical: 10,
          paddingTop: 10,
          shadowColor: '#000000',
          shadowOffset: { height: -6, width: 0 },
          shadowOpacity: 0.1,
          shadowRadius: 20,
        }}
      />
    </div>
  );
};
