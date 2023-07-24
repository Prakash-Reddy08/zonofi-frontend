import React, { useContext, useEffect, useState } from 'react';
import { Text, View, Keyboard, ScrollView } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import Header from '../header';
import _isEmpty from 'lodash/isEmpty';
import HierarchySegmentationLevel from './HierarchySegmentationLevel';
import HierarchyTextInput from './HierarchyTextInput';
import {
  getWorkspace,
  useAppSelector,
  useCreateHierarchyMutation,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  LinearGradientCard,
  isWeb,
  PHARMA_CUSTOMER_ROUTES,
} from '@zonofi/shared';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';

const HierarchySegmentationContainer = () => {
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const workspaceData = useAppSelector(getWorkspace);
  const [createHierarchy, createResponse] = useCreateHierarchyMutation();
  const [entities, setEntities] = useState(new Map());
  const [data, setData] = useState({});
  const [text, setText] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const [editText, setEditText] = useState('');
  const [showButton, setShowButton] = useState(true);
  // const route = useRoute();
  // const navigation = useNavigation();
  const [getHierarchyList, hierarchyList] = useLazyGetHierarchyListQuery();
  // const linkTo = useLinkTo();
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', onKeyboardDidShow);
    Keyboard.addListener('keyboardDidHide', onKeyboardDidHide);
    return () => {
      //@ts-ignore
      Keyboard.removeListener('keyboardDidShow', onKeyboardDidShow);
      //@ts-ignore
      Keyboard.removeListener('keyboardDidHide', onKeyboardDidHide);
    };
  }, []);

  const onKeyboardDidShow = () => {
    setShowButton(false);
  };

  const onKeyboardDidHide = () => {
    setShowButton(true);
  };

  const onAddGroup = (level) => {
    let entityMap = new Map(entities);
    let obj = {
      level: level,
      name: text,
    };
    entityMap.set(`${level}`, obj);
    setEntities(entityMap);
    setShowTextInput(false);
    buildEntityMapData(entityMap);
    setText('');
  };
  const onModifyText = (item) => {
    let modifiedEntityMap = new Map(entities);
    let obj = {
      ...item,
      name: editText !== '' ? editText : item.name,
      isEditable: false,
      isFocused: true,
    };
    modifiedEntityMap.set(`${item.level}`, obj);
    setEntities(modifiedEntityMap);
    setShowTextInput(false);
    buildEntityMapData(modifiedEntityMap);
    setEditText('');
  };
  const onEdit = (item) => {
    let modifiedEntityMap = new Map(entities);
    let modifiedObj = {};
    let modifiedArray = [];
    //@ts-ignore
    Array.from(entities.values()).filter((obj) => {
      if (obj.isEditable) {
        modifiedObj = {
          ...obj,
          isEditable: false,
          isFocused: false,
        };
        return modifiedArray.push(modifiedObj);
      } else if (obj.level === item.level) {
        modifiedObj = {
          ...item,
          isEditable: true,
          isFocused: false,
        };
        return modifiedArray.push(modifiedObj);
      }
    });
    modifiedArray.map((i) => {
      return modifiedEntityMap.set(`${i.level}`, i);
    });
    modifiedEntityMap.set(`${item.level}`, modifiedObj);
    setEntities(modifiedEntityMap);
    buildTreeData(Array.from(modifiedEntityMap.values()));
  };
  const onSelectLevel = (item) => {
    let modifiedEntityMap = new Map(entities);
    let modifiedObj = {};
    let modifiedArray = [];
    //@ts-ignore
    Array.from(entities.values()).filter((obj) => {
      if (obj.isFocused) {
        modifiedObj = {
          ...obj,
          isFocused: false,
          isEditable: false,
        };
        return modifiedArray.push(modifiedObj);
      } else if (obj.isEditable) {
        modifiedObj = {
          ...obj,
          isFocused: false,
          isEditable: false,
        };
        return modifiedArray.push(modifiedObj);
      } else if (obj.level === item.level) {
        modifiedObj = {
          ...item,
          isEditable: false,
          isFocused: true,
        };
        return modifiedArray.push(modifiedObj);
      }
    });
    modifiedArray.map((i) => {
      return modifiedEntityMap.set(`${i.level}`, i);
    });
    setEntities(modifiedEntityMap);
    if (modifiedEntityMap.size > 3) {
      onMultiSelectLevel(item, modifiedEntityMap);
    } else {
      buildTreeData(Array.from(modifiedEntityMap.values()));
    }
  };
  const onMultiSelectLevel = (item, entityMap) => {
    let selectedLevel = item.level;
    if (selectedLevel === 1) {
      let entitiesClub2;
      let arr2 = entityMap.get('2').entitiesClub;
      let arr3 = entityMap.get('3').entitiesClub;
      if (item.entitiesClub.length > 1) {
        let arr1 = [...item.entitiesClub];
        arr1.splice(0, 1);
        entitiesClub2 = [...arr1, ...arr2];
      } else {
        entitiesClub2 = arr2;
      }
      buildEntities([item.entitiesClub[0]], entitiesClub2, arr3, entityMap);
    } else if (selectedLevel === 2) {
      let entitiesClub3;
      let arr1 = entityMap.get('1').entitiesClub;
      let arr3 = entityMap.get('3').entitiesClub;
      if (item.entitiesClub.length > 1) {
        let arr2 = [...item.entitiesClub];
        arr2.splice(0, 1);
        entitiesClub3 = [...arr2, ...arr3];
      } else {
        entitiesClub3 = arr3;
      }
      buildEntities(arr1, [item.entitiesClub[0]], entitiesClub3, entityMap);
    } else if (selectedLevel === entityMap.get('3').entitiesClub[0]) {
      let entitiesClub1;
      let entitiesClub2;
      let entitiesClub3;
      let arr2 = entityMap.get('2').entitiesClub;
      let arr1 = entityMap.get('1').entitiesClub;
      let arr3 = entityMap.get('3').entitiesClub;
      if (entityMap.get('3').entitiesClub.length > 1) {
        entitiesClub1 = [...arr1, ...arr2];
        entitiesClub3 = [...arr3];
        entitiesClub3.splice(0, 1);
        entitiesClub2 = [item.entitiesClub[0]];
      } else {
        entitiesClub1 = arr1;
        entitiesClub2 = [...arr2];
        entitiesClub3 = entityMap.get('3').entitiesClub;
      }
      buildEntities(entitiesClub1, entitiesClub2, entitiesClub3, entityMap);
    }
  };
  const onAddSubLevel = () => {
    setShowTextInput(true);
  };
  const buildEntityMapData = (entityMap) => {
    let modifiedEntityMap = new Map(entityMap);
    let arr = Array.from(modifiedEntityMap.values()).map((item: any, index) => {
      if (modifiedEntityMap.size === index + 1) {
        return {
          isFocused: true,
          isEditable: false,
          entitiesClub: [item.level],
          ...item,
        };
      } else {
        return {
          ...item,
          isFocused: false,
          isEditable: false,
          entitiesClub: [item.level],
        };
      }
    });
    arr.map((item) => {
      return modifiedEntityMap.set(`${item.level}`, item);
    });
    setEntities(modifiedEntityMap);
    if (modifiedEntityMap.size > 3) {
      if (modifiedEntityMap.size === 4) {
        buildEntities([1, 2], [3], [4], modifiedEntityMap);
      } else if (modifiedEntityMap.size === 5) {
        buildEntities([1, 2], [3, 4], [5], modifiedEntityMap);
      } else if (modifiedEntityMap.size === 6) {
        buildEntities([1, 2, 3], [4, 5], [6], modifiedEntityMap);
      } else if (modifiedEntityMap.size === 7) {
        buildEntities([1, 2, 3], [4, 5, 6], [7], modifiedEntityMap);
      }
    } else {
      buildTreeData(arr);
    }
  };
  const buildEntities = (
    entitiesClub1,
    entitiesClub2,
    entitiesClub3,
    modifiedEntityMap
  ) => {
    let arr = Array.from(modifiedEntityMap.values()).map((item: any) => {
      if (item.level === 1) {
        return {
          ...item,
          entitiesClub: entitiesClub1,
        };
      } else if (item.level === 2) {
        return {
          ...item,
          entitiesClub: entitiesClub2,
        };
      } else if (item.level === 3) {
        return {
          ...item,
          entitiesClub: entitiesClub3,
        };
      } else {
        return {
          ...item,
          entitiesClub: [item.level],
        };
      }
    });
    arr.map((item) => {
      return modifiedEntityMap.set(`${item.level}`, item);
    });
    setEntities(modifiedEntityMap);
    buildTreeData(arr);
  };
  const buildTreeData = (arr) => {
    // let arr = Array.from(entityMap.values());
    let level;
    let nodeData;
    let tempArray: any = arr.map((obj: any) => {
      return { ...obj };
    });
    tempArray.forEach((group) => {
      if (group?.level < 4) {
        if (group?.level === 1) {
          nodeData = group;
          level = nodeData?.level;
          return;
        }
        let index = tempArray.findIndex((g) => g?.level === level);
        let childGroup = tempArray[index];
        level = childGroup?.level + 1;
        childGroup.dimension = [...(childGroup?.dimension || []), group][0];
      }
    });
    setData(nodeData);
  };
  const onSave = () => {
    let level;
    let treeNodeData;
    let array = Array.from(entities.values()).map((obj: any) => {
      return {
        name: obj.name,
        level: obj.level,
      };
    });
    array.forEach((group) => {
      if (group?.level === 1) {
        treeNodeData = group;
        level = treeNodeData?.level;
        return;
      }
      let index = array.findIndex((g) => g?.level === level);
      let childGroup: any = array[index];
      level = childGroup?.level + 1;
      childGroup.dimensions = [...(childGroup?.dimensions || []), group][0];
    });
    onCreateHierarchy(treeNodeData);
  };
  const onCreateHierarchy = async (treeNodeData) => {
    let finalTreeNode = {
      //@ts-ignore
      name: name,
      dimensions: treeNodeData,
    };
    await createHierarchy({
      workspaceId: workspaceData.id,
      hierarchyObj: finalTreeNode,
    });
  };

  useEffect(() => {
    if (createResponse.isSuccess && createResponse.data) {
      getHierarchyList({ workspaceId: workspaceData.id });
    }
  }, [createResponse]);

  useEffect(() => {
    if (hierarchyList.isSuccess && hierarchyList.data) {
      if (isWeb()) {
        navigate(PHARMA_CUSTOMER_ROUTES.HIERARCHY_LIST);
        // linkTo('/admin/hierarchy/list');
      } else {
        //@ts-ignore
        navigate(PHARMA_CUSTOMER_ROUTES.HIERARCHY_LIST);
      }
    }
  }, [hierarchyList]);
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name');

  return (
    <View style={{ flex: 1 }}>
      <Header
        //@ts-ignore
        title={name}
        goBack={() => navigate(-1)}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '92%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 20,
        }}
      >
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={{ marginTop: showButton ? 60 : 30, marginBottom: 20 }}>
            <View
              style={{
                alignSelf: 'center',
                width: '50%',
                alignItems: 'center',
              }}
            >
              <Icon
                type="ionicon"
                name="layers-outline"
                size={50}
                color={theme.text.secondary}
              />
              <Text
                style={[
                  fonts.regular,
                  fontSize.p2,
                  {
                    color: theme?.enableEdit ? colors.white : theme.input.label,
                    textAlign: 'center',
                    marginTop: 10,
                  },
                ]}
              >
                Add multiple levels to the hierarchy to segment customer as per
                your business needs
              </Text>
            </View>
          </View>
          <View
            style={{
              borderColor: theme.input.border,
              borderWidth: 1,
              marginHorizontal: 15,
              borderRadius: 6,
            }}
          >
            {!_isEmpty(data) ? (
              <HierarchySegmentationLevel
                node={data}
                onAddSubLevel={onAddSubLevel}
                showTextInput={showTextInput}
                text={text}
                setText={setText}
                onEnter={onAddGroup}
                onEdit={onEdit}
                editText={editText}
                onSelectLevel={onSelectLevel}
                entities={entities}
                setEditText={setEditText}
                onModifyText={onModifyText}
              />
            ) : (
              <View
                style={[
                  styles.innerView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#1f1b2a'
                      : theme.linearGradient.secondary,
                  },
                ]}
              >
                <HierarchyTextInput
                  text={text}
                  setText={setText}
                  onEnter={onAddGroup}
                  level={1}
                />
              </View>
            )}
          </View>
        </ScrollView>
        {showButton && (
          <View>
            {entities.size ? (
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={styles.linearGradient}
              >
                <Button
                  uppercase={false}
                  style={[styles.loginButton]}
                  onPress={onSave}
                >
                  <Text
                    style={[
                      fonts.semiBold,
                      fontSize.p2,
                      {
                        color: colors.white,
                        letterSpacing: 0,
                        paddingRight: 10,
                      },
                    ]}
                  >
                    Save and Continue
                  </Text>
                </Button>
              </LinearGradient>
            ) : (
              <View style={styles.linearGradient}>
                <Button
                  uppercase={false}
                  disabled
                  style={[styles.loginButton, { backgroundColor: 'grey' }]}
                >
                  <Text
                    style={[
                      fonts.semiBold,
                      fontSize.p2,
                      { color: colors.white, letterSpacing: 0 },
                    ]}
                  >
                    Create and Continue
                  </Text>
                </Button>
              </View>
            )}
          </View>
        )}
      </LinearGradientCard>
    </View>
  );
};
const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  innerView: {
    // width: '330rem',
    // height: '150rem',
    // backgroundColor: '#1f1b2a',
    borderRadius: '6rem',
    // alignSelf: 'center',
    // paddingHorizontal: '15rem',
    // marginTop: 15,
    justifyContent: 'center',
  },
});

export default HierarchySegmentationContainer;
