import React, { useEffect, useState, useContext } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomersListHeaderWeb } from './CustomerListHeader.web';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import {
  getHierarchyItems,
  getWorkspaceId,
  useAppSelector,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, LinearGradientCard, isWeb } from '@zonofi/shared';

const SelectHiearachy = () => {
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const linkTo = useLinkTo();
  const [hiearachyId, setHiearachyId] = useState();
  const [isLoading, setLoading] = useState(false);
  const route = useRoute() as any;
  const inviteId = route?.params?.id;
  const senderWorkspaceId = route?.params?.senderWorkspaceId;
  const teamMemberPage = route?.params?.teammember ? 'team member' : 'customer';
  const from = route?.params?.from;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const hierarchyList = getHierarchyItems();
  const navigation = useNavigation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    getHierarchyList({ workspaceId: workspaceId });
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
              { color: theme.text.primary, textAlign: 'center', marginTop: 10 },
            ]}
          >
            {HeadText}
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            { color: theme.input.label, textAlign: 'center', marginTop: 15 },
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
                {isLoading ? 'Adding...' : 'Select Hierarchy'}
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
                Select Hierarchy
              </Text>
            </Button>
          </View>
        )}
      </View>
    ) : (
      <View>
        {id ? (
          <LinearGradient
            colors={['#4481B4', '#22415A']}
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
                        backgroundColor: theme.enableEdit
                          ? colors.bgColorsList[index % 7]
                          : theme.linearGradient.secondary,
                        borderColor: theme.enableEdit
                          ? colors.borderColorsList[index % 7]
                          : theme.input.border,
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
                        color: theme.text.primary,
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
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <CustomersListHeaderWeb
        title={'Select a Hierarchy'}
        goBack={() => navigation.goBack()}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '89%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 25,
        }}
      >
        {renderHiearachyGroupSelect(hierarchyList)}
      </LinearGradientCard>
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

export default SelectHiearachy;
