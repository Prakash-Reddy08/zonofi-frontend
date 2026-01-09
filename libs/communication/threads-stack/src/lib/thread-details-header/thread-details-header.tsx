import {
  ThemeContext,
  SHARED_SVGS,
  NewSwitchTabs,
  Tooltip,
  CustomSvg,
} from '@zonofi/shared';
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
              style={{ marginLeft: 6, marginRight: 10, marginTop: 6 }}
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
              height: 60,
            }}
          />
        ) : (
          <div
            style={{ marginLeft: isBackShow ? 0 : 16 }}
            className="pn-header__left__text comms-font-size-medium"
          >
            {headerText}
          </div>
        )}
      </div>
      {showClose && (
        <div className="pn-header__right">
          <Tooltip title="Close" arrow>
            <div
              onClick={() => {
                onClose && onClose(false);
              }}
              className="closeIcon"
              style={{ cursor: 'pointer' }}
            >
              <Icon
                type={'antdesign'}
                name={'close'}
                size={24}
                // style={{ marginHorizontal: 16 }}
              />
              {/* <CustomSvg
                svg={SHARED_SVGS.CloseIconNewComp}
                colors={{
                  fill: '#454545',
                }}
                width={22}
                height={22} /> */}
            </div>
          </Tooltip>
        </div>
      )}
    </div>
  );
};
