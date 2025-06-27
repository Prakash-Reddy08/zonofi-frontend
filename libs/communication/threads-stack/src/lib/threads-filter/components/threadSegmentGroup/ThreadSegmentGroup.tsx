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
  path?: string; // Added to track full path
}

const ThreadSegmentGroup: React.FC<ThreadSegmentGroupProps> = ({
  node,
  nodeName,
  selectedChannelIds,
  toggleChecked,
  level = 0,
  path,
}) => {
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    setExpanded(true);
  }, [node]);

  const children = node?.children || {};
  const hasChildren = Object.keys(children).length > 0;

  const currentPath = path ? `${path}#${nodeName}` : nodeName;

  return (
    <div
      style={{ marginLeft: level * 16, marginTop: 4 }}
      className="thread-filter-group-container"
    >
      {hasChildren ? (
        <div className="thread-filter-group-container-children">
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
            <span className="thread-filter-group-container-children-each-node primary-font-semibold">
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
                path={currentPath} // Pass updated path to children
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
            checked={selectedChannelIds.includes(currentPath)}
            onChange={() =>
              toggleChecked(
                currentPath,
                !selectedChannelIds.includes(currentPath)
              )
            }
            className="thread-filter-group-input-container-input"
          />
          <span
            style={{ marginLeft: 8 }}
            className="thread-filter-group-input-container-node primary-font-regular"
          >
            {nodeName} ({node?.count})
          </span>
        </div>
      )}
    </div>
  );
};

export default ThreadSegmentGroup;
