import React from 'react';
import { TreeInputData } from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import './tree-filter-item.scss';
import { hash } from '@zonofi/common/functions';

interface TreeNodeItemProps {
  data: TreeInputData;
  onItemPress: (itemId: string, hasChildren?: boolean) => void;
}

const TreeNodeColors = [{ background: '#F9D5FE' }, { background: '#E5F9B3' }];

export const TreeNodeItem: React.FC<TreeNodeItemProps> = ({
  data,
  onItemPress,
}) => {
  const selectedColor =
    TreeNodeColors[hash(`${data?.id}`, TreeNodeColors.length)];

  const hasChildren = !!data?.data?.length;

  return (
    <TouchableOpacity
      onPress={() => onItemPress(data?.id, hasChildren)}
      className="tree-data-item"
    >
      <div className={`tree-data-item__view ${hasChildren ? '' : 'gap-view'}`}>
        {hasChildren ? (
          <>
            <img
              src={
                data?.selected
                  ? SVGS.ArrowDownBlackFill
                  : SVGS.ArrowRightBlackFill
              }
            />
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
      {hasChildren && data?.selected && (
        <div className="tree-node__children">
          {data.data!.map((child) => (
            <TreeNodeItem
              key={child.id}
              data={child}
              onItemPress={onItemPress}
            />
          ))}
        </div>
      )}
    </TouchableOpacity>
  );
};
