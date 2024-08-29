import React, { useContext, useMemo } from 'react';
import { Text, View } from 'react-native';
import { Modal, ThemeContext } from '@zonofi/shared';
import { COMMS_PNGS } from '@zonofi/communication-chats-stack';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

interface KeyboardShortcutInfoProps {
  showKeyboardShortcuts: boolean;
  onClickClose: () => void;
}

export const OrderEditKeyboardShortcutInfo = ({
  showKeyboardShortcuts,
  onClickClose,
}: KeyboardShortcutInfoProps) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const iconHeight = window.innerWidth < 1700 ? 35 : 45;
  const fontSize = window.innerWidth < 1700 ? 12 : 15;

  const IconMap = useMemo(() => {
    return {
      tab: COMMS_PNGS.TabKeyIcon,
      enter: COMMS_PNGS.EnterKeyIcon,
      esc: COMMS_PNGS.EscKeyIcon,
      up: COMMS_PNGS.UpKeyIcon,
      down: COMMS_PNGS.DownKeyIcon,
      del: COMMS_PNGS.DeleteKeyIcon,
      alt: COMMS_PNGS.AltKeyIcon,
      shift: COMMS_PNGS.ShiftKeyIcon,
      control: COMMS_PNGS.ControlKeyIcon,
      r: COMMS_PNGS.RKeyIcon,
      f: COMMS_PNGS.FKeyIcon,
    };
  }, []);

  const infoList = useMemo(() => {
    let sections = {};
    if (loggedInUserType !== 'distributor') {
      sections = {
        'Keyboard Shortcuts': [
          {
            name: 'Jump to next Input',
            keyComb: 'tab',
          },
          {
            name: 'Remove Items',
            keyComb: 'del',
          },
          {
            name: 'Jump to previous Input',
            keyComb: 'shift + tab',
          },
          {
            name: 'Cancel/Close',
            keyComb: 'esc',
          },
          {
            name: 'Jump to previous row',
            keyComb: 'up',
          },
          {
            name: 'Confirm',
            keyComb: 'enter',
          },
          {
            name: 'Jump to next row',
            keyComb: 'down',
          },
          {
            name: 'Remap Product',
            keyComb: 'r',
          },
          {
            name: 'Find Product',
            keyComb: 'control + f',
          },
        ],
      };
    }
    return sections;
  }, []);

  const InfoList = ({ keysArray }) => {
    return (
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          // justifyContent: 'space-between',
        }}
      >
        {keysArray?.map((e) => {
          return (
            <View
              style={{
                flexDirection: 'row',
                marginBottom: 8,
                alignItems: 'center',
                width: '50%',
              }}
            >
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  width: '50%',
                }}
              >
                {e.keyComb.includes('+') ? (
                  <>
                    <img
                      src={IconMap[e.keyComb.split('+')[0].trim()]}
                      style={{ height: iconHeight, width: 'max-content' }}
                    />
                    <Text
                      style={[
                        {
                          fontSize: 13,
                          textAlign: 'left',
                          alignItems: 'center',
                          ...theme.fontConfig.regular,
                        },
                      ]}
                    >
                      {` + `}
                    </Text>
                    <img
                      src={IconMap[e.keyComb.split('+')[1].trim()]}
                      style={{ height: iconHeight, width: 'max-content' }}
                    />
                  </>
                ) : (
                  <img
                    src={IconMap[e.keyComb]}
                    style={{ height: iconHeight, width: 'max-content' }}
                  />
                )}
              </View>
              <View
                style={{
                  width: '50%',
                }}
              >
                <Text
                  style={[
                    {
                      fontSize: fontSize,
                      textAlign: 'left',
                      marginLeft: 5,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  {e.name}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    );
  };

  const InfoSection = ({ title, keysArray }) => {
    return (
      <View
        style={{
          marginBottom: 10,
        }}
      >
        <Text
          style={[
            {
              fontSize: 20,
              textAlign: 'left',
              marginBottom: 12,
              ...theme.fontConfig.semiBold,
            },
          ]}
        >
          {title}
        </Text>
        <InfoList keysArray={keysArray} />
      </View>
    );
  };

  return (
    <Modal
      open={showKeyboardShortcuts}
      onClickClose={onClickClose}
      modalContent={
        <View>
          {Object.keys(infoList).map((e) => (
            <InfoSection title={e} keysArray={infoList[e]} />
          ))}
        </View>
      }
      customModalStyle={{
        width: '45%',
        paddingVertical: 35,
        paddingHorizontal: 40,
        borderRadius: 20,
      }}
      customModalCloseButtonStyle={{
        color: '#9295A5',
      }}
    />
  );
};
