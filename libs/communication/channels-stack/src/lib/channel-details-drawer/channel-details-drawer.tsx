import { Drawer } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import ChannelNameAndDetails from '../channel-name-and-details/channel-name-and-details';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function ChannelDetailsDrawer(props: IChannelDetailDrawerProps) {
  const { theme } = React.useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = React.useState('about');
  const channelDetailsDrawerLeftHeader = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',

            ...theme.fontConfig.bold,
            fontSize: 16,
          }}
        >
          {' '}
          Skin Care{' '}
        </div>{' '}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: '#808285',
          }}
        >
          {' '}
          Updates / Divisions
        </div>{' '}
      </div>
    );
  };

  const channelDetailsDrawerLeftBody = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',

          width: '100%',
          marginTop: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            ...theme.fontConfig.semiBold,

            fontSize: 14,
            color: selectedTab === 'about' ? 'black' : '#808285',
            backgroundColor:
              selectedTab === 'about' ? '#E0F2FF' : 'transparent',
            padding: 12,
            width: '85%',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          {' '}
          About{' '}
        </div>{' '}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: selectedTab === 'members' ? 'black' : '#808285',
            backgroundColor:
              selectedTab === 'members' ? '#E0F2FF' : 'transparent',
            padding: 12,
            width: '85%',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          {' '}
          Members
        </div>{' '}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: '85%',
            height: '100%',
            cursor: 'pointer',
          }}
        >
          <hr
            style={{
              marginTop: 16,
              color: '#DFE0E021',
              marginLeft: 0,
              marginRight: 0,
              width: '100%',
            }}
          ></hr>
        </div>
      </div>
    );
  };

  const deleteChannelButton = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%',
          marginTop: 16,
          paddingLeft: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            fontSize: 14,
            color: '#808285',
            ...theme.fontConfig.semiBold,
          }}
        >
          {' '}
          Delete Channel
        </div>{' '}
      </div>
    );
  };

  return (
    <Drawer anchor={'right'} open={false} onClose={() => props.onClose()}>
      <div
        style={{
          width: '100vw',
          height: '100vh',
          background: 'transparent',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <div
          style={{
            background: '#DFE0E021',
            flex: 0.33,
            alignItems: 'flex-start',
            justifyContent: 'end',
            width: '100%',
            height: '100%',
            flexDirection: 'row',
            display: 'flex',
            paddingTop: 42,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '50%',
              //   background: 'red',
            }}
          >
            {channelDetailsDrawerLeftHeader()}
            {channelDetailsDrawerLeftBody()}
            {deleteChannelButton()}
          </div>
        </div>
        <div style={{ background: '#FFFFFF', flex: 0.67 }}>
          <ChannelNameAndDetails />
        </div>
      </div>
    </Drawer>
  );
}
