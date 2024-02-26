import React from 'react';
import { OnboardingForm } from './OnboardingForm';
import { ThemeContext, Theme } from '@zonofi/shared';

interface Props {}

type sKey = 'container' | 'left' | 'right';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
  },
  left: {
    flex: 1,
  },
  right: {
    width: 380,
    margin: 40,
  },
});

export const WhatsAppOnboardingScreen: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  return (
    <div style={styles.container}>
      <section data-name="left" style={styles.left}></section>
      <section data-name="right" style={styles.right}>
        <OnboardingForm />
      </section>
    </div>
  );
};
