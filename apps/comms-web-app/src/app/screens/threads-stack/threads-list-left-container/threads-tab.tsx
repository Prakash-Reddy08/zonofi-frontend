import React from 'react';
import { Theme, ThemeContext, colors, globalStyles } from '@zonofi/shared';
import { Avatar } from '@zonofi/comms-channels-stack';

interface IThreadsTab {
  name: string;
  tabIndex: number;
  selectedTab: number;
  onTabClickHandler: (index: number) => void;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  text: {
    ...theme.fontConfig.regular,
    fontSize: 10,
    color: theme.text.tertiary,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  textBlack: {
    ...theme.fontConfig.regular,
    fontSize: 14,
    color: colors.raisinBlack.secondary,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    width: '90%',
    ...globalStyles.flexRow,
    gap: 4,
    marginTop: 8,
    padding: 6,
    borderRadius: 4,
    cursor: 'pointer',
  },
});

export const ThreadsTab: React.FC<IThreadsTab> = ({
  name,
  tabIndex,
  selectedTab,
  onTabClickHandler,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: selectedTab === tabIndex ? '#E0F2FF' : 'transparent',
      }}
      onClick={() => onTabClickHandler(tabIndex)}
    >
      <Avatar title={name} />
      <div
        style={{ display: 'flex', ...globalStyles.flexColumn, width: '84%' }}
      >
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <div style={styles.textBlack}>{name}</div>
          <div style={styles.text}>11:36 AM</div>
        </div>

        <div style={{ ...globalStyles.flexColumn }}>
          <div style={styles.text}>
            Get up to 8% off + extra 15% off on your first order
          </div>
          <div style={{ ...styles.text, fontSize: 12 }}>
            Please feel free to let me know if you have any query
            sdl;fkajfa;ldsfja aflds;fjasfd;lajsdf; al;dfsjasdf;lasdjf;
            asfdl;jasfdl;askjdf;l la;sdfjasdf;lajksdf;
          </div>
        </div>
      </div>
    </div>
  );
};
