import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Header from '../header';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import GroupSegmentation from './GroupSegmentation';
import _ from 'lodash';
import {
  dispatch,
  getHierarchyItemById,
  getWorkspace,
  updateHierarchyItem,
  useAppSelector,
  useLazyGetHierarchyListQuery,
  useUpdateHierarchyCustomerGroupNameMutation,
  useUpdateHierarchyNameMutation,
} from '@zonofi/seller-rtk-store';
import { isWeb } from '@zonofi/seller-utilities';
import {
  ThemeContext,
  LinearGradientCard,
  PHARMA_COMMUNICATION_ROUTES,
  PHARMA_CUSTOMER_ROUTES_VARIABLES,
  PHARMA_CUSTOMER_ROUTES,
} from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';

const HirerachyGroup = () => {
  const navigate = useNavigate();
  // const isFocused = useIsFocused();
  const [treeNodeData, setTreeNodeData] = useState({});
  const [groupsData, setGroupsData] = useState(new Map());
  const [parentArray, setParentArray] = useState([]);
  // const navigation = useNavigation();
  const getParentGroupID = (arr, prevParentId) => {
    const parentGroup =
      arr && arr.filter((g) => g.parentDimensionId === prevParentId);
    return parentGroup && parentGroup[0];
  };
  // const route = useRoute();
  const [getHierarchy] = useLazyGetHierarchyListQuery();
  const workspaceData = useAppSelector(getWorkspace);
  //@ts-ignore

  const [searchParams] = useSearchParams();
  const groupsHierarchyId = searchParams.get('id');

  const hierarchyItem = getHierarchyItemById(groupsHierarchyId);
  const [updateHierarchyName, updateHierarchyNameResponse] =
    useUpdateHierarchyNameMutation();
  const [
    updateHierarchyCustomerGroupName,
    updateHierarchyCustomerGroupNameResponse,
  ] = useUpdateHierarchyCustomerGroupNameMutation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const buildData = async () => {
    const response = await getHierarchy({
      workspaceId: workspaceData?.id,
      groupsHierarchyId: groupsHierarchyId,
    }).unwrap();
    console.log(response, 'response debug');
    const dimensionArray = response[0].groupsHierarchyDimensions;
    // let dimensionArray = data12[0].groupsHierarchyDimensions;
    //converting api response to level wise array based on parentGroupId
    const arr = [];
    let parentGroup = getParentGroupID(dimensionArray, null);
    let level = 1;
    parentGroup = { ...parentGroup, level: level };
    let prevParentId = parentGroup.id;
    let lineage = parentGroup.lineage;
    arr.push(parentGroup);
    while (lineage !== null) {
      let childGroup = getParentGroupID(dimensionArray, prevParentId);
      prevParentId = childGroup.id;
      level = level + 1;
      childGroup = { ...childGroup, level: level };
      lineage = childGroup.lineage;
      arr.push(childGroup);
    }
    if (arr.length) {
      buildTreeData(arr);
    }
  };

  useEffect(
    () => {
      buildData();
    },
    [
      // isFocused
    ]
  );

  const removeIdFromArray = (id: string) => {
    const tempArray = parentArray;
    const index = tempArray.indexOf(id);
    if (index > -1) {
      tempArray.splice(index, 1);
    }
    setParentArray(tempArray);
  };

  const onExpand = (item) => {
    const groupsMap = new Map(groupsData);
    let modifiedObj = {};
    const modifiedArray = [];
    let parentGroupObj;
    Array.from(groupsMap.values()).filter((obj) => {
      if (obj.id === item) {
        parentGroupObj = groupsMap.get(`${obj.parentDimensionId}`);
        modifiedObj = {
          ...obj,
          isOpen: obj?.isOpen ? !obj?.isOpen : true,
          isEditable: obj?.isOpen ? !obj?.isOpen : true,
        };
        if (!obj?.isOpen) {
          setParentArray([...parentArray, obj?.id]);
        } else {
          removeIdFromArray(obj.id);
        }
        return modifiedArray.push(modifiedObj);
      } else {
        if (parentArray.includes(obj.id)) {
          modifiedObj = {
            ...obj,
            isOpen: true,
            isEditable: true,
          };
        } else {
          modifiedObj = {
            ...obj,
            isOpen: false,
            isEditable: false,
          };
        }
        return modifiedArray.push(modifiedObj);
      }
    });
    modifiedArray.map((i) => {
      return groupsMap.set(`${i.id}`, i);
    });
    const modifiedParentObj = {
      ...parentGroupObj,
      isOpen: true,
    };
    groupsMap.set(`${modifiedParentObj.id}`, modifiedParentObj);
    setGroupsData(groupsMap);
  };

  const buildTreeData = (arr) => {
    let level;
    let nodeData;
    // converting groups to map entities
    const groupsMap = new Map(groupsData);
    arr.map((obj: any) => {
      if (obj.groups) {
        obj.groups.map((group) => {
          return groupsMap.set(`${group.id}`, group);
        });
      }
    });
    if (groupsHierarchyId) {
      let parentGroupObj;
      Array.from(groupsMap.values()).filter((obj) => {
        if (obj.id === groupsHierarchyId) {
          parentGroupObj = groupsMap.get(`${obj.parentGroupId}`);
          const modifiedObj = {
            ...obj,
            isOpen: true,
          };
          groupsMap.set(`${groupsHierarchyId}`, modifiedObj);
        }
      });
      const modifiedParentObj = {
        ...parentGroupObj,
        isOpen: true,
      };
      groupsMap.set(`${modifiedParentObj.id}`, modifiedParentObj);
    }

    setGroupsData(groupsMap);

    const tempGroupsMap = new Map();
    const tempArray = [];
    //@ts-ignore
    arr.map((obj: any) => {
      if (obj.groups) {
        const groupArr = [];
        obj.groups.map((group) => {
          groupArr.push(group.id);
        });
        return tempGroupsMap.set(`${obj.parentDimensionId}`, groupArr);
      }
    });

    //if groups exists than we are converting it into array of objects.

    for (let index = 0; index < arr.length; index++) {
      const obj = arr[index];
      if (obj.groups) {
        tempArray.push({
          groupsHierarchyId: obj.groupsHierarchyId,
          parentGroupId: obj.parentDimensionId,
          name: obj.name,
          id: obj.id,
          level: obj.level,
          groups: tempGroupsMap.get(`${obj.parentDimensionId}`),
        });
      } else {
        tempArray.push({
          groupsHierarchyId: obj.groupsHierarchyId,
          parentGroupId: obj.parentDimensionId,
          name: obj.name,
          id: obj.id,
          level: obj.level,
        });
      }
    }

    // converting array into tree node data

    tempArray.forEach((item) => {
      if (item?.level === 1) {
        nodeData = item;
        level = nodeData?.level;
        return;
      }
      const index = tempArray.findIndex((g) => g?.level === level);
      const childGroup = tempArray[index];
      level = childGroup?.level + 1;
      childGroup.dimension = [...(childGroup?.dimension || []), item][0];
    });
    setTreeNodeData(nodeData);
  };

  const getGroupsName = (itemName: string, id: string) => {
    if (groupsData.get(id)) {
      const parentGroupName = groupsData.get(id).name;
      return `${itemName} - ${parentGroupName}`;
    } else {
      return itemName;
    }
  };

  const onAddGroups = (item, id) => {
    const groupsName = getGroupsName(item.name, id);
    navigate(
      PHARMA_CUSTOMER_ROUTES_VARIABLES.HIERARCHY_GROUP_CREATE({
        itemId: item?.id,
        groupsName: groupsName,
        parentGroupId: id,
      })
    );
  };

  const goBack = () => {
    if (isWeb()) {
      navigate(PHARMA_CUSTOMER_ROUTES.HIERARCHY_LIST);
    } else {
      navigate(-1);
    }
  };

  const editHierarchyName = async (newName: string) => {
    if (!_.isEmpty(newName) && newName !== 'Unknown') {
      await updateHierarchyName({
        workSpaceId: workspaceData.id,
        name: newName,
        groupsHierarchyId: groupsHierarchyId,
      });
    }
  };

  useEffect(() => {
    if (
      updateHierarchyNameResponse.isSuccess &&
      updateHierarchyNameResponse.data
    ) {
      dispatch(updateHierarchyItem(updateHierarchyNameResponse.data));
    }
  }, [updateHierarchyNameResponse]);

  const editGroupName = async (newName: string, id: string) => {
    await updateHierarchyCustomerGroupName({
      workSpaceId: workspaceData.id,
      name: newName,
      groupId: id,
    });
  };

  useEffect(() => {
    if (
      updateHierarchyCustomerGroupNameResponse.isSuccess &&
      updateHierarchyCustomerGroupNameResponse.data
    ) {
      const groupsMap = new Map(groupsData);
      groupsMap.set(
        updateHierarchyCustomerGroupNameResponse.originalArgs.groupId,
        updateHierarchyCustomerGroupNameResponse.data
      );
      setGroupsData(groupsMap);
    }
  }, [updateHierarchyCustomerGroupNameResponse]);

  return (
    <View style={{ flex: 1 }}>
      <Header
        title={hierarchyItem?.name ?? 'Unknown'}
        goBack={() => goBack()}
        editable={true}
        editHeading={editHierarchyName}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '92%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 20,
        }}
      >
        <ScrollView>
          {Object.keys(treeNodeData).length > 0 && (
            <View
              style={{
                borderColor: theme.input.border,
                borderWidth: 1,
                margin: 15,
                borderRadius: 6,
              }}
            >
              <GroupSegmentation
                nodeData={treeNodeData}
                onAddGroups={onAddGroups}
                groupsData={groupsData}
                onExpand={onExpand}
                hirarchyName={hierarchyItem?.name ?? 'Unknown'}
                editGroupName={editGroupName}
              />
            </View>
          )}
        </ScrollView>
      </LinearGradientCard>
    </View>
  );
};

export default HirerachyGroup;
