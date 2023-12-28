import * as React from 'react';
import {
  ChannelsSidePanelHeader,
  ChannelsSidePanelList,
  ChannelsSidePanelSearch,
  CreateChannelModal,
} from '@zonofi/comms-channels-stack';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

export interface IChannelsListLeftContainerProps {
  test?: null;
  addChannelMembersModalOpen: () => void;
}

export const ChannelsListLeftContainer = (
  props: IChannelsListLeftContainerProps
) => {
  const { theme } = React.useContext(ThemeContext);
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
  const CreateButton = () => {
    const buttonProperties = {
      background: '#E0F1FF',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: '#4481B4',
      // border: '1px solid ##4481B4',
      boxShadow: '0px 3px 12px #0000001F',
      borderRadius: '74px',
      opacity: 1,
      width: 97,
      height: 36,
      ...theme.fontConfig.semiBold,
      fontSize: 14,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };
    return (
      <div
        onClick={() => setCreateModalOpen(true)}
        style={{
          zIndex: 999,
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          flexDirection: 'row',
          width: '100%',
          marginRight: 16,
          marginBottom: 16,
          cursor: 'pointer',
        }}
      >
        <div style={buttonProperties}>
          <Icon
            type="antdesign"
            style={{ marginRight: 8 }}
            name="pluscircle"
            color="#4481B4"
            size={16}
          />{' '}
          <div>Create</div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcFlexStart,
        ...globalStyles.flex1,
        ...globalStyles.height100,
      }}
    >
      <ChannelsSidePanelHeader />
      <ChannelsSidePanelSearch />
      <ChannelsSidePanelList />
      <CreateButton />
      <CreateChannelModal
        createModalOpen={createModalOpen}
        setCreateModalOpen={setCreateModalOpen}
        addChannelMembersModalOpen={props.addChannelMembersModalOpen}
      />
    </div>
  );
};
