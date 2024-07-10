import { ThemeContext, SHARED_SVGS, NewSwitchTabs } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import './styles.scss';



interface tabsData {
  tabs: {
    tabName: string;
    tabIcon: any;
  }[];
  setSelectedTab: (id: number) => void;
  selectedTab: number;
}
interface ThreadHeaderProps {
  onClose?: (value: React.SetStateAction<boolean>) => void;
  goBack: () => void;
  isBackShow: boolean;
  headerText: string;
  showClose?: boolean;
  showTabs?: boolean;
  tabsData?: tabsData;
}
export const ThreadHeader: React.FC<ThreadHeaderProps> = ({
  onClose,
  goBack,
  isBackShow,
  headerText,
  showClose = true,
  showTabs = false,
  tabsData,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        {isBackShow && (
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 16, marginRight: 16, marginTop: 6 }}
            />
          </div>
        )}
        {showTabs && tabsData ? (
          <NewSwitchTabs
            tabs={tabsData?.tabs}
            selectedTab={tabsData?.selectedTab}
            setSelectedTab={tabsData?.setSelectedTab}
            tabButtonStyle={{
              minWidth: 130,
              marginRight: 15,
              minHeight: 60,
              marginTop: -10,
            }}
            tabButtonContainerStyles={{ paddingTop: 12 }}
          />
        ) : (
          <div
            style={{ marginLeft: isBackShow ? 0 : 16 }}
            className="pn-header__left__text comms-font-size-regular"
          >
            {headerText}
          </div>
        )}
      </div>
      {showClose && (
        <div className="pn-header__right">
          <div
            onClick={() => {
              onClose && onClose(false);
            }}
            style={{ cursor: 'pointer' }}
          >
            <Icon
              type={'antdesign'}
              name={'close'}
              size={24}
              style={{ marginHorizontal: 16 }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
