import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import {
  getCurrentChannel,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import {
  InviteUserType,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Text } from '../../common';

interface ChatActionMenuProps {
  inputDisabled?: boolean;
  onHandleShowAction: (isShow: boolean) => void;
}

interface ChatActionOptions {
  title: string;
  icon: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
}

export const ChatActionsMenu: React.FC<ChatActionMenuProps> = ({
  inputDisabled = false,
  onHandleShowAction,
}) => {
  const loggedInUser = useGetLoggedInUserType();

  const currentChannel = useAppSelector(getCurrentChannel);
  const navigation = useNavigation();
  const { type } = currentChannel || {};
  const isChannel = !type?.includes('TH');
  const onUploadInvoicePress = () => {
    onHandleShowAction(false);
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
      params: {
        customerId: currentChannel?.customerId,
      },
    });
  };
  const CHAT_ACTION_BUTTONS: Record<string, ChatActionOptions> = {
    // image: {
    //   title: 'Photos',
    //   icon: 'GalleryBlue',
    //   onPress: () => {},
    //   color: colors['lightTheme'].aquaMist,
    // },
    // camera: {
    //   title: 'Camera',
    //   icon: 'CamerIphone',
    //   onPress: () => {},
    //   color: colors['lightTheme'].cloudedPearl,
    // },
    // file: {
    //   title: 'Files',
    //   icon: 'FileBlue',
    //   onPress: () => {},
    //   color: colors['lightTheme'].cerulean,
    // },
    // order: {
    //   title: 'Create Order',
    //   icon: 'PlusGreen',
    //   onPress: () => {},
    //   color: colors['lightTheme'].green10,
    // },
    createInvoice: {
      title: 'Upload Invoice',
      icon: 'Upload',
      onPress: onUploadInvoicePress,
      color: colors['lightTheme'].sereneBlue,
    },
    // price: {
    //   title: 'Send Prices',
    //   icon: 'Prices',
    //   onPress: () => {
    //     onHandleShowAction(false);
    //     //@ts-ignore
    //     navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
    //       screen: ZONOAPPROUTES.LIST_SCREEN,
    //       params: {
    //         screenName: ZONOAPPROUTES.CONVERSATION_SCREEN,
    //         type: Strings.PRICE,
    //         isHideAddToCartOrOrder: true,
    //       },
    //     });
    //   },
    //   color: '#EAEAFF',
    // },
    // scheme: {
    //   title: 'Send Schemes',
    //   icon: 'Scheme',
    //   onPress: () => {},
    //   color: '#E8D8FF',
    //   disabled: true,
    // },
    // invoice: {
    //   title: 'Send Invoices',
    //   icon: 'InvoiceOption',
    //   onPress: () => {
    //     onHandleShowAction(false);
    //     //@ts-ignore
    //     navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
    //       screen: ZONOAPPROUTES.LIST_SCREEN,
    //       params: {
    //         screenName: ZONOAPPROUTES.CONVERSATION_SCREEN,
    //         type: Strings.INVOICE,
    //       },
    //     });
    //   },
    //   color: '#FFE2F1',
    // },
    // template: {
    //   title: 'Send Template',
    //   icon: 'Template',
    //   onPress: () => {},
    //   color: colors['lightTheme'].gainsboro,
    // },
    // ledger: {
    //   title: 'Send Ledger',
    //   icon: 'Ledger',
    //   onPress: () => {},
    //   color: '#FFE5DE',
    // },
    paymentRequest: {
      title: 'Send Payment Request',
      icon: 'Payment',
      onPress: () => {
        onHandleShowAction(false);
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN,
        });
      },
      color: '#FFF8C6',
    },
    // uploadInvoice: {
    //   title: 'Upload Invoice',
    //   icon: 'UploadArrow',
    //   onPress: () => {},
    //   color: colors['lightTheme'].gainsboro,
    // },
  };

  const MEDIA_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) => ['image', 'camera', 'file'].includes(k))
    .map(([, v]) => v);

  const OTHER_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) => !['image', 'camera', 'file', 'media'].includes(k))
    .map(([, v]) => v);

  let chatActions: ChatActionOptions[] = [];
  if (inputDisabled) {
    chatActions = [CHAT_ACTION_BUTTONS['template']];
  } else if (loggedInUser === InviteUserType.DISTRIBUTOR) {
    chatActions = MEDIA_ACTIONS;
  } else if (isChannel) {
    const reqActions = Object.entries(CHAT_ACTION_BUTTONS)
      .filter(([k]) => ['price', 'scheme', 'template'].includes(k))
      .map(([, v]) => v);
    chatActions = [...MEDIA_ACTIONS, ...reqActions];
  } else {
    chatActions = [...MEDIA_ACTIONS, ...OTHER_ACTIONS];
  }

  const sendActions = chatActions
    .filter(({ title }) => title.includes('Send'))
    .map((x) => ({ ...x, title: x.title.slice(5) }));
  const otherActions = chatActions.filter(
    ({ title }) => !title.includes('Send')
  );

  return (
    <View style={[styles.container, globalStyles.flexRow]}>
      <View style={styles.optionContainer}>
        {otherActions.map((item) => (
          <OptionButton {...item} />
        ))}
      </View>
      {/* <Text
        style={[
          globalStyles.pH24,
          globalStyles.ttHovesDemiBold12,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        SEND
      </Text> */}
      <View style={styles.optionContainer}>
        {sendActions.map((item) => (
          <OptionButton {...item} />
        ))}
      </View>
    </View>
  );
};

interface OptionButtonProps {
  icon: string;
  title: string;
  onPress: () => void;
  color: string;
}

const OptionButton: React.FC<OptionButtonProps> = ({
  icon,
  title,
  onPress,
  color,
}) => {
  const Icon = SVGS[icon];

  return (
    <View style={[globalStyles.flexColumnAlCenter, { width: 75 }]}>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.optionButton, { backgroundColor: color }]}
      >
        <Icon
          color={colors['lightTheme'].disabledGrey}
          height={25}
          width={25}
        />
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          styles.buttonText,
          {
            color: colors['lightTheme'].textPrimary,
            textAlign: 'center',
          },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    padding: 16,
  },
  optionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  buttonText: {
    paddingVertical: 8,
  },
});
