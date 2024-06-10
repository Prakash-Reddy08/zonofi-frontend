import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  CustomSvg,
  Environment,
  HoverablePopUp,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-easy-icon';
import { getConfigValue } from '@zonofi/common';

interface Props {
  showBorder?: boolean;
}

export const HelpMenu: React.FC<Props> = ({ showBorder = false }) => {
  const { theme } = useContext(ThemeContext);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
  };

  const renderCopy = (text) => (
    <TouchableOpacity
      onPress={() => handleCopy(text)}
      style={{ height: 20, width: 20, marginLeft: 5, marginTop: 5 }}
    >
      <Image source={{ uri: Z_SVGS.Copy, width: 13, height: 16 }} />
    </TouchableOpacity>
  );

  return (
    <HoverablePopUp
      icon={(highlight) => (
        <View
          style={[
            showBorder && styles.icon,
            {
              backgroundColor: highlight
                ? theme.filterButton.selected.backgroundColor
                : theme.primary,
              borderColor: highlight
                ? theme.filterButton.selected.borderColor
                : theme.horizontalLine.primary,
              borderRadius: 8,
              padding: 8,
            },
          ]}
        >
          <CustomSvg
            svg={Z_SVGS.Help}
            height={24}
            width={24}
            colors={{ fill: highlight ? theme.secondary : '#808285' }}
          />
        </View>
      )}
      maxWidth={100}
      onClickContent={
        <View style={styles.container}>
          <Text
            style={{
              color: theme.text.primary,
              fontSize: 16,
              ...theme.fontConfig.semiBold,
            }}
          >
            Contact us:
          </Text>
          <View
            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 14,
                ...theme.fontConfig.regular,
                marginRight: 4,
              }}
            >
              Email:
            </Text>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginRight: 4,
              }}
            >
              {isPharmConnect
                ? Strings.PHARMCONNECT_EMAIL
                : Strings.ZONO_DIGITAL_EMAIL}
            </Text>
            {renderCopy(
              isPharmConnect ? Strings.PCONNECT_URL : Strings.ZONO_DIGITAL_EMAIL
            )}
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginRight: 4,
              }}
            >
              Phone:
            </Text>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 14,

                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {isPharmConnect
                ? Strings.PHARMCONNECT_CONTACT
                : Strings.ZONO_DIGITAL_CONTACT}
            </Text>
            {renderCopy(
              isPharmConnect
                ? Strings.PHARMCONNECT_CONTACT
                : Strings.ZONO_DIGITAL_CONTACT
            )}
          </View>
          {isPharmConnect && (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={{
                  color: theme.text.primary,
                  fontSize: 14,
                  ...theme.fontConfig.regular,
                  marginRight: 4,
                }}
              >
                FAQ:
              </Text>
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL('https://pharmconnecttes.freshdesk.com')
                }
                style={{ flexDirection: 'row', alignItems: 'center' }}
              >
                <Text
                  style={{
                    color: theme.table.underline,
                    fontSize: 14,
                    textDecorationLine: 'underline',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    textDecorationColor: theme.table.underline,
                    marginRight: 4,
                  }}
                >
                  pharmconnecttes.freshdesk.com
                </Text>
                <Icon
                  name="external-link"
                  type="font-awesome"
                  color={
                    theme.enableEdit ? theme.text.primary : theme.secondary
                  }
                  size={16}
                  style={{ marginTop: 6 }}
                />
              </TouchableOpacity>
              {/* {renderCopy('pharmconnecttes.freshdesk.com')} */}
            </View>
          )}
        </View>
      }
      onHoverContent={
        <View
          style={{
            paddingHorizontal: 8,
            paddingVertical: 2,
          }}
        >
          <Text
            style={[
              theme.fontConfig.regular,
              { color: theme.text.primary, fontSize: 14 },
            ]}
          >
            Help
          </Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    cursor: 'pointer',
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
