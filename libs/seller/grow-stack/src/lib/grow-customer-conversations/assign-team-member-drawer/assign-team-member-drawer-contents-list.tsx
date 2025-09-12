import React from 'react';
import './assign-team-member-drawer-contents-list.scss';
import { ModalContentItem } from './assign-team-member-drawer-content-item';
import { ModalContentItemData } from '../types';
import { isEmpty } from 'lodash';

interface ModalContentsListProps {
  data: ModalContentItemData[];
  showSelection?: boolean;
  showArrow?: boolean;
  emptyView?: JSX.Element;
}

export const ModalContentsList: React.FC<ModalContentsListProps> = ({
  data,
  showSelection = false,
  showArrow = false,
  emptyView,
}) => {
  return (
    <div className="modal-contents-list">
      {isEmpty(data)
        ? emptyView
        : data?.map((item, index) => (
            <ModalContentItem
              key={item?.id}
              {...item}
              showSelection={showSelection}
              showDivider={data.length - 1 !== index}
              showArrow={showArrow}
              isSelected={item?.isSelected}
            />
          ))}
    </div>
  );
};
