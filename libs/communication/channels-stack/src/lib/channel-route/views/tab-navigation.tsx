import React from 'react';
import './tab-navigation.scss';
import { About } from './about/about';
import { Members } from './members/members';
import { Footer } from './footer';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { IFolderOption } from './about/components/creatable-folder-select';

export type IChannelDetails = {
  id: string;
  name: string;
  folder: IFolderOption;
  description: string;
  emojiId: string;
};
export const TabNavigation = () => {
  const {
    channelDetails,
    setChannelDetails,
    footerLabel,
    showIcon,
    handleFooterBtnClick,
    tab,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
  } = useTabNavigation();

  return (
    <>
      <div className="tab-navigation">
        <div className="tab-navigation-tabs">
          {tab === 0 ? (
            <About
              channelDetails={channelDetails}
              setChannelDetails={setChannelDetails}
            />
          ) : tab === 1 ? (
            <Members
              selectedCustomerIds={selectedCustomerIds}
              setSelectedCustomerIds={setSelectedCustomerIds}
              selectedMemberIds={selectedMemberIds}
              setSelectedMemberIds={setSelectedMemberIds}
            />
          ) : null}
        </div>
      </div>
      {(tab === 0 ||
        selectedCustomerIds.length > 0 ||
        selectedMemberIds.length > 0) && (
        <div className={`tab-navigation-footer ${tab === 0 && 'text-end'}`}>
          <Footer
            label={footerLabel}
            onClick={handleFooterBtnClick}
            showIcon={showIcon}
            showText={tab === 1}
            selectedMemberIds={selectedMemberIds}
            selectedCustomerIds={selectedCustomerIds}
          />
        </div>
      )}
    </>
  );
};
