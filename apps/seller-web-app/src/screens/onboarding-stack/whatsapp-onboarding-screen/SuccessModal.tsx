import { Z_SVGS } from '@zonofi/seller-design-system';
import { Theme, ThemeContext, colors } from '@zonofi/shared';
import React from 'react';

interface Props {
  onPress: () => void;
  link?: string;
}

type sKey =
  | 'container'
  | 'boldText'
  | 'normalText'
  | 'button'
  | 'buttonText'
  | 'image';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  boldText: {
    ...theme.fontConfig.bold,
    fontSize: 16,
    color: '#1D1D22',
  },
  normalText: {
    ...theme.fontConfig.regular,
    fontSize: 14,
    color: '#1D1D22',
  },
  button: {
    paddingInline: 20,
    paddingBlock: 16,
    marginTop: 40,
    width: '80%',
    border: 'transparent',
    borderRadius: 8,
    cursor: 'pointer',
    backgroundImage: `linear-gradient(165deg, ${Object.values(
      theme.gradientButton
    ).join(',')}`,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: theme.fontConfig.regular.fontFamily,
  },
  image: {
    marginBottom: 16,
    width: 100,
    height: 100,
  },
});

export const OnboardingSuccessModalCotent: React.FC<Props> = ({ onPress }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);

  return (
    <div style={styles.container}>
      <img src={Z_SVGS.SuccessTick} style={styles.image} />
      <span style={styles.boldText}>
        You’ve successfully registered your business on WhatsApp.
      </span>
      <span style={styles.normalText}>
        Your business profile is now live and can be found by customers on
        WhatsApp.
      </span>
      <span style={styles.normalText}>
        Share this link to your customers to start receiving orders
      </span>
      <button onClick={onPress} style={styles.button}>
        <span style={styles.buttonText}>Done</span>
      </button>
    </div>
  );
};
