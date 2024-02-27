import { SHARED_SVGS, Theme, ThemeContext } from '@zonofi/shared';
import React from 'react';

interface Props {}

type sKey = 'container' | 'textBold' | 'textNormal';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  textBold: {
    ...theme.fontConfig.bold,
    fontSize: 16,
    color: '#1D1D22',
  },
  textNormal: {
    ...theme.fontConfig.regular,
    fontSize: 14,
    color: '#1D1D22',
  },
});

export const SuccessScreen: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  return (
    <div style={styles.container}>
      <img src={SHARED_SVGS.Verified} alt="success" />
      <span style={styles.textBold}>
        You’ve successfully registered your business on WhatsApp.
      </span>
      <span style={styles.textNormal}>
        Your business profile is now live and can be found by customers on
        WhatsApp.
      </span>
    </div>
  );
};
