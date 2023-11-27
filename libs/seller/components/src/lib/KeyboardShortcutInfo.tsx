import React, { useContext, useMemo } from 'react';
import { Text, View } from 'react-native';
import { Modal, ThemeContext } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { PNGS } from './Assets';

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

  const IconMap = {
    tab: PNGS.TabKeyIcon,
    enter: PNGS.EnterKeyIcon,
    esc: PNGS.EscKeyIcon,
    up: PNGS.UpKeyIcon,
    down: PNGS.DownKeyIcon,
    del: PNGS.DeleteKeyIcon,
    alt: PNGS.AltKeyIcon,
    s: ''
  };

  const infoList = useMemo(() => {
    let sections = {};
    if (loggedInUserType === 'distributor') {
      sections = {
        Functional: [
          {
            name: 'Jump to next row',
            keyComb: 'tab',
          },
          {
            name: 'Increase Qty',
            keyComb: 'up',
          },
          {
            name: 'Add, Select, Accept',
            keyComb: 'enter',
          },
          {
            name: 'Decrease Qty',
            keyComb: 'down',
          },
          {
            name: 'Cancel/Close',
            keyComb: 'esc',
          },
          {
            name: 'Remove Items',
            keyComb: 'del',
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
          justifyContent: 'space-between',
        }}
      >
        {keysArray?.map((e) => {
          return (
            <View
              style={{
                width: '40%',
                flexDirection: 'row',
                marginBottom: 8,
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                {e.keyComb.includes('+') ? (
                  <>
                    <img
                      src={IconMap[e.keyComb.split('+')[0].trim()]}
                      style={{ height: 50, width: 'max-content' }}
                    />
                    <Text
                      style={[
                        {
                          flex: 1,
                          fontSize: 16,
                          textAlign: 'left',
                          ...theme.fontConfig.regular,
                        },
                      ]}
                    >
                      {` +  S`}
                    </Text>
                    {/* <img
                      src={IconMap[e.keyComb.split('+')[1].trim()]}
                      style={{ height: 50, width: 'max-content' }}
                    /> */}
                  </>
                ) : (
                  <img
                    src={IconMap[e.keyComb]}
                    style={{ height: 50, width: 'max-content' }}
                  />
                )}
              </View>
              <View
                style={{
                  flex: 1,
                }}
              >
                <Text
                  style={[
                    {
                      flex: 1,
                      fontSize: 16,
                      textAlign: 'left',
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
              marginBottom: 15,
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
        width: '40%',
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
