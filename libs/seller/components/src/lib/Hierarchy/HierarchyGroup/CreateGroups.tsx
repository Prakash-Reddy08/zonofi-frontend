import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect } from 'react-redux';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  getWorkspaceId,
  useAppSelector,
  useCreateGroupHierarchyMutation,
} from '@zonofi/seller-rtk-store';

// removed seller store

// import {
//   hierarchyOperations,
//   userOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import Header from '../header';
import _ from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  fontConfig,
  ALL_ROUTES_VARIABLES,
  textInputValidate,
} from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';

const CreateGroups = (props) => {
  const [post, response] = useCreateGroupHierarchyMutation();

  const theme2 = useTheme() as any;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const { workspaceData, createGroupsForHierarchy, route } = props;
  const { route } = props;
  const [data, setData] = useState(new Map());
  const workspaceId = useAppSelector(getWorkspaceId);

  const id = searchParams.get('id');
  const name = searchParams.get('name');
  const parentGroupId = searchParams.get('parentGroupId');

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    const newData = new Map(data);
    const array = newData.size ? Array.from(newData.values()) : [1, 2, 3];
    array.map((group, index) => {
      const obj = {
        name: group?.name ? group?.name : null,
      };
      newData.set(`${index + 1}`, obj);
    });
    setData(newData);
  };

  const onChangeText = (text, index) => {
    const newData = new Map(data);
    const obj = {
      name: text?.length ? text : null,
    };
    newData.set(`${index}`, obj);
    setData(newData);
  };

  const onClearTextInput = (index) => {
    const newData = new Map(data);
    const obj = {
      name: null,
    };
    newData.set(`${index}`, obj);
    setData(newData);
  };

  const onAddGroup = () => {
    const newData = new Map(data);
    const newGroup = [...Array.from(newData.values())];
    newGroup.push(newData.size + 1);
    newGroup.map((group, index) => {
      const obj = {
        name: group?.name ? group?.name : null,
      };
      newData.set(`${index + 1}`, obj);
    });
    setData(newData);
  };

  const onSave = async () => {
    const obj: any = {
      groupsHierarchyDimensionsId: id,
      groups: Array.from(data.values()).filter((item) => {
        if (item?.name) {
          return item;
        }
      }),
    };

    if (parentGroupId !== 'undefined') {
      obj.parentGroupId = parentGroupId;
    }
    // const response = await createGroupsForHierarchy({
    //   workspaceId: workspaceData.id,
    //   hierarchyObj: obj,
    // });

    // linkTo(`/admin/hierarchy/group?groupId=${response?.data[0].id}`);
    // props.navigation.goBack();

    const response = await post({
      workspaceId: workspaceId,
      createGroupHierarchy: obj,
    }).unwrap();

    if (!_.isEmpty(response)) {
      navigate(ALL_ROUTES_VARIABLES.HIERARCHY_GROUP(response[0].id));
    }
  };

  const finalGroupsData = Array.from(data.values()).filter((item) => {
    if (item?.name) {
      return item;
    }
  });

  return (
    <View style={{ flex: 1 }}>
      <Header title={name} goBack={() => navigate(-1)} />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '92%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
        }}
      >
        {/* <Text
          style={[
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              paddingTop: 20,
              paddingLeft: 20,
              paddingBottom: 10
            },
          ]}
        >
         {name}
        </Text> */}
        <ScrollView
          style={{ marginBottom: 100 }}
          keyboardShouldPersistTaps={'handled'}
        >
          <View style={{ marginTop: 22, justifyContent: 'center' }}>
            {Array.from(data.values()).map((group, index) => {
              return (
                <View
                  style={[
                    styles.textInputView,
                    { borderColor: theme.input.border },
                  ]}
                  key={index}
                >
                  <TextInput
                    maxLength={60}
                    placeholderTextColor={theme.input.placeHolder}
                    placeholder={`Enter a name for ${name} ${index + 1}`}
                    style={[
                      fonts.regular,
                      fontSize.p2,
                      fontConfig.default.segoeRegular,
                      {
                        color: theme.text.primary,
                        paddingLeft: 15,
                        width: '88%',
                      },
                    ]}
                    value={group?.name ?? ''}
                    onChangeText={(text) => {
                      if (textInputValidate(text).success) {
                        onChangeText(text, index + 1);
                      }
                    }}
                  />
                  {group?.name && (
                    <TouchableOpacity
                      style={styles.crossIcon}
                      onPress={() => onClearTextInput(index + 1)}
                    >
                      <Icon
                        type="evilicon"
                        name="close"
                        size={25}
                        color={theme.text.primary}
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>

          <TouchableOpacity style={styles.button} onPress={onAddGroup}>
            <Icon
              type="ionicon"
              name="add"
              color="#6c46a8"
              style={styles.addIcon}
            />
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                {
                  color: '#6c46a8',
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                },
              ]}
            >
              {`Add ${name}`}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradientCard>
      {finalGroupsData?.length ? (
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
                { color: colors.white, letterSpacing: 0, paddingRight: 10 },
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
  );
};

const styles = EStyleSheet.create({
  textInputView: {
    marginHorizontal: '29rem',
    height: '70rem',
    borderRadius: '6rem',
    // borderColor: '#34353e',
    borderWidth: 2,
    marginVertical: '6rem',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderColor: '#6c46a8',
    height: '45rem',
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'dashed',
    marginHorizontal: '29rem',
    marginTop: '14rem',
  },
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
  crossIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#34353e',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  addIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '18rem',
    paddingTop: '2rem',
    paddingRight: '2rem',
  },
});

const mapStateToProps = () => {
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // return {
  //   workspaceData,
  // };
};

const mapDispatchToProps = {
  // createGroupsForHierarchy: hierarchyOperations.createGroupsForHierarchy,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateGroups);
