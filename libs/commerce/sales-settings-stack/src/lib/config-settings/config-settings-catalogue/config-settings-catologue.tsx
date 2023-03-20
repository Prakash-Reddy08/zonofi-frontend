import {Text, StyleSheet, View, Image, ScrollView } from 'react-native'
import React, {useRef, useState} from 'react'
import { fontConfig, isWeb } from '@zonofi/shared'
import LinearGradient from 'react-native-linear-gradient';
import { FloatingTextInput, SelectDropDown } from '@zonofi/commerce-design-system';
import {useTheme,Button} from 'react-native-paper';

const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = isWebPlatform ? 20 : 16;

interface ConfigSettingsCatalogueProps {
  catalogueListItemObj: any,
  selectedTab: string,
}

export const ConfigSettingsCatalogue: React.FC<ConfigSettingsCatalogueProps> = ({
  catalogueListItemObj,
  selectedTab,
}) => {
  const [minimumCatalogueQuantity, setMinimumCatalogueQuantity] = useState('')
  const [setting2, setSetting2] = useState('')
  const [setting3, setSetting3] = useState('')
  const [setting4, setSetting4] = useState('')
  const [setting5, setSetting5] = useState('')
  const [setting6, setSetting6] = useState('')
  const [dropDown1Shown, setDropDown1Shown] = useState(false)
  const [dropDown2Shown, setDropDown2Shown] = useState(false)
  const [dropDown3Shown, setDropDown3Shown] = useState(false)
  const [dropDown4Shown, setDropDown4Shown] = useState(false)
  const [isSaveActive, setIsSaveActive] = useState(false)

  const options = ['option1', 'option2', 'option3'];
  const theme = useTheme() as any;
  const scrollViewRef = useRef() as any;
  const { colors, fonts, fontSize} = theme;
  const renderCustomerHeader = () => {
    const {url, name, groupName} = catalogueListItemObj
    return (
      <View
        style={{
          flexDirection: 'row', 
          width: '100%',
          height: 61,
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
                fontSize: 19,
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}
            >
              {name}
            </Text>
            <Text style={{
              color: "#ffffff", 
              fontSize: 15,
              fontFamily: fontConfig.default.circularStdBold.fontFamily,
              fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}>
                {groupName}
            </Text>
        </View>
    </View >
    )
  }

  const renderCustomerGroupsHeader = () => {
    const {url, groupName, totalMembers} = catalogueListItemObj
    return (
      <View
        style={{
          flexDirection: 'row', 
          width: '100%',
          height: 61,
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
                fontSize: 20,
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}
            >
              {groupName}
            </Text>
            <Text style={{
              color: "#ffffff", 
              fontSize: 16,
              fontFamily: fontConfig.default.circularStdBold.fontFamily,
              fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}>
                {totalMembers}{' '}Members
            </Text>
        </View>
    </View>
    )
  }

  const renderDivisonHeader = () => {
    const {url, groupName} = catalogueListItemObj
    return (
      <View
        style={{
          flexDirection: 'row', 
          width: '100%',
          height: 61,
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
                fontSize: 20,
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}
            >
              {groupName}
            </Text>
            <Text style={{
              color: "#ffffff", 
              fontSize: 16,
              fontFamily: fontConfig.default.circularStdBold.fontFamily,
              fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}>
                {120}{' '}Members
            </Text>
        </View>
    </View>
    )
  }

  const renderWorkspaceHeader = () => {
    const {url, groupName} = catalogueListItemObj
    return (
      <View
        style={{
          flexDirection: 'row', 
          width: '100%',
          height: 61,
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
                fontSize: 20,
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}
            >
              {groupName}
            </Text>
            <Text style={{
              color: "#ffffff", 
              fontSize: 16,
              fontFamily: fontConfig.default.circularStdBold.fontFamily,
              fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}>
                {120}{' '}Members
            </Text>
        </View>
    </View>
    )
  }

  const renderHeader = () => {
    switch (selectedTab) {
      case 'workspace':
        return renderWorkspaceHeader()
      case 'divison':
        return renderDivisonHeader()
      case 'customersGroups':
        return renderCustomerGroupsHeader()    
        case 'customers':
          return renderCustomerHeader()    
      default:
          return null  
    }
  }

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#49CCA0', '#00AA70']
      : ['#999', '#999'];
    return (
        <LinearGradient
          colors={gradientColor}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={{
            marginBottom: 30,
            width: 360,
          }}
        >
          <Button
            uppercase={false}
            style={[styles.button]}
            disabled={!isSaveActive}
            onPress={()=> {}}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p3,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Save Changes
            </Text>
          </Button>
        </LinearGradient>
    );
  };

  return (
    <LinearGradient
      colors={['#000000','#21222B']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 1.0 }} 
      style={styles.container}
    >
      {renderHeader()}
      <div style={{ border: '0.2px solid #292933', marginTop: 10, width: '100%' }} />
      <ScrollView
        ref={scrollViewRef}
        onContentSizeChange={() =>
          scrollViewRef?.current?.scrollToEnd({ animated: true })
        }
        style={{
          maxHeight: 160 * 4.2,
          height: '80vw',
          padding: 24,
          flexDirection: 'column'
        }}
      >  
        <View style={styles.inputContainerSubView}>
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyleSmall, 
              theme.fonts.regular,
              {marginRight: 30}
            ]}
            placeholderTextstyle={[theme.fonts.regular]}
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
            ]}
            label={"Minimum Catalogue Quantity"}
            title={"Enter Minimum Catalogue Quantity"}
            value={minimumCatalogueQuantity}
            onChangeText={setMinimumCatalogueQuantity}
          />
          <SelectDropDown
            data={options}
            title={"Enter Setting 02"}
            label={"Setting 02"}
            containerStyle={styles.dropDownContainerStyle}
            showDropdown={dropDown1Shown}
            setShowDropdown={setDropDown1Shown}
            selectedValue={setting2}
            changeSelected={(v) => { 
              setSetting2(v)
              setDropDown1Shown(false)
            }}
            onOpen={() => {}}
          />
        </View>
        <View style={styles.inputContainerSubView}>
          <SelectDropDown
            data={options}
            title={"Enter Setting 03"}
            label={"Setting 03"}
            containerStyle={[styles.dropDownContainerStyle,{marginRight: 30}]}
            showDropdown={dropDown2Shown}
            setShowDropdown={setDropDown2Shown}
            selectedValue={setting3}
            changeSelected={(v) => { 
              setSetting3(v)
              setDropDown2Shown(false)
            }}
          />
          <FloatingTextInput
            containerStyle={[styles.inputContainerStyleSmall, theme.fonts.regular]}
            placeholderTextstyle={[theme.fonts.regular]}
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
            ]}
            label={"Setting 04"}
            title={"Enter Setting 04"}
            value={setting4}
            onChangeText={setSetting4}
          />
        </View>
        <View style={styles.inputContainerSubView}>
          <SelectDropDown
            data={options}
            containerStyle={[styles.dropDownContainerStyle, {marginRight: 30}]}
            title={"Enter Setting 05"}
            label={"Setting 05"}
            showDropdown={dropDown3Shown}
            setShowDropdown={setDropDown3Shown}
            selectedValue={setting5}
            changeSelected={(v) => { 
              setSetting5(v)
              setDropDown3Shown(false)
            }}
          />
          <SelectDropDown
            data={options}
            title={"Enter Setting 06"}
            containerStyle={styles.dropDownContainerStyle}
            label={"Setting 06"}
            showDropdown={dropDown4Shown}
            setShowDropdown={setDropDown4Shown}
            selectedValue={setting6}
            changeSelected={(v) => { 
              setSetting6(v)
              setDropDown4Shown(false)
            }}
          />
        </View>
        {renderButton()}
      </ScrollView>
    </LinearGradient>
  )
}

export default ConfigSettingsCatalogue

const styles = StyleSheet.create({
  container: {
    height: '100%',
    padding: 22,
    display: 'flex',
    width: '85%',
    position: 'absolute',
    top: 70,
    left: 320,
    flexDirection: 'column',
  },
  inputContainerSubView: {
    display: "flex",
    flexDirection: 'row',
    flexWrap: "wrap",
  },
  inputContainerStyleSmall: {
    borderColor: '#34353e',
    borderWidth: 1,
    borderRadius: 6,
    height: 65,
    paddingTop: 15,
    marginTop: 16,
    width: 364,
  },
  textInputStyle: {
    fontSize: TEXT_INPUT_SIZE,
  },
  dropDownContainerStyle: {
    width: 364,
    marginTop: 4,
  },
  button: {
    maxWidth: 360,
    width: '80%',
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
    alignSelf: 'center'
  },
})