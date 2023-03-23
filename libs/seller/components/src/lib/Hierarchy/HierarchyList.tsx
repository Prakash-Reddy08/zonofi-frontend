import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';

import { useTheme } from 'react-native-paper';
import { connect } from 'react-redux';

import { useLinkTo } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './header';
import {
  getHierarchyItems,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
// import {
//   userOperations,
//   workspacesOperations,
//   hierarchyOperations,
// } from '@zonofi/seller-store';

const HierarchyList = (props) => {
  // const { workspaceData, getHierarchyList, hierarchyList } = props;
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  // const [hierarchyList, setHierarchyList] = useState([]);
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.customerId;
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  useEffect(() => {
    buildData();
  }, []);

  // useEffect(() => {
  //   if (getHierarchyListResponse?.isSuccess) {
  //     setHierarchyList(getHierarchyListResponse?.data);
  //   }
  // }, [getHierarchyListResponse]);

  const buildData = () => {
    getHierarchyList({ workspaceId: workspaceId });
  };
  // const hierarchyList = useAppSelector(getHierarchyItems);
  const hierarchyList = [];

  return (
    <View style={{ flex: 1 }}>
      <Header
        title="Customer Segments"
        goBack={() => props.navigation.goBack()}
      />
      <FlatList
        style={{ marginTop: 10 }}
        data={hierarchyList}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              onPress={() => linkTo(`/admin/hierarchy/group?id=${item.id}`)}
              style={[
                styles.itemContainer,
                {
                  backgroundColor: colors.bgColorsList[index % 7],
                  borderColor: colors.borderColorsList[index % 7],
                },
              ]}
            >
              <View>
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p10,
                    {
                      color: '#929098',
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    },
                  ]}
                >
                  hierarchy name
                </Text>
                <Text
                  style={[fonts.regular, fontSize.p3, { color: colors.white }]}
                >
                  {item.name}
                </Text>
              </View>
              <Icon
                type="entypo"
                name="chevron-thin-right"
                size={24}
                color="#929098"
              />
            </TouchableOpacity>
          );
        }}
      />
      <TouchableOpacity
        style={styles.iconView}
        onPress={() => linkTo('/admin/hierarchy/create')}
      >
        <Icon type="ionicon" name="ios-add-outline" style={styles.iconStyle} />
      </TouchableOpacity>
    </View>
  );
};

const styles = EStyleSheet.create({
  itemContainer: {
    marginHorizontal: '15rem',
    marginVertical: '7.5rem',
    padding: '10rem',
    // borderColor: '#6c46a8',
    borderWidth: 1,
    // backgroundColor: '#242031',
    borderRadius: '4rem',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
});

// const mapStateToProps = () => {
//   let user = userOperations.getUser();
//   //@ts-ignore
//   let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
//   let hierarchyList = hierarchyOperations.getHierarchyItems();
//   return {
//     workspaceData,
//     hierarchyList,
//   };
// };

// const mapDispatchToProps = {
//   getHierarchyList: hierarchyOperations.getHierarchyList,
// };

// export default connect(mapStateToProps, mapDispatchToProps)(HierarchyList);
export default HierarchyList;
