import React from 'react';
import './modal-contents-list.scss';
import { ModalContentItem } from './modal-content-item';
import { ModalContentItemData } from '../../types';

interface ModalContentsListProps {
  data: ModalContentItemData[];
  showSelection?: boolean;
  showArrow?: boolean;
}

export const ModalContentsList: React.FC<ModalContentsListProps> = ({
  data,
  showSelection = false,
  showArrow = false,
}) => {
  return (
    <div className="modal-contents-list">
      {data.map((item, index) => (
        <ModalContentItem
          key={index}
          {...item}
          showSelection={showSelection}
          showDivider={data.length - 1 !== index}
          showArrow={showArrow}
        />
      ))}
    </div>
  );
};
