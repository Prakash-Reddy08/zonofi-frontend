import React from 'react';
import { TreeFilterKeys, TreeFilterOption } from '@zonofi/zono-money-store';
import './tree-filter-item.scss';
import { TreeNodeItem } from './tree-node-item';

interface TreeFilterItemProps {
  filterKey: TreeFilterKeys;
  data: TreeFilterOption;
  onItemPress: (id: string) => void;
}

export const TreeFilterItem: React.FC<TreeFilterItemProps> = ({
  filterKey,
  data,
  onItemPress,
}) => {
  return (
    <div className="tree-filter-container">
      <div className="tree-filter-container__heading font-semibold">
        {filterKey}
      </div>

      <div className="tree-filter-item-view">
        {data?.value?.map((item) => (
          <TreeNodeItem
            key={item.id}
            data={item}
            applyParent={data?.applyParent}
            onItemPress={onItemPress}
          />
        ))}
      </div>
    </div>
  );
};
