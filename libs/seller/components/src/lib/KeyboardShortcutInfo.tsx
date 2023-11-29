import React, { useContext, useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Modal, ThemeContext } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { PNGS, SVGS } from './Assets';

interface KeyboardShortcutInfoProps {
  showKeyboardShortcuts: boolean;
  onClickClose: () => void;
}

export const KeyboardShortcutInfo = ({
  showKeyboardShortcuts,
  onClickClose,
}: KeyboardShortcutInfoProps) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const iconHeight = window.innerWidth < 1700 ? 35 : 45;
  const fontSize = window.innerWidth < 1700 ? 12 : 15;

  const IconMap = useMemo(() => {
    return {
      tab: PNGS.TabKeyIcon,
      enter: PNGS.EnterKeyIcon,
      esc: PNGS.EscKeyIcon,
      up: PNGS.UpKeyIcon,
      down: PNGS.DownKeyIcon,
      del: PNGS.DeleteKeyIcon,
      alt: PNGS.AltKeyIcon,
      shift: SVGS.ShiftKeyIcon,
      s: SVGS.SKeyIcon,
    };
  }, []);

  const infoList = useMemo(() => {
    let sections = {};
    if (loggedInUserType === 'distributor') {
      sections = {
        Global: [
          {
            name: 'Home',
            keyComb: 'alt + h',
          },
          {
            name: 'Products',
            keyComb: 'alt + p',
          },
          {
            name: 'Schemes',
            keyComb: 'alt + c',
          },
          {
            name: 'Orders',
            keyComb: 'alt + o',
          },
          {
            name: 'Returns',
            keyComb: 'alt + r',
          },
          {
            name: 'Invoices',
            keyComb: 'alt + i',
          },
          {
            name: 'Ledger',
            keyComb: 'alt + l',
          },
        ],
        Functional: [
          {
            name: 'Jump to next row',
            keyComb: 'tab',
          },
          {
            name: 'Add, Select, Accept',
            keyComb: 'enter',
          },
          {
            name: 'Jump to previous row',
            keyComb: 'shift + tab',
          },
          {
            name: 'Cancel/Close',
            keyComb: 'esc',
          },
          {
            name: 'Increase Qty',
            keyComb: 'up',
          },
          {
            name: 'Remove Items',
            keyComb: 'del',
          },
          {
            name: 'Decrease Qty',
            keyComb: 'down',
          },
        ],
        Other: [
          {
            name: 'Activate Search',
            keyComb: 'alt + s',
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

                    {IconMap[e.keyComb.split('+')[1].trim()] ? (
                      <>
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
                        {` +   ${e.keyComb.split('+')[1].trim().toUpperCase()}`}
                      </Text>
                    )}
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
