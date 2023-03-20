import React,{useState} from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import {TabNavigator, DrawerTab, SVGS} from '@zonofi/commerce-design-system'
import Customers from '../customers/customers'
import Divison from '../divison/divison'
import CustomerGroups from '../customer-groups/customer-groups'
import Workspace from '../workspace/workspace'
import LinearGradient from 'react-native-linear-gradient';

import {colors} from '@zonofi/shared';

interface ConfigSettingsDrawerProps {
  upadateDetails: (obj: any) => void 
}

export const ConfigSettingsDrawer: React.FC<ConfigSettingsDrawerProps> = ({
  upadateDetails,
}) => {
  const [selectedWorkspace, setSelectedWorkspace] = useState({})
  const [selectedDivison, setSelectedDivison] = useState({})
  const [selectedCustomerGroup, setSelectedCustomerGroup] = useState({})
  const [selectedCustomer, setSelectedCustomer] = useState({})

  const [selectedTab, setSelectedTab] = useState(0);
  const tabNames = ['workspace', 'divison', 'customersGroups', 'customers']

  React.useEffect(() => {
    const updatedObj = {
      selectedTab: tabNames[selectedTab],
      selectedWorkspace: selectedWorkspace,
      selectedDivison: selectedDivison,
      selectedCustomerGroup: selectedCustomerGroup,
      selectedCustomer: selectedCustomer,
    }
    upadateDetails(updatedObj)
  },[
    selectedTab,
    selectedWorkspace,
    selectedDivison,
    selectedCustomerGroup,
    selectedCustomer
  ])

  const tabs = [
        {
          tabOption: (focus: boolean) => (
            <DrawerTab
              containerStyle={{marginLeft: 15, width: 180, alignSelf: 'center'}}
              focused={focus}
              text="Workspace"
              icon={focus ? <img src={SVGS.FileGreen} alt="" /> : <img src={SVGS.File} alt= "" />}
            />
          ),
          tabView: 
            <Workspace 
              updateSelectedWorkSpace={(v) => setSelectedWorkspace(v)} 
            />
        },
        {
          tabOption: (focus: boolean) => (
            <DrawerTab
              containerStyle={{width: 180, alignSelf: 'center'}}
              focused={focus}
              text="Divison"
              icon={
                focus ? (
                  <img src={SVGS.AtSignGreen} alt="" />
                ) : (
                  <img src={SVGS.AtSign} alt="" />
                )
              }
            />
          ),
          tabView: 
          <Divison
            updateSelectedDivison={(v) => setSelectedDivison(v)}
          />
        },
        {
          tabOption: (focus: boolean) => (
            <DrawerTab
              containerStyle={{width: 180, alignSelf: 'center'}}
              focused={focus}
              text="Customers Groups"
              icon={
                focus ? <img src={SVGS.UserOutlineGreen} alt="" /> : <img src={SVGS.UserOutline} alt="" />
              }
            />
          ),
          tabView: 
            <CustomerGroups
              updateSelectedCustomerGroup={(v) => setSelectedCustomerGroup(v)}
            />,
        },
        {
          tabOption: (focus: boolean) => (
            <DrawerTab
              focused={focus}
              containerStyle={{ width: 180, alignSelf: 'center'}}
              text="Customers"
              icon={
                focus ? <img src={SVGS.UserOutlineGreen} alt="" /> : <img src={SVGS.UserOutline} alt="" />
              }
            />
          ),
          tabView: 
            <Customers 
              updateSelectedCustomer={(v) => setSelectedCustomer(v)}
          />,
        },
      ];  


  return (
    <View style={styles.container}>
      <View style={styles.tabsView}>
        <TabNavigator
          TabList={tabs}
          setSelectedTab={setSelectedTab}
        />
      </View>
      <TouchableOpacity
        onPress={() => {}}
      >
        <LinearGradient
          colors={['#50C9FF', '#007AB2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
        >
          <img src="" alt="" />
          <Text
            style={{ 
              color: colors.zonoWhite.color, 
              letterSpacing: 0, 
            }}
          >
            Reset Settings
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  )
}

export default ConfigSettingsDrawer

const styles = StyleSheet.create({
    container: {
      height: 68,
      backgroundColor: colors.darkGunmetal.color,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    tabsView: {
      display: 'flex',
      flexDirection: 'row',
      position: 'relative',
    },
    linearGradient: {
      marginRight: 15,
      borderRadius: 5,
      width: 141,
      height: 40,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
})