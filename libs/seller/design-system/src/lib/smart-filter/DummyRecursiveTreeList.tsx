import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getFilters,
  updateTreeInputItem,
  TreeInputItemOptions,
  TreeInput,
  TreeInputItem,
} from '@zonofi/seller-rtk-store';

import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import { ZoAvatar, AvatarSizeVariants } from '@zonofi/zo-components';

// Optional: Add a CSS file for styling

interface RecursiveTreeListProps {
  treeInputKey: TreeInputItemOptions;
  localSearchKey: string;
}

const updateTreeData = (items: TreeInput[], targetId: string): TreeInput[] => {
  return items?.map((item) => {
    if (item?.id === targetId) {
      // Only toggle 'selected' if the key exists on the item
      if ('selected' in item) {
        const checkSelected = item?.selected;
        return {
          ...item,
          selected: !checkSelected,
        };
      }
    }
    if (item?.TreeData?.length > 0) {
      return {
        ...item,
        TreeData: updateTreeData(item?.TreeData, targetId),
      };
    }

    return item;
  });
};
function TreeFilterIcons({ treeInputKey, value }: any) {
  const dummyImage = 'https://via.placeholder.com/26'; // Dummy image for web

  if (treeInputKey === TreeInputItemOptions.threadRoutes) {
    return (
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: '50%',
          marginRight: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={dummyImage} // Dummy image used here
          alt="Route Icon"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    );
  }

  if (treeInputKey === TreeInputItemOptions.threadSegments) {
    return <Avatar size={26} title={value} />;
  }

  return null;
}

function filterTreeBySearchKey(treeList, searchKey) {
  const lowerSearchKey = searchKey.toLowerCase();

  function filterTree(tree) {
    // Check if the value matches the searchKey
    const isMatch = tree.value.toLowerCase().includes(lowerSearchKey);

    // If TreeData exists, recursively check its children
    let filteredChildren = [];
    if (tree.TreeData) {
      filteredChildren = tree.TreeData.map(filterTree) // Recursively filter children
        .filter(Boolean); // Remove null values
    }

    // Include this node if it's a match or has matching children
    if (isMatch || filteredChildren.length > 0) {
      return {
        ...tree,
        TreeData: filteredChildren.length > 0 ? filteredChildren : undefined, // Include children only if they exist
      };
    }

    return null; // Exclude this node if no match
  }

  // Start filtering the tree list
  return treeList
    .map(filterTree) // Recursively apply filter
    .filter(Boolean); // Remove null values
}

export const DummyRecursiveTreeList: React.FC<RecursiveTreeListProps> = ({
  treeInputKey,
  localSearchKey,
}) => {
  const [openTreeRoute, setOpenTreeRoute] = useState<{
    [key: string]: boolean;
  }>({});

  const dispatch = useDispatch();
  const filterInputs = useSelector(getFilters);
  const treeInputItem = filterInputs.treeInputItem as TreeInputItem;
  let dataToRender = treeInputItem?.[treeInputKey];

  if (localSearchKey) {
    dataToRender = filterTreeBySearchKey(dataToRender, localSearchKey);
  }

  const onTreeItemPress = (id: string) => {
    setOpenTreeRoute((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    const updatedData = updateTreeData(dataToRender, id);
    dispatch(
      updateTreeInputItem({
        value: updatedData,
        key: treeInputKey,
      })
    );
  };

  const renderRecursiveItem = (item: TreeInput, level = 0) => {
    return (
      <div key={item?.id} style={{ marginLeft: level !== 0 ? '16px' : '0px' }}>
        {/* Rendering Parent Route */}
        <div
          className="tree-item"
          onClick={() => onTreeItemPress(item?.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginTop: '4px',
            marginBottom: '4px',
            height: '32px',
          }}
        >
          {item?.TreeData?.length > 0 ? (
            <>
              <button className="arrow-icon" style={{ marginLeft: '-5px' }}>
                {openTreeRoute[item?.id] ? '▼' : '▶'}
              </button>
              <span
                className="tree-item-text"
                style={{
                  fontFamily: 'Segoe-UI-VF',
                  textTransform: 'capitalize',
                }}
              >
                {item?.value}
              </span>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                className="checkbox-icon"
                style={{ marginTop: 5, paddingRight: 0, cursor: 'pointer' }}
              >
                {item?.selected ? (
                  <span className="checkbox-selected">
                    <img
                      src={SHARED_SVGS?.CheckBoxBlueSVG}
                      width={16}
                      height={16}
                      sizes="16"
                      alt="checkBoxBlue"
                    />
                  </span>
                ) : (
                  <span className="checkbox-unselected">
                    <img
                      src={SHARED_SVGS?.CheckBoxDefault}
                      alt="CheckBoxDefault"
                    />
                  </span>
                )}
              </div>
              {/* <Avatar title={item?.value} size={24} /> */}
              <ZoAvatar
                title={item?.value}
                shape="round"
                variant={AvatarSizeVariants.LARGE}
              />
              <span
                className="tree-item-text"
                style={{
                  padding: 0,
                  fontFamily: 'Segoe-UI-VF',
                  fontSize: 14,
                  textTransform: 'capitalize',
                }}
              >
                {item?.value}
              </span>
            </div>
          )}
        </div>

        {/* Rendering child TreeData recursively */}
        {openTreeRoute[item?.id] &&
          item?.TreeData?.map((child: TreeInput, index) =>
            renderRecursiveItem(child, level + 1)
          )}
      </div>
    );
  };

  return (
    <div>
      <ul
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingLeft: '4px',
          marginTop: '4px',
        }}
      >
        {dataToRender &&
          dataToRender.map((item: TreeInput) => renderRecursiveItem(item, 0))}
      </ul>
    </div>
  );
};
