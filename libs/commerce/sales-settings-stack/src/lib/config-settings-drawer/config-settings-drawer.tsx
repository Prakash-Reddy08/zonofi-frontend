import { DrawerHeader, SelectDropDown } from '@zonofi/commerce-design-system';
import { Button, colors, fontConfig, Strings } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import Icon from 'react-native-easy-icon';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export interface ConfigSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedId: string;
  details: any;
  selectedTab: string;
}

export interface configSettings {
  buttonVarient: string;   
  settingName: string;
  settingValue: string;
  createDate: string;
  validTill: string;
  dropDownValues: string[];
  isEdit: boolean;
}

export const ConfigSettingsDrawer: React.FC<ConfigSettingsDrawerProps> = ({
  open,
  onClose,
  selectedId,
  details,
  selectedTab,
}) => {
  const options = ['Order', 'Promotions', 'Catalogue', 'Payment'];  
  const [module, setModule] = useState(options[1]);
  const [showModuleDropDown, setShowModuleDropDown] = useState(false)
  const scrollViewRef = useRef() as any;

  useEffect(() => {
    setConfigSettingsList(generateSettings())
  },[module])
 
  const generateSettings = () => {
    const j = 5
    let settingsList:configSettings[] = [] 
    for(let i=1; i < j; i++) {
       const count = `0${i}`
        settingsList = [...settingsList, {
          buttonVarient: `${module} Setting ${count}`,
          settingName: `Settings ${i}`,
          settingValue: 'Drop-Down',
          createDate: '20 sep 2022',
          validTill: '20 sep 2023',
          dropDownValues: ['option1', 'option2', 'option3'],
          isEdit: false,
        }]
    }
    return settingsList
  }
  const [configSettingsList, setConfigSettingsList] = useState<configSettings[]>(generateSettings())


  const renderButton = (text: string, onPress?: () => void, posMid = false) => {
    return (
      <TouchableOpacity

        style={[styles.button2, posMid && { marginHorizontal: '2%' }]}
        onPress={onPress}
      >
        <Text style={styles.buttonText2}>{text}</Text>
        <Icon name="plus" type={'antdesign'} color="#ffffff" size={20} />
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          onClose();
        }}
        direction="right"
        style={styles.drawer}
      >
        <TouchableOpacity
          onPress={() => {
            onClose();
          }}
          style={[styles.blur, { height: Dimensions.get('screen').height }]}
        />
        <DrawerHeader
          header={Strings.MANAGE_SETTINGS}
          subHeader={!_.isEmpty(selectedId) ? details[selectedTab] ?? '' : ''}
          onClose={onClose}
        />
        <View style={styles.container}>
          <View>
            <SelectDropDown
                data={options}
                label={'Select Module'}
                title={"Module"}
                labelStyle={{color: "#fff", paddingTop: 10}}
                iconStyle={styles.iconStyle}
                containerStyle={[styles.dropDownContainerStyle,{marginRight: 30}]}
                showDropdown={showModuleDropDown}
                setShowDropdown={setShowModuleDropDown}
                selectedValue={module}
                changeSelected={(v) => { 
                  setModule(v)
                  setShowModuleDropDown(false)
                }}
            />
            <View>
                <Text style={styles.moduleText}>{`Settings For ${module}`}</Text>
            </View>
          </View>
          <ScrollView 
            ref={scrollViewRef}
            showsVerticalScrollIndicator={true}
            style={{
                maxHeight: 160 * 4.2,
                height: 'auto',
                flexDirection: 'column'
            }}
            >
             {configSettingsList?.map((x: configSettings) => (
               <View>
                {x.isEdit ? (
                  <h1>dsjc</h1>
                )
                : (
                  <View>
                    {renderButton(x.buttonVarient)}
                  </View>
                )}
               </View>
             ))}
            </ScrollView>   
        </View>
        
        
        <View style={[styles.buttonCont,{marginTop: -50}]}>
          <Button
            variant={'plain'}
            text={'Add New Settings'}
            Icon={<Icon name="plus" type={'antdesign'} color="#50C9FF" size={20} />}
            onPress={() => {}}
            style={[styles.button, styles.button3]}
            textStyle={[styles.buttonText,{color: '#50C9FF', marginLeft: 6}]}
          />
        </View>
        <View style={styles.buttonCont}>
          <Button
            variant={'gradient'}
            text={'Save Changes'}
            onPress={() => {}}
            style={styles.button}
            gradientColors={Object.values(colors.blueGreenLinearGradient)}
            textStyle={styles.buttonText}
          />
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: '30%',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    paddingHorizontal: '3%',
    paddingVertical: '1%',
    justifyContent: 'space-between',
    height: '75%',
  },
  buttonCont: {
    paddingHorizontal: '2%',
    paddingVertical: '1%',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'blur(5px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 18,
    borderRadius: 6,
  },
  dropDownContainerStyle: {
    width: '100%',
    marginTop: 4,
  },
  iconStyle: {
    color: colors.white.color,
  },
  moduleText: {
    color: colors.manatee.color,
    ...fontConfig.default.medium,
    fontSize: 16,
    paddingHorizontal: 3,
  },
  button2: {
    width: '100%',
    backgroundColor: colors.darkGunmetal.primary,
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingHorzontal: '1.5%',
    height: 55,
    marginTop: 10,
    paddingVertical: '1.5%',
  },
  buttonText2: {
    fontSize: 14, 
    ...fontConfig.default.medium,
    color: '#FFFFFF',
    paddingLeft: 4,
  },
  button3: {
    backgroundColor: 'transperent',
    border: '1.4px dashed #50C9FF',
  }
});

export default ConfigSettingsDrawer;
