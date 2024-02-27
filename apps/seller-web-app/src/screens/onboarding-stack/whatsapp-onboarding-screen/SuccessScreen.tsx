import {
  ListingPageBaseLayout,
  SHARED_SVGS,
  Theme,
  ThemeContext,
} from '@zonofi/shared';
import React from 'react';

interface Props {}

type sKey = 'container' | 'textBold' | 'textNormal';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  textBold: {
    ...theme.fontConfig.bold,
    fontSize: 18,
    color: '#1D1D22',
  },
  textNormal: {
    ...theme.fontConfig.regular,
    fontSize: 16,
    color: '#1D1D22',
  },
});

export const SuccessScreen: React.FC<Props> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div style={styles.container}>
        <img
          src={SHARED_SVGS.Verified}
          alt="success"
          height={100}
          width={1500}
          style={{ marginBottom: 40 }}
        />
        <span style={styles.textBold}>
          You’ve successfully registered your business on WhatsApp.
        </span>
        <span style={styles.textNormal}>
          Your business profile is now live and can be found by customers on
          WhatsApp.
        </span>
      </div>
    </ListingPageBaseLayout>
  );
};
