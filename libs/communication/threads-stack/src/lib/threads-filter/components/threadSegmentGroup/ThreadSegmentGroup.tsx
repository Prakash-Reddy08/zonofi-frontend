import React, { useEffect, useState } from 'react';
import './threadSegmentGroup.scss';
import Icon from 'react-native-easy-icon';

interface SegmentNode {
  count: number;
  children?: Record<string, SegmentNode>;
}

interface ThreadSegmentGroupProps {
  node: SegmentNode;
  nodeName: string;
  selectedChannelIds: string[];
  toggleChecked: (id: string, checked: boolean) => void;
  level?: number;
}

const ThreadSegmentGroup: React.FC<ThreadSegmentGroupProps> = ({
  node,
  nodeName,
  selectedChannelIds,
  toggleChecked,
  level = 0,
}) => {
  const [expanded, setExpanded] = useState(true);

  // Ensure tree always expands when the node changes:
  useEffect(() => {
    setExpanded(true);
  }, [node]);

  const children = node?.children || {};
  const hasChildren = Object.keys(children).length > 0;

  return (
    <div
      style={{ marginLeft: level * 16, marginTop: 4 }}
      className="thread-filter-group-container "
    >
      {hasChildren ? (
        <div className="thread-filter-group-container-childern">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
            className="thread-filter-group-container-children-each"
            onClick={() => setExpanded(!expanded)}
          >
            <span
              className="thread-filter-group-container-children-each-icon"
              style={{ width: 20, marginRight: 4 }}
            >
              <Icon
                type="antdesign"
                name={expanded ? 'caretdown' : 'caretright'}
                size={12}
                color="#000"
              />
            </span>
            <span className="thread-filter-group-container-children-each-node primary-font-semibold ">
              {nodeName}
            </span>
            <span
              style={{ marginLeft: 'auto' }}
              className="thread-filter-group-container-children-each-count"
            >
              ({node.count})
            </span>
          </div>
          {expanded &&
            Object.entries(children).map(([key, child]) => (
              <ThreadSegmentGroup
                key={key}
                node={child}
                nodeName={key}
                selectedChannelIds={selectedChannelIds}
                toggleChecked={toggleChecked}
                level={level + 1}
              />
            ))}
        </div>
      ) : (
        <div
          style={{ display: 'flex', alignItems: 'center' }}
          className="thread-filter-group-input-container"
        >
          <input
            type="checkbox"
            checked={selectedChannelIds.includes(nodeName)}
            onChange={() =>
              toggleChecked(nodeName, !selectedChannelIds.includes(nodeName))
            }
            className="thread-filter-group-input-container-input"
          />
          <span
            style={{ marginLeft: 8 }}
            className="thread-filter-group-input-container-node primary-font-regular "
          >
            {nodeName} ({node?.count})
          </span>
        </div>
      )}
    </div>
  );
};

export default ThreadSegmentGroup;
