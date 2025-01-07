import * as React from 'react';
import './styles.css';
import {
  dispatch,
  getIsUnreadSwitchEnabled,
  getUnreadMesssageCount,
  resetUpdateChannelListForUnread,
  updateChannelListForUnread,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SwitchTabs } from '@zonofi/seller-design-system';

interface IChannelsSidePanelSwitchProps {
  test?: any;
}

export const ChannelsSidePanelSwitch: React.FunctionComponent<
  IChannelsSidePanelSwitchProps
> = (props) => {
  const tabs = ['All', 'Unread'];
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const [selectedTab, setSelectedTab] = React.useState(
    isUnreadSwitchEnabled ? 1 : 0
  );
  React.useEffect(() => {}, [selectedTab]);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '8px',
        marginTop: '9px',
        paddingLeft: '16px',
      }}
    >
      <SwitchTabs
        tabs={tabs}
        selectedTab={selectedTab}
        setSelectedTab={(id) => {
          setSelectedTab(id);
          if (id === 1) {
            dispatch(
              updateChannelListForUnread({
                switchValue: true,
                unReadMessagesCount,
              })
            );
          } else {
            dispatch(resetUpdateChannelListForUnread());
          }
        }}
        dropDownTabs={[]}
        tabStyles={{
          borderTopLeftRadius: 50,
          borderBottomLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomRightRadius: 50,
          marginLeft: 0,
          minWidth: '34px',
          padding: '4px',
          height: '28px',
        }}
      />
    </div>
  );
};
