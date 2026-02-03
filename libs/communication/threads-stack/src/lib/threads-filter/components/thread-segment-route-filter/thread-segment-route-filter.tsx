import React, { useEffect, useState } from 'react';
import './thread-segment-route-filter.scss';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { SHARED_SVGS } from '@zonofi/shared';
import { SegmentNode } from '@zonofi/seller-rtk-store';

interface ThreadSegmentRouteFilterProps {
  node: SegmentNode;
  nodeName: string;
  selectedChannelIds: string[];
  toggleChecked: (id: string, checked: boolean) => void;
  level?: number;
  path?: string; // Added to track full path
}

const ThreadSegmentRouteFilter: React.FC<ThreadSegmentRouteFilterProps> = ({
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
      style={{ marginLeft: level * 10 }}
      className="thread-filter-group-container"
    >
      {hasChildren ? (
        <div className="thread-filter-group-container-children">
          <div
            className="thread-filter-group-container-children-each"
            onClick={() => setExpanded(!expanded)}
          >
            <span className="thread-filter-group-container-children-each-icon">
              {expanded ? (
                <img
                  alt="caret-down"
                  src={SHARED_SVGS.CaretDownIcon}
                  width={'20px'}
                  height={'20px'}
                />
              ) : (
                <img
                  alt="caret-right"
                  src={SHARED_SVGS.CaretRightIcon}
                  width={'13px'}
                  height={'13px'}
                />
              )}
            </span>
            <span
              className="thread-filter-group-container-children-each-node primary-font-semibold"
              style={{ fontWeight: 500 }}
            >
              {nodeName}
            </span>
            <span
              className="thread-filter-group-container-children-each-count primary-font-semiBold"
              style={{ fontWeight: 500 }}
            >
              ({node.count})
            </span>
          </div>
          {expanded &&
            Object.entries(children).map(([key, child]) => (
              <ThreadSegmentRouteFilter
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
          className="thread-filter-group-input-container"
          onClick={() =>
            toggleChecked(
              currentPath,
              !selectedChannelIds.includes(currentPath)
            )
          }
        >
          <img
            alt="checkbox"
            className="thread-filter-item-checkbox"
            src={
              selectedChannelIds.includes(currentPath)
                ? COMMS_SVGS.CheckboxCheckedSVG
                : COMMS_SVGS.CheckboxUncheckedSVG
            }
          />
          <span className="thread-filter-group-input-container-node primary-font-regular">
            {nodeName} ({node?.count})
          </span>
        </div>
      )}
    </div>
  );
};

export default ThreadSegmentRouteFilter;
