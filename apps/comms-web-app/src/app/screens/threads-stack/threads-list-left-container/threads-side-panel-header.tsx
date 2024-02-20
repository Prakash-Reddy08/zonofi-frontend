import * as React from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  dispatch,
  getViewOpenThreadsState,
  toggleViewOpenThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Switch from 'react-js-switch';
import { Z_SVGS } from '@zonofi/seller-design-system';

export const ThreadsSidePanelHeader: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const switchState = useAppSelector(getViewOpenThreadsState);

  return (
    <div
      style={{
        ...globalStyles.pT12,
        ...globalStyles.pB12,
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.width100,
        borderColor: '#BFC0C2',
        borderStyle: 'solid',
        borderLeftWidth: 0,
        // borderTopWidth: 1,
        borderTopWidth: 0,
        borderBottomWidth: 1,
        borderRightWidth: 0,
        // borderTopLeftRadius: 4,
        // borderBottomLeftRadius: 4,
      }}
    >
      <div
        style={{
          color: 'black',
          fontSize: 14,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginLeft: 16,
        }}
      >
        {' '}
        All Threads
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          marginRight: 8,
        }}
      >
        <img src={SHARED_SVGS.CommsSearchIcon} />
        {/* <div
          style={{
            color: colors.grey.color,
            fontSize: 14,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Open
        </div>
        <div style={{ marginLeft: 0 }}>
          <Switch
            value={switchState}
            backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
            borderColor={{ off: '#BFC0C2', on: '#3498db' }}
            size={30}
            onChange={() => dispatch(toggleViewOpenThreads())}
          />
        </div> */}
      </div>
    </div>
  );
};
