import React from 'react';
import {
  Dimensions,
  ImageBackground,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ChatPNGS, ChatSVGS } from '../assets';
import { chatStyles } from '../styles';
import { chatHeaderStyles } from './chat-header.styles';
import { ChatHeaderProps } from './chat-header-common';
import { theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onGoBack,
  channelName,
  channelDesc,
}) => {
  // console.warn(BlurryBackground);
  const ACTUAL_WIDTH = Dimensions.get('screen').width;
  return (
    <ImageBackground source={ChatPNGS.BlurryBackground} resizeMode="stretch">
      <StatusBar translucent backgroundColor={'transparent'} />
      <View
        style={[
          chatStyles.flexRowAlCenterJcSpaceBetn,
          chatHeaderStyles.container,
        ]}
      >
        <View
          style={[chatStyles.flexRowAlCenter, chatHeaderStyles.leftSection]}
        >
          <TouchableOpacity onPress={onGoBack}>
            <ChatSVGS.BackIcon />
          </TouchableOpacity>
          <View>
            <Text
              style={[
                chatStyles.fontSemiBold20,
                { color: theme.text.primary, maxWidth: ACTUAL_WIDTH * 0.5 },
              ]}
            >
              {titleTruncate(startCase(camelCase(channelName)), 30)}
            </Text>
            <Text
              style={[
                chatStyles.fontRegular12,
                { color: theme.text.secondary },
              ]}
            >
              {channelDesc}
            </Text>
          </View>
        </View>
        {/* right section */}
        {/* <View 
        //  style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}
        >
          {showEditIcon && (
            <TouchableOpacity onPress={() => onEditClick && onEditClick?.()}>
              <Icon
                name="pencil"
                type="octicon"
                size={22}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showCheckIcon && (
            <TouchableOpacity
              onPress={() => onCheckIconClick && onCheckIconClick?.()}
            >
              <Icon
                name="check"
                type="feather"
                size={26}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showInfoIcon && (
            <TouchableOpacity
              onPress={() => {
                onClikInfoIcon();
              }}
            >
              <SVGS.InfoIcon />
            </TouchableOpacity>
          )}
          {onWhatsAppClick && (
            <TouchableOpacity onPress={() => onWhatsAppClick?.()}>
              <SVGS.WhatsAppIcon />
            </TouchableOpacity>
          )}
          {showAddIcon && (
            <TouchableOpacity
              onPress={() => onAddIconClick && onAddIconClick?.()}
            >
              <SVGS.PlusIconBlack />
            </TouchableOpacity>
          )}
          {showSearch && (
            <TouchableOpacity
              onPress={() => onSearchClick && onSearchClick?.()}
            >
              <SVGS.SearchIconBold />
            </TouchableOpacity>
          )}
          {showCalender && (
            <TouchableOpacity
              onPress={() => onCalendarClick && onCalendarClick?.()}
            >
              <Icon
                name="calendar"
                type="antdesign"
                size={25}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showFilter && (
            <TouchableOpacity
              onPress={() => onFilterClick && onFilterClick?.()}
            >
              <SVGS.FilterIconBold />
            </TouchableOpacity>
          )}
          {showReorder && (
            <TouchableOpacity
              onPress={() => onReorderClick && onReorderClick?.()}
            >
              <SVGS.Reorder />
            </TouchableOpacity>
          )}
          {showMenuOptions && (
            <TouchableOpacity
              onPress={() => onMenuOptionClick && onMenuOptionClick?.()}
            >
              <SVGS.MenuList />
            </TouchableOpacity>
          )}
          {onCartClick && (
            <CartCountButton onCartPress={() => onCartClick?.()} />
          )}
          {onDownloadClick && (
            <TouchableOpacity onPress={onDownloadClick}>
              <Icon
                name="download"
                type="feather"
                size={28}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {onNavigateToFeeds && (
            <NofiticationBell
              onPress={() => onNavigateToFeeds?.()}
              selectedPrincipalAccount={selectedPrincipalAccount}
            />
          )}
        </View> */}
      </View>
    </ImageBackground>
  );
};
