import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, ThemeContext, colors } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export const OnboardingError: React.FC<{
  message: string;
}> = ({ message }) => {
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.root}>
      <Text style={[styles?.errorMsg, { ...theme.fontConfig.regular }]}>
        {message}
      </Text>
      <Button
        text="Go to Login"
        variant="gradient"
        onPress={() => navigate('/login')}
        gradientColors={Object.values(theme.gradientButton)}
        outerStyle={styles.buttonOuter}
        textStyle={[
          styles.buttonText,
          {
            ...theme.fontConfig.bold,
            color: colors.white.color,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    minWidth: 450,
    minHeight: 450,
    borderRadius: 10,
    paddingHorizontal: 30,
    paddingVertical: 20,
    textAlign: 'center',
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  errorMsg: {
    color: colors.persianRed.color,
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  buttonOuter: {
    marginBottom: 10,
  },
});
