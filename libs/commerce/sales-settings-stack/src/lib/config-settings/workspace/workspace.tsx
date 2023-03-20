import { FlatList, StyleSheet, TextInput, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React,{useState, useEffect, useRef} from 'react'
import { colors, fontConfig} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

export interface WorkspaceObj {
    id: string,
    url: string,
    groupName: string,
    location: string,
}

const workspaceDummyData: WorkspaceObj[]  = [
    {
      id: '1',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '2',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'Kanha Motors',
      location: 'Gachibowli, Hyderabad',
    },
    {
      id: '3',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '4',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'RR Traders',
      location: 'Rasoolpura, Hyderabad',
    },
    {
      id: '5',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
    {
      id: '6',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'RR Enterprises',
      location: 'Tarnaka, Hyderabad',
    },
    {
      id: '7',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'AK Enterprises',
      location: 'Banjara Hills, Hyderabad',
    },
    {
      id: '8',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'Sri Karilali Amman Agency',
      location: 'jubilee hills, Hyderabad',
    },
    {
      id: '9',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
    {
      id: '10',
      url: 'https://www.shutterstock.com/image-vector/abstract-boy-avtar-character-fiction-260nw-2168632483.jpg',
      groupName: 'ML Traders',
      location: 'ECIL, Hyderabad',
    },
  ]

interface WorkspaceProps {
  updateSelectedWorkSpace: (workspaceObj: WorkspaceObj) => void
}   

const Workspace: React.FC<WorkspaceProps> = ({
  updateSelectedWorkSpace
}) => {
  const [searchText, setSearchText] = useState('')
  const [workspaceData, setworkspaceData] = useState(workspaceDummyData)
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(workspaceDummyData[0].id)
  const scrollViewRef = useRef() as any;
 
  React.useEffect(() => {
    const newWorkspaceData = workspaceDummyData.filter((x) => 
    x.groupName.toLowerCase().replace(' ','') .includes(searchText.toLowerCase().replace(' ',''))
    )
    searchText !== '' ? 
      setworkspaceData(newWorkspaceData) : 
      setworkspaceData(workspaceDummyData)
  },[searchText])

  React.useEffect(() => {
    const selectedWorkspace = workspaceDummyData.filter((x) => x.id === activeWorkspaceId)[0]
    updateSelectedWorkSpace(selectedWorkspace)
  },[activeWorkspaceId])

  const renderListItem = (item: WorkspaceObj) => {
    const {id, url, groupName, location} = item
    const isActiveTab = activeWorkspaceId === id
    const backgroundColor = isActiveTab ? '#282933' : 'transperent'
    const borderRightWidth = isActiveTab ? 2 : 0
    const borderRightColor = isActiveTab ? '#E85B49' : 'red'
    return (
      <TouchableOpacity 
        onPress={
          () => setActiveWorkspaceId(id)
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
            <View style={{display: 'flex', flexDirection: 'column'}}>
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
        All workspaces
      </Text>
      <View style={styles.textInputContainer}>
        <TextInput
          defaultValue={''}
          placeholder={'Search Workspace'}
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
          data={workspaceData ?? []}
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

export default Workspace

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