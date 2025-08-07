import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

export const BotLibraryDetails: React.FC<any> = ({
  dummyBotLibraryList,
  setshowPaymentBotModal,
  botLibraryModalAction,
}) => {
  return (
    <div className="bot-library-details">
      {dummyBotLibraryList?.map((each, key) => {
        return (
          <div key={key} className="bot-library-details-each">
            <div className="bot-library-details-each-top">
              <div className="bot-library-details-each-top-background">
                <img
                  src={each?.icon ? each?.icon : SHARED_SVGS?.BotLibrary}
                  alt="bot-library"
                  width={24}
                  height={24}
                />
              </div>
              {/* <img src={} /> */}
              <div
                className="bot-library-details-each-top-clone"
                onClick={() => {
                  botLibraryModalAction(each?.id, each?.header);
                }}
              >
                <img
                  src={SHARED_SVGS?.CloneWhiteIcon}
                  width={20}
                  height={20}
                  alt="cloneIcon"
                />
                <span className="bot-library-details-each-top-clone-text primary-font-regular">
                  Clone
                </span>
              </div>
            </div>
            <span className="bot-library-details-each-heading primary-font-regular">
              {each?.header}
            </span>
            <div className="bot-library-details-each-tags">
              {each?.tag.map((each) => {
                return (
                  <span className="bot-library-details-each-tags-tag primary-font-regular">
                    {each}
                  </span>
                );
              })}
            </div>

            <span className="bot-library-details-each-description primary-font-regular">
              {each?.description}
            </span>
          </div>
        );
      })}
    </div>
  );
};
