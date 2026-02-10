import React from 'react';
import { ChatPreview } from '../chat-preview/chat-preview';
import { KnowledgeInfoCarousel } from './knowledge-info-carousel';
import {
  AllInclusiveTable,
  ConditionalWrapper,
  SHARED_SVGS,
} from '@zonofi/shared';
import { AddContentDrawer } from '../add-content-drawer';
import { Spinner } from './loading-spinner';
import { useKnowledge } from './useKnowledge';

export interface KnowledgeProps {
  isOpenDrawer: boolean;
  setIsOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Knowledge: React.FC<KnowledgeProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
}) => {
  const {
    showSuccessTooltip,
    setShowSuccessTooltip,
    documentsResponse,
    columns,
    onCloseDrawer,
    handleAddContent,
    getRowCellDataMap,
  } = useKnowledge(setIsOpenDrawer);

  return (
    <>
      <div className="agent-section-view">
        <div className="container left-panel">
          <KnowledgeInfoCarousel />
          <ConditionalWrapper
            condition={documentsResponse.isLoading}
            wrapper={(children) => (
              <div className="loader-wrapper-transparent">
                {children}
                {/* <div className="loader"> */}
                <Spinner color="var(--secondary-green-p-g6)" size="medium" />
                {/* </div> */}
              </div>
            )}
          >
            {documentsResponse?.isSuccess && !documentsResponse?.isLoading && (
              <div className="agent-knowledege-list-view">
                <AllInclusiveTable
                  columns={columns}
                  data={getRowCellDataMap(
                    documentsResponse?.data?.data?.files || []
                  )}
                  overrideCellWidth
                  wrapperClassName={'fixActionColumn agent-list-view'}
                />
              </div>
            )}
          </ConditionalWrapper>
        </div>
        <ChatPreview />
      </div>
      <AddContentDrawer
        isOpenDrawer={isOpenDrawer}
        onCloseDrawer={onCloseDrawer}
        setShowSuccessTooltip={setShowSuccessTooltip}
        handleAddContent={handleAddContent}
      />
      {showSuccessTooltip && (
        <div className="ai-agent-tooltip">
          <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
          <span className="primary-font-regular">
            Content Added Successfully
          </span>
        </div>
      )}
    </>
  );
};
