import { FlatList, StyleSheet, Text, View, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native'
import React,{useState, useEffect, useRef} from 'react'
import { colors, fontConfig, } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

export interface CustomersGroupObj {
    id: string,
    url: string,
    groupName: string,
    location: string,
    totalMembers: number, 
}

const customerGroupsDummyData: CustomersGroupObj[]  = [
    {
      id: '1',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
      totalMembers: 32,
    },
    {
      id: '2',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'Kanha Motors',
      location: 'Gachibowli, Hyderabad',
      totalMembers: 27,
    },
    {
      id: '3',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
      totalMembers: 22,
    },
    {
      id: '4',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'RR Traders',
      location: 'Rasoolpura, Hyderabad',
      totalMembers: 41,
    },
    {
      id: '5',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
      totalMembers: 37,
    },
    {
      id: '6',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'RR Enterprises',
      location: 'Tarnaka, Hyderabad',
      totalMembers: 18,
    },
    {
      id: '7',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
      totalMembers: 21,
    },
    {
      id: '8',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'Sri Karilali Amman Agency',
      location: 'jubilee hills, Hyderabad',
      totalMembers: 27,
    },
    {
      id: '9',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
      totalMembers: 30,
    },
    {
      id: '10',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
      totalMembers: 25,
    },
    {
      id: '11',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
      totalMembers: 21,
    },
    {
      id: '12',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'Sri Karilali Amman Agency',
      location: 'jubilee hills, Hyderabad',
      totalMembers: 27,
    },
    {
      id: '13',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
      totalMembers: 30,
    },
    {
      id: '14',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
      totalMembers: 25,
    },
]
interface CustomerGroupsProps {
  updateSelectedCustomerGroup: (CustomersGroupObj: CustomersGroupObj) => void
}   


const CustomerGroups:React.FC<CustomerGroupsProps> = ({
  updateSelectedCustomerGroup
}) => {
  const [searchText, setSearchText] = useState('')
  const [customerGroupsData, setCustomerGroupsData] = useState(customerGroupsDummyData)
  const [activeCustomerGroupsId, setActiveCustomerGroupsId] = useState(customerGroupsDummyData[0].id)
  
  const scrollViewRef = useRef() as any;
  React.useEffect(() => {
    const newCustomerGroupsData = customerGroupsDummyData.filter((x) => 
    x.groupName.toLowerCase().replace(' ','') .includes(searchText.toLowerCase().replace(' ',''))
    )
    searchText !== '' ? 
      setCustomerGroupsData(newCustomerGroupsData) : 
      setCustomerGroupsData(customerGroupsDummyData)
  },[searchText])
  
  React.useEffect(() => {
    const selectedCustomerGroups = customerGroupsDummyData.filter(
      (x) => x.id === activeCustomerGroupsId)[0]
    updateSelectedCustomerGroup(selectedCustomerGroups)
  },[activeCustomerGroupsId])

  const renderListItem = (item: CustomersGroupObj) => {
    const {id, url, groupName, location} = item
    const isACtiveTab = activeCustomerGroupsId === id
    const backgroundColor = isACtiveTab ? '#282933' : 'transperent'
    const borderRightWidth = isACtiveTab ? 2 : 0
    const borderRightColor = isACtiveTab ? '#E85B49' : 'transperent'
    return (
        <TouchableOpacity 
          onPress={
            () => setActiveCustomerGroupsId(id)
          }
          style={{
            flexDirection: 'row', 
            backgroundColor,
            width: 320,
            height: 61,
            paddingLeft: 20,
            alignItems: 'center',
            borderRightWidth,
            borderRightColor,
          }}
        >
            <Image
              source={{ uri: url }}
              style={{ 
                width: 30, 
                height: 30, 
                borderRadius: 50,
                marginRight: 10,
              }}
            />
            <View style={{flexDirection: 'column'}}>
                <Text 
                  style={{
                    color: '#ffffff', 
                    fontSize: 15,
                    fontFamily: fontConfig.default.circularStdBold.fontFamily,
                    fontWeight: fontConfig.default.circularStdBold.fontWeight,
                  }}
                >
                  {groupName}
                </Text>
                <Text style={{color: colors.manatee.color, fontSize: 14}}>
                    {location}
                </Text>
            </View>
        </TouchableOpacity >
    )
  }

  return (
    <View style={styles.container}>
      <Text style={{
        color: '#ffffff', 
        fontSize: 20,
        padding: 20,
        fontFamily: fontConfig.default.circularStdBold.fontFamily,
        fontWeight: fontConfig.default.circularStdBold.fontWeight,
        }}
      >
        All customers Groups
      </Text>
      <View style={styles.textInputContainer}>
        <TextInput
          defaultValue={''}
          placeholder={'Search Customers Groups'}
          placeholderTextColor={colors.manatee.color}
          autoFocus
          returnKeyType="search"
          style={styles.searchInput}
          onChangeText={(text) => {
            setSearchText(text);
        }}
        />
        <Icon
          type="material"
          name="search"
          color={colors.manatee.color}
          size={20}
        />
      </View>
      <ScrollView 
        ref={scrollViewRef}
        style={{
          maxHeight: 160 * 4.2,
          height: 'auto',
          flexDirection: 'column'
        }}
      >
        <FlatList
          data={customerGroupsData ?? []}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            renderListItem(item)
          )}
          style={{ height: 'auto' }}
        />
      </ScrollView>
    </View>
  )
}

export default CustomerGroups

const styles = StyleSheet.create({
  container: {
    width: '28vw',
    height: '80vw',
    position: 'absolute',
    left: 0,
    top: 70,
    backgroundColor: colors.darkGunmetal.color,
    display: 'flex',
    flexDirection: 'column',
  },
  textInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 270,
    borderStyle: 'solid',
    borderColor: '#34353E',
    borderWidth: 1,
    borderRadius: 6,
    height: 40,
    padding: 3,
    marginLeft: 20,
  },
  searchInput: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    height: 40,
  },
})