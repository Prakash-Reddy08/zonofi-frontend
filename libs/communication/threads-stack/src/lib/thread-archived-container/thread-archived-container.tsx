import React, { useContext } from 'react';
import './thread-archived-container.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { ThreadsSidePanelList } from '../threads-list-left-container/threads-side-panel-list';

export const ThreadArchivedContainer: React.FC<{
  onBack: () => any;
}> = ({ onBack }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="thread-archived-container">
      <div className="thread-archived-container-header">
        <img src={SHARED_SVGS.LeftArrow} onClick={onBack} />
        <span className="" style={theme.fontConfig.regular} onClick={onBack} >
          Closed Issues
        </span>
      </div>
      <ThreadsSidePanelList
        selectedIds={[]}
        isArchivedShow={true}
        orderTags={[]}
      />
    </div>
  );
};
