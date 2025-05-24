import React, { useContext } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { useLazyGetCustomerListQuery } from '@zonofi/seller-rtk-store';
import { ThemeContext, AlertMessage } from '@zonofi/shared';

export default function CollapsibleHeader(props: any) {
  const newTheme = useContext(ThemeContext);
  const { theme } = newTheme;

  const {
    arr,
    allData,
    removeGroupAssignment,
    setShowModal,
    getTeamInvite,
    updateData,
    removeCustomersGroupAssignment,
    customerPage,
    customerPageNo,
  } = props;
  const [fetchCustomerList] = useLazyGetCustomerListQuery();

  return (
    <ScrollView
      style={{ marginTop: 25 }}
      contentContainerStyle={{ paddingTop: 5 }}
    >
      {arr?.map((x) => {
        return (
          <Item
            arr={x?.groups}
            name={x?.hierarchyname}
            teamMemberId={allData?.id}
            removeGroupAssignment={removeGroupAssignment}
            setShowModal={setShowModal}
            workspaceId={allData?.workspaceId}
            getTeamInvite={getTeamInvite}
            hierachyId={x?.id}
            updateData={updateData}
            toggle={x?.isShow}
            removeCustomersGroupAssignment={removeCustomersGroupAssignment}
            customerPage={customerPage}
            getCustomerList={fetchCustomerList}
            customerPageNo={customerPageNo}
          />
        );
      })}
    </ScrollView>
  );
}

const Item = (props: any) => {
  const {
    arr,
    name,
    teamMemberId,
    removeGroupAssignment,
    workspaceId,
    setShowModal,
    getTeamInvite,
    hierachyId,
    toggle,
    updateData,
    removeCustomersGroupAssignment,
    customerPage,
    getCustomerList,
    customerPageNo,
  } = props;
  const getBody = (arr) => {
    let breadcrum = [];
    let childItem = [];
    const Items = [{ breadcrum, childItem }];
    const recersive = (arr1, name) => {
      arr1 &&
        arr1.map((x) => {
          if (x.groups?.length > 0) {
            name && !breadcrum.includes(name) && breadcrum.push(name);
            breadcrum.push(x.name);
            recersive(x?.groups, x.name);
          } else {
            childItem.push({ name: x.name, id: x.id });
            Items.push({ breadcrum, childItem });
            breadcrum = [];
            childItem = [];
          }
        });
    };
    //@ts-ignore
    arr && recersive(arr);
    return Items;
  };
  const newTheme = useContext(ThemeContext);
  const { theme } = newTheme;
  const handleRemove = async (groupId, groupName) => {
    let obj = customerPage
      ? {
          workspaceId: workspaceId,
          customerId: teamMemberId,
          customerGroupId: groupId,
        }
      : {
          teamMemberId: teamMemberId,
          teamGroupId: groupId,
          workspaceId: workspaceId,
        };

    let result = customerPage
      ? await removeCustomersGroupAssignment(obj)
      : await removeGroupAssignment(obj);

    if (result.status === 200) {
      customerPage
        ? getCustomerList({
            workspaceId: workspaceId,
            pageNo: customerPageNo,
            pageSize: 10,
          })
        : getTeamInvite({ workspaceId: workspaceId });
      AlertMessage(
        'SUCCESS',
        `${groupName} has been removed Sucessfully from ${name}`,
        true,
        5000
      );
      setShowModal(false);
    } else {
      setShowModal(false);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  const getChildItem = (childItem, validation) => {
    return (
      <View
        // @ts-ignore
        style={{
          backgroundColor: theme?.teamList?.backGround?.primary,
          width: '100%',
          height: 41,
          flexDirection: 'row',
          justifyContent: 'space-between',
          borderBottomRightRadius: 4,
          borderBottomLeftRadius: 4,
          marginTop: validation && '3%',
        }}
      >
        <Text key={'x'} style={{ 
          padding: 5,
          alignSelf: 'center',
          marginLeft: '2.4%',
          fontSize: 12,
          font: 'normal normal normal 12px/16px Fira Sans',
          color: theme.text.primary 
        }}>
          {childItem?.name}
        </Text>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignSelf: 'center',
            marginRight: '4%',
            width: 78,
            height: 26,
            backgroundColor: theme?.teamList?.button?.background,
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <Text
            style={{
              color: theme?.teamList?.icon,
            }}
          >
            <Icon
              type="antdesign"
              name="delete"
              size={12}
              color={theme?.teamList?.icon}
            />
          </Text>
          <Text
            style={{
              color: theme?.teamList?.button?.primary,
              fontSize: 12,
              marginRight: '6%',
            }}
            onPress={() => {
              handleRemove(childItem?.id, childItem?.name);
            }}
          >
            Remove
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const getBreadCrumb = (crumb, i, limit) => {
    return (
      <Text
        style={{
          color: theme.input.placeHolder,
          fontSize: 14,
          alignSelf: 'center',
          paddingRight: '1%',
        }}
      >
        {crumb}
        {'  '}

        {i > -1 && i < limit && (
          <Icon
            type="antdesign"
            name="arrowright"
            size={12}
            color={theme.text.primary}
          />
        )}
      </Text>
    );
  };

  const getHirerarcyHeader = (name, updateData, toggle) => {
    return (
      <View
        style={{
          width: '100%',
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          marginBottom: '3%',
          height: 41,
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
          backgroundColor: theme?.teamList?.backGround?.primary,
        }}
      >
        <Text
          style={{
            color: theme?.teamList?.text,
            fontSize: 14,
            alignSelf: 'center',
            marginLeft: '3%',
          }}
        >
          {name}
        </Text>

        <Pressable
          onPress={() => updateData(hierachyId)}
        >
          {toggle ? (
            <Icon
              type="feather"
              name="minus"
              size={28}
              color="#9295a5"
              style={{ marginRight: 8 }}
            />
          ) : (
            <Icon
              type="ionicon"
              name="add-outline"
              size={28}
              color={theme.text.primary}
              style={{ marginRight: 5 }}
            />
          )}
        </Pressable>
      </View>
    );
  };

  const result = _.uniqWith(getBody(arr), _.isEqual);
  return (
    <View
      style={{
        marginBottom: toggle ? '6%' : '1%',
        backgroundColor: toggle
          ? theme.enableEdit
            ? theme.drawer.background
            : theme.primary
          : theme.enableEdit
          ? theme.drawer.background
          : theme.primary,
        paddingBottom: 10,
      }}
    >
      <>
        <View>{getHirerarcyHeader(name, updateData, toggle)}</View>
      </>
      {result?.map((x) => {
        let limit = x?.breadcrum?.length - 1;
        return (
          arr &&
          toggle && (
            <View
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'transperent',
                marginBottom: '2%',
                paddingTop: 5,
              }}
            >
              {x.breadcrum?.length > 0 ? (
                <>
                  <View
                    style={{
                      width: '94%',
                      borderTopRightRadius: 4,
                      borderTopLeftRadius: 4,
                      height: 31,
                      display: 'flex',
                      flexDirection: 'row',
                      marginLeft: -22,
                    }}
                  >
                    {x.breadcrum?.map((x, index) =>
                      getBreadCrumb(x, index, limit)
                    )}
                  </View>
                  {x.childItem?.map((x) => {
                    //@ts-ignore
                    return getChildItem(x);
                  })}
                </>
              ) : (
                <>
                  {x.childItem?.map((x) => {
                    //@ts-ignore
                    return getChildItem(x);
                  })}
                </>
              )}
            </View>
          )
        );
      })}
    </View>
  );
};
