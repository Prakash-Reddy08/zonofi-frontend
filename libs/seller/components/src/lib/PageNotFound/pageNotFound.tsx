import { Strings, ThemeContext, colors, fontConfig } from '@zonofi/shared';
import { useContext } from 'react';
import { PNGS } from '../Assets';

export const PageNotFound = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={styles.outerContainer}>
      <img src={PNGS.PageNotFound} alt="Page Not Found" style={styles.image} />

      <div
        style={{
          color: '#e85a49',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 24,
          marginTop: -20,
        }}
      >
        {Strings.PAGE_NOT_FOUND}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  outerContainer: {
    margin: 10,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white.color,
    borderRadius: 8,
    flex: 1,
  },

  image: {
    height: 350,
    width: 300,
    objectFit: 'contain',
  },
};
