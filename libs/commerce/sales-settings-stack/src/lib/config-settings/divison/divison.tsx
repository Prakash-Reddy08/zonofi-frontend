import { FlatList, StyleSheet, Text, View, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native'
import React,{useRef, useState} from 'react'
import { colors, fontConfig, } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

export interface DivisonObj {
    id: string,
    url: string,
    name: string,
    groupName: string,
    location: string,
}

const divisonDummyData: DivisonObj[]  = [
    {
      id: '1',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'rahul',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '2',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'mahesh',
      groupName: 'Kanha Motors',
      location: 'Gachibowli, Hyderabad',
    },
    {
      id: '3',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'harish',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '4',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'suresh',
      groupName: 'RR Traders',
      location: 'Rasoolpura, Hyderabad',
    },
    {
      id: '5',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'sudheer',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
    {
      id: '6',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'raghu',
      groupName: 'RR Enterprises',
      location: 'Tarnaka, Hyderabad',
    },
    {
      id: '7',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'krishna',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '8',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'rahul',
      groupName: 'Sri Karilali Amman Agency',
      location: 'jubilee hills, Hyderabad',
    },
    {
      id: '9',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'rahul',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
    {
      id: '10',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      name: 'pavan',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
]
interface DivisonProps {
  updateSelectedDivison: (DivisonObj: DivisonObj) => void
}   

const Divison: React.FC<DivisonProps> = ({
  updateSelectedDivison
}) => {
  const [searchText, setSearchText] = useState('')
  const [divisonData, setDivisonData] = useState(divisonDummyData)
  const [activeDivisonId, setActiveDivisonId] = useState(divisonDummyData[0].id)
  const scrollViewRef = useRef() as any;
  
  React.useEffect(() => {
    const newDivisonData = divisonDummyData.filter((x) => 
    x.groupName.toLowerCase().replace(' ','') .includes(searchText.toLowerCase().replace(' ',''))
    )
    searchText !== '' ? 
      setDivisonData(newDivisonData) : 
      setDivisonData(divisonDummyData)
  },[searchText])
  
  React.useEffect(() => {
    const selectedDivison = divisonDummyData.filter(
      (x) => x.id === activeDivisonId)[0]
    updateSelectedDivison(selectedDivison)
  },[activeDivisonId])

  const renderListItem = (item: DivisonObj) => {
    const {id, url, name, groupName, location} = item
    const isACtiveTab = activeDivisonId === id
    const backgroundColor = isACtiveTab ? '#282933' : 'transperent'
    const borderRightWidth = isACtiveTab ? 2 : 0
    const borderRightColor = isACtiveTab ? '#E85B49' : 'transperent'
    return (
      <TouchableOpacity 
        onPress={
          () => setActiveDivisonId(id)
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
                  {name}
                </Text>
                <Text style={{color: colors.manatee.color, fontSize: 15}}>
                    {groupName}
                </Text>
                <Text style={{color: colors.manatee.color, fontSize: 14}}>
                    {location}
                </Text>
            </View>
        </TouchableOpacity>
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
        All divisons
      </Text>
      <View style={styles.textInputContainer}>
        <TextInput
          defaultValue={''}
          placeholder={'Search Divison'}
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
            data={divisonData ?? []}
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

export default Divison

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