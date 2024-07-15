import React, { useContext, useMemo } from 'react';
import { Modal, ThemeContext } from '@zonofi/shared';
import { COMMS_PNGS } from '@zonofi/communication-components';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

interface KeyboardShortcutInfoProps {
  showKeyboardShortcuts: boolean;
  onClickClose: () => void;
}

export const OrderEditKeyboardShortcutInfo: React.FC<
  KeyboardShortcutInfoProps
> = ({ showKeyboardShortcuts, onClickClose }) => {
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

  const InfoList = ({ keysArray }: { keysArray: any[] }) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
        }}
      >
        {keysArray?.map((e) => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                marginBottom: 8,
                alignItems: 'center',
                width: '50%',
              }}
            >
              <div
                style={{
                  alignItems: 'center',
                  display: 'flex',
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
                    <span
                      style={{
                        fontSize: 13,
                        textAlign: 'left',
                        alignItems: 'center',
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {` + `}
                    </span>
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
              </div>
              <div
                style={{
                  width: '50%',
                }}
              >
                <span
                  style={{
                    fontSize: fontSize,
                    textAlign: 'left',
                    marginLeft: 5,
                    ...theme.fontConfig.regular,
                  }}
                >
                  {e.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const InfoSection = ({
    title,
    keysArray,
  }: {
    title: string;
    keysArray: any[];
  }) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 20,
            textAlign: 'left',
            marginBottom: 12,
            ...theme.fontConfig.semiBold,
          }}
        >
          {title}
        </span>
        <InfoList keysArray={keysArray} />
      </div>
    );
  };

  return (
    <Modal
      open={showKeyboardShortcuts}
      onClickClose={onClickClose}
      modalContent={
        <div>
          {Object.keys(infoList).map((e) => (
            <InfoSection title={e} keysArray={infoList[e]} />
          ))}
        </div>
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
