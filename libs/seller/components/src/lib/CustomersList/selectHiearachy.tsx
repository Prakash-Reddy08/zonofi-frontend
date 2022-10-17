import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme, Button } from 'react-native-paper';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomersListHeaderWeb } from './CustomerListHeader.web';
import { isWeb } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';
import { hierarchyOperations, userOperations } from '@zonofi/seller-store';

const SelectHiearachy = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const { workspaceId } = props;
  const [hiearachyId, setHiearachyId] = useState();
  const [isLoading, setLoading] = useState(false);

  const inviteId = props?.route?.params?.id;
  const senderWorkspaceId = props?.route?.params?.senderWorkspaceId;
  const teamMemberPage = props?.route?.params?.teammember
    ? 'team member'
    : 'customer';
  const from = props?.route?.params?.from;

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    props.getHierarchyList({ workspaceId: workspaceId });
  };

  const secondaryHeader = (HeadText, subText) => {
    return (
      <>
        <View
          style={{
            marginVertical: 30,
            alignSelf: 'center',
            width: '90%',
            alignItems: 'center',
          }}
        >
          <Icon type="ionicon" name="layers-outline" size={50} color="#fff" />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: '#dee6e9', textAlign: 'center', marginTop: 10 },
            ]}
          >
            {HeadText}
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            { color: '#dee6e9', textAlign: 'center', marginTop: 15 },
          ]}
        >
          {subText}
        </Text>
      </>
    );
  };

  const onAddGroup = async (id) => {
    linkTo(
      `/admin/invites/addCustomerGroups?teammember=${teamMemberPage}&id=${inviteId}&senderWorkspaceId=${senderWorkspaceId}&workspaceId=${workspaceId}&hiearachyId=${id}${
        from ? '&from=' + from : ''
      }`
    );
  };

  const addButton = (id) => {
    return isWeb() ? (
      <View>
        {id ? (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradientweb}
          >
            <Button
              uppercase={false}
              style={[styles.loginButton]}
              onPress={() => onAddGroup(id)}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                {isLoading ? 'Adding...' : 'Select Hiearachy'}
              </Text>
            </Button>
          </LinearGradient>
        ) : (
          <View style={styles.linearGradientweb}>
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
                Select Hiearachy
              </Text>
            </Button>
          </View>
        )}
      </View>
    ) : (
      <View>
        {id ? (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.loginButton]}
              onPress={() => onAddGroup(id)}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                {isLoading ? 'Adding...' : 'Select Hiearachy'}
              </Text>
            </Button>
          </LinearGradient>
        ) : (
          ///web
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
                Select Hiearachy
              </Text>
            </Button>
          </View>
        )}
      </View>
    );
  };

  const renderHiearachyGroupSelect = (hiearachyList) => {
    return (
      <>
        <ScrollView style={styles.container}>
          <View style={{ paddingVertical: 15 }}>
            {secondaryHeader(
              `You can add ${teamMemberPage} in a specific level of a hierarchy group`,
              `Choose which hierarchy you want to select for adding the ${teamMemberPage}`
            )}

            {hiearachyList?.map((el, index) => (
              <View
                style={[
                  styles.subScrollcontainer,
                  isWeb()
                    ? {
                        backgroundColor: colors.bgColorsList[index % 7],
                        borderColor: colors.borderColorsList[index % 7],
                        width: '54%',
                        margin: 'auto',
                        marginTop: '1%',
                      }
                    : {
                        backgroundColor: colors.bgColorsList[index % 7],
                        borderColor: colors.borderColorsList[index % 7],
                      },
                ]}
              >
                <TouchableOpacity
                  key={index}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                  onPress={() => {
                    setHiearachyId(el.id);
                  }}
                >
                  <Text
                    style={[
                      fontSize.p1,
                      fonts.regular,
                      {
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: colors.white,
                      },
                    ]}
                  >
                    {el?.name}
                  </Text>

                  <View
                    style={[
                      styles.radioIconStyle,
                      styles.marginLeftStyle,
                      el.id === hiearachyId
                        ? { backgroundColor: '#00c17f' }
                        : { borderWidth: 1.5, borderColor: '#34353e' },
                    ]}
                  >
                    {el.id === hiearachyId && (
                      <Icon
                        type="ionicon"
                        name="checkmark"
                        style={styles.ionIconStyle}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>

        {addButton(hiearachyId)}
      </>
    );
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <CustomersListHeaderWeb
        title={'Select a hiearachy'}
        goBack={() => props.navigation.goBack()}
      />
      {renderHiearachyGroupSelect(props.hierarchyList)}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  subScrollcontainer: {
    paddingHorizontal: '13.5rem',
    paddingVertical: '12rem',
    borderRadius: '6rem',
    borderWidth: '1rem',
    marginVertical: '10rem',
  },
  ionIconStyle: {
    color: '#fff',
    fontSize: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marginLeftStyle: { marginLeft: -60 },
  radioIconStyle: {
    height: '36rem',
    width: '36rem',
    borderRadius: '18rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subItemStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '10rem',
    marginVertical: '10rem',
    alignItems: 'center',
    paddingHorizontal: '13rem',
    borderRadius: '6rem',
  },
  container: {
    paddingHorizontal: '24rem',
    flex: 1,
    marginBottom: '90rem',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  linearGradientweb: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    width: '52.5%',
    left: '22%',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({}, props) => {
  let user = userOperations.getUser();

  return {
    workspaceId: user?.workspaceId,
    hierarchyList: hierarchyOperations.getHierarchyItems(),
  };
};

const mapDispatchToProps = {
  getHierarchyList: hierarchyOperations.getHierarchyList,
};

export default connect(mapStateToProps, mapDispatchToProps)(SelectHiearachy);
