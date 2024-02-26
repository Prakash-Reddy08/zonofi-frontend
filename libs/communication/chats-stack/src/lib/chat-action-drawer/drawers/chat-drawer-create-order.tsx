import React, { useState } from 'react';
import { Drawer, Tab, Tabs } from '@mui/material';
import {
  Button,
  ChatActionNoteOption,
  LoadingSpinner,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Avatar } from '../../avatar';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import './chat-drawer.scss';
import { Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateOrderProps<T> {
  isOpen: boolean;
  onCloseDrawer: () => void;
}

export const ChatDrawerForCreateOrder = <T,>({
  isOpen,
  onCloseDrawer,
}: ChatDrawerForCreateOrderProps<T>) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [currentTab, setCurrentTab] = useState<TabType>('UploadFile');

  const onCloseActionDrawer = () => {
    onCloseDrawer();
  };

  const renderTabs = () => {
    return (
      <Tabs
        value={currentTab}
        onChange={(e, newVal: TabType) => {
          setCurrentTab(newVal);
        }}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around',
        }}
      >
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'UploadFile'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
              }}
            >
              Upload File
            </span>
          }
        />
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'InputText' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'InputText'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'InputText' ? '#808285' : '#285376',
              }}
            >
              Input Text
            </span>
          }
        />
      </Tabs>
    );
  };

  const renderUploadButton = () => {
    return (
      <div
        style={{
          ...{
            width: '80%',
            border: '2px dashed #D5DBE8',
            borderRadius: 4,
            padding: '5%',
            textAlign: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            marginTop: 12,
            minHeight: 144,
          },
          ...{ backgroundColor: theme.dropDown.primary },
        }}
        onClick={() => {}}
      >
        <Icon
          type="feather"
          name="upload"
          color={theme.text.primary}
          size={24}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1%',
          }}
        />
        <Text
          style={[
            { color: theme.text.primary },
            {
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          Upload Order File
        </Text>
        <Text
          style={[
            { color: '#9295A5' },
            {
              fontFamily: theme.fontConfig.italic.fontFamily,
            },
          ]}
        >
          {Strings.UPLOAD_ORDER_FILE_TYPES}
        </Text>
      </div>
    );
  };

  const renderCreateOrderButton = () => {
    return (
      <Button
        variant={'plain'}
        text={'Create Order'}
        onPress={() => {}}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={'rgb(68, 129, 180)'}
        outerStyle={{ width: '90%', marginTop: 32 }}
        style={{
          marginBottom: 10,
          minHeight: 42,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          borderRadius: 4,
          width: '100%',
        }}
        textStyle={[
          theme.fontConfig.bold,
          {
            alignSelf: 'center',
            color: true ? colors.white.color : theme.disabledButton.text,
          },
        ]}
      />
    );
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div className="header">
        <div className="title">
          <span className="sub-heading" style={theme.fontConfig.light}>
            Create Order for
          </span>
          <span
            className="heading"
            style={{ ...theme.fontConfig.bold, marginLeft: -8 }}
          >
            <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <img
          src={SHARED_SVGS.HoverActive}
          onClick={() => onCloseActionDrawer()}
          style={{ cursor: 'pointer' }}
          alt=""
        />
      </div>
      <div className="divider" />
      <div
        className="contents"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {renderTabs()}
        {renderUploadButton()}
        {renderCreateOrderButton()}
      </div>
    </Drawer>
  );
};
