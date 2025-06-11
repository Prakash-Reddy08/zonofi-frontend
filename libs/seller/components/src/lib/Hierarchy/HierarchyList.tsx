import React, { useContext, useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './header';
import {
  getHierarchyItems,
  getWorkspaceId,
  useAppSelector,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  LinearGradientCard,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const HierarchyList = (props) => {
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const navigate = useNavigate();
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    getHierarchyList({ workspaceId: workspaceId });
  };

  const hierarchyList = getHierarchyItems();

  return (
    <View style={{ flex: 1 }}>
      {/* <Header title="Customer Segments" goBack={() => navigate(-1)} /> */}
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '94%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
        }}
      >
        <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              paddingTop: 20,
              paddingLeft: 20,
              paddingBottom: 10,
            },
          ]}
        >
          Customer Hierarchy
        </Text>

        <FlatList
          style={{ marginTop: 10 }}
          data={hierarchyList}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                onPress={() =>
                  navigate(ALL_ROUTES_VARIABLES.HIERARCHY_GROUP(item.id))
                }
                style={[
                  styles.itemContainer,
                  {
                    backgroundColor: theme.enableEdit
                      ? colors.bgColorsList[index % 7]
                      : theme.linearGradient.secondary,
                    borderColor: theme.enableEdit
                      ? colors.borderColorsList[index % 7]
                      : theme.input.border,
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
                    style={[
                      fonts.regular,
                      fontSize.p3,
                      { color: theme.text.primary },
                    ]}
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
          onPress={() => navigate(ALL_ROUTES.HIERARCHY_CREATE.path)}
        >
          <Icon
            type="ionicon"
            name="ios-add-outline"
            style={[styles.iconStyle]}
          />
        </TouchableOpacity>
      </LinearGradientCard>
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
