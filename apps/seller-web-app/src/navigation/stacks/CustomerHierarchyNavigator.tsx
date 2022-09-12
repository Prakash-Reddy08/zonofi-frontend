import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import {
  CreateHierarchyLayout,
  HierarchySegmentationLayout,
  CreateGroupsLayout,
  HierarchyGroupLayout,
  HierarchyListLayout,
} from '../../screens';

const CustomerHierarchy = createStackNavigator();

export const CustomerHierarchyNavigator = () => {
  return (
    <>
      <CustomerHierarchy.Navigator
        initialRouteName="create"
        screenOptions={{
          headerShown: false,
        }}
      >
        <CustomerHierarchy.Screen
          name="create"
          component={CreateHierarchyLayout}
        />
        {/* <CustomerHierarchy.Screen
          name="create"
          component={CreateHierarchyLayout}
        /> */}
        <CustomerHierarchy.Screen
          name="segmentation"
          component={HierarchySegmentationLayout}
        />
        <CustomerHierarchy.Screen
          name="creategroups"
          component={CreateGroupsLayout}
        />
        <CustomerHierarchy.Screen
          name="group"
          component={HierarchyGroupLayout}
        />
        <CustomerHierarchy.Screen name="list" component={HierarchyListLayout} />
      </CustomerHierarchy.Navigator>
    </>
  );
};
