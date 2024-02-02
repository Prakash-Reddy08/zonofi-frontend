import React from 'react';
import { ChannelsSidePanelSearch } from '@zonofi/comms-channels-stack';
import { Theme, ThemeContext, globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import {
  dispatch,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { updateChannelListForSearchQueryHelper } from 'libs/seller/rtk-store/src/lib/channel/helpers/use-update-channel-list-search-query';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  createButton: {
    background: '#E0F1FF',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#4481B4',
    boxShadow: '0px 3px 12px #0000001F',
    borderRadius: '74px',
    opacity: 1,
    width: 135,
    height: 36,
    ...theme.fontConfig.semiBold,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonContainer: {
    zIndex: 999,
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginRight: 16,
    marginBottom: 16,
    cursor: 'pointer',
    bottom: '10px',
    right: '10px',
  },
});

export const ThreadsListLeftContainer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);


  React.useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);


  const CreateButton = () => {
    return (
      <div onClick={(e) => {}} style={styles.createButtonContainer}>
        <Popup
          trigger={(open) => (
            <div style={styles.createButton}>
              <Icon
                type="antdesign"
                style={{ marginRight: 8 }}
                name="pluscircle"
                color="#4481B4"
                size={16}
              />
              <div>Create Thread</div>
            </div>
          )}
          position="top right"
          closeOnDocumentClick
          overlayStyle={{ boxShadow: '2px 2px 8px rgba(0, 0, 0, 0.5)' }}
          arrow={false}
        >
          {/* contain need to be added */}
        </Popup>
      </div>
    );
  };
  return (
    <div
      style={{
        ...globalStyles.posRelative,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcFlexStart,
        ...globalStyles.flex1,
        ...globalStyles.height100,
      }}
    >
      <ThreadsSidePanelHeader />
      <ChannelsSidePanelSearch />
      <ThreadsSidePanelList />
      {/* <CreateButton /> */}
    </div>
  );
};
