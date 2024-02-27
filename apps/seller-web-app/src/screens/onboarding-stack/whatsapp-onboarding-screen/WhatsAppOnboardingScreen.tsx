import React from 'react';
import { OnboardingForm } from './OnboardingForm';
import { ThemeContext, Theme } from '@zonofi/shared';
import { OnboardingCorousel } from './OnboardingCorousel';
import { SuccessScreen } from '@zonofi/seller-components';

interface Props {}

type sKey = 'container' | 'left' | 'right';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
  },
  left: {
    flex: 1,
    display: 'flex',
  },
  right: {
    width: 380,
    margin: 40,
  },
});

export const WhatsAppOnboardingScreen: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [isOnboarded, setIsOnboarded] = React.useState(true);
  return (
    <>
      {isOnboarded ? (
        <SuccessScreen />
      ) : (
        <div style={styles.container}>
          <section data-name="left" style={styles.left}>
            <OnboardingCorousel />
          </section>
          <section data-name="right" style={styles.right}>
            <OnboardingForm />
          </section>
        </div>
      )}
      
    </>
  );
};
