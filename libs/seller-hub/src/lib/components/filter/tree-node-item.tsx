import React, { useState } from 'react';
import { TreeInputData } from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import './tree-filter-item.scss';
import { hash } from '@zonofi/common/functions';

interface TreeNodeItemProps {
  data: TreeInputData;
  applyParent: boolean;
  parentId?: string;
  onItemPress: (itemId: string) => void;
}

const TreeNodeColors = [{ background: '#F9D5FE' }, { background: '#E5F9B3' }];

export const TreeNodeItem: React.FC<TreeNodeItemProps> = ({
  data,
  applyParent,
  parentId,
  onItemPress,
}) => {
  const selectedColor =
    TreeNodeColors[hash(`${data?.id}`, TreeNodeColors.length)];

  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!data?.data?.length;

  return (
    <TouchableOpacity onPress={() => {}} className="tree-data-item">
      <div className={`tree-data-item__view ${hasChildren ? '' : 'gap-view'}`}>
        {hasChildren ? (
          <>
            <img src={data?.selected ? SVGS.ArrowUp : SVGS.ArrowRightBlack} />
            <div className="tree-data-item__label font-semibold">
              {data?.label}
            </div>
          </>
        ) : (
          <>
            <img
              src={data?.selected ? SVGS.CheckboxBlack : SVGS.UncheckedBox}
            />
            <div
              className="tree-data-item__file-view"
              style={{ backgroundColor: selectedColor.background }}
            >
              <div className="tree-data-item__file-view-icon">{'📂'}</div>
            </div>
            <div className="tree-data-item__label font-regular">
              {data?.label}
            </div>
          </>
        )}
      </div>
    </TouchableOpacity>
  );
};
