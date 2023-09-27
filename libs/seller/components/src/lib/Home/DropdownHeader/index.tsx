import React, { MutableRefObject, Ref, useContext, useEffect } from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  dispatch,
  SelectedPrincipal,
  updateSelectedPrincipal,
  useLazyListCartQuery,
  updatePrincipalWorkspaceDetails,
  getUserData,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';
import CustomAvatar from '../../CustomAvatar';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  ThemeContext,
  imageTitle,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { CartButton } from '@zonofi/seller-design-system';
import { useLinkTo } from '@react-navigation/native';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';

interface DropdownHeaderProps {
  linkedWorkSpaces?: any[];
  selectedLinkedWorkSpace: SelectedPrincipal;
  disableDropDown?: boolean;
  customerName?: string;
  tourRefPrincipal?: MutableRefObject<any>;
  tourRefCart?: MutableRefObject<any>;
}
const DropdownHeader: React.FC<DropdownHeaderProps> = ({
  linkedWorkSpaces,
  selectedLinkedWorkSpace,
  disableDropDown,
  customerName,
  tourRefPrincipal,
  tourRefCart,
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const handlePress = () => setShowDropdown(!showDropdown);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListCartQuery();
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';

  useEffect(() => {
    if (!_.isEmpty(selectedPrincipal.inviteId)) {
      fetch({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          customerId: selectedPrincipal.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [selectedPrincipal]);

  const linkTo = useLinkTo();
  const navigate = useNavigate();
  const selectedPrincialName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  return (
    <View style={styles.root}>
      <View
        style={[
          {
            backgroundColor: theme.dropDown.background,
          },
          styles.container,
        ]}
      >
        <View style={styles.accordian}>
          <Pressable
            style={styles.dropDownContainer}
            disabled={disableDropDown}
            onPress={() => {
              handlePress();
            }}
          >
            <View
              style={[
                styles.title,
                {
                  paddingVertical: 4,
                  paddingHorizontal: 10,
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: 'transparent',
                  ...(showDropdown
                    ? {
                        backgroundColor: '#4481B41F',
                        borderColor: '#4481B480',
                      }
                    : {}),
                },
              ]}
              ref={tourRefPrincipal}
            >
              <CustomAvatar
                style={styles.avatar}
                userName={
                  disableDropDown
                    ? customerName
                    : selectedLinkedWorkSpace?.spaceName
                }
                source={''}
                title={imageTitle(
                  disableDropDown
                    ? customerName
                    : selectedLinkedWorkSpace?.spaceName,
                  1
                )}
              />
              <Text
                style={[styles.selectedText, { color: theme.text.secondary }]}
              >
                {disableDropDown
                  ? customerName
                  : selectedLinkedWorkSpace?.spaceName}
              </Text>

              {!disableDropDown && (
                <img src={SVGS.DropdownIcon} height={10} width={17} alt="" />
              )}
            </View>
          </Pressable>
          {/* {!isCfa ? (
            <CartButton
              navigateToUploadOrderFilePath={() =>
                selectedPrincialName &&
                navigate(
                  CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.method(
                    selectedPrincialName
                  )
                )
              }
              navigateToSearchAndOrderPath={() =>
                selectedPrincialName &&
                navigate(
                  CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
                    selectedPrincialName
                  )
                )
              }
              summary={response?.data?.summary}
              isLoading={response?.isFetching}
              tourRef={tourRefCart}
            />
          ) : null} */}
        </View>
        {showDropdown && linkedWorkSpaces?.length > 0 && (
          <View style={styles.dropDownList}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
              nestedScrollEnabled={true}
              style={[
                styles.dropDown,
                {
                  backgroundColor: theme.dropDown.background,
                },
              ]}
            >
              {linkedWorkSpaces?.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dropDownListStyle,
                      {
                        backgroundColor:
                          selectedLinkedWorkSpace?.id === item?.id &&
                          '#4481B41F',
                      },
                    ]}
                    onPress={() => {
                      console.log(linkedWorkSpaces, 'selectedlinkedworkspace');
                      dispatch(
                        updateSelectedPrincipal({
                          customerName: item.spaceName,
                          id: item.id,
                          inviteId: item.inviteId,
                          principalWorkspaceId: item.principalWorkspaceId,
                          spaceName: item.spaceName,
                          workspaceId: item.clientWorkspaceId,
                        })
                      );
                      console.log('im updating 3');

                      dispatch(
                        updatePrincipalWorkspaceDetails({
                          sellerId: item.principalWorkspaceId,
                          customerId: item.clientWorkspaceId,
                          type: '',
                          inviteId: item.inviteId,
                          id: item.id,
                          isCfa: isCfa,
                          spaceName: item.spaceName,
                        })
                      );
                      handlePress();
                    }}
                  >
                    <View style={styles.card}>
                      <CustomAvatar
                        style={styles.avatar}
                        userName={item.spaceName}
                        source={item.icon ?? ''}
                        title={imageTitle(item.spaceName, 1)}
                      />
                      <Text
                        style={[
                          styles.selectedText,
                          {
                            width: '72%',
                            fontSize: 15,
                            marginTop: 2,
                            marginRight: 2,
                            color: theme.text.secondary,
                            fontFamily: theme.fontConfig.bold.fontFamily,
                          },
                        ]}
                      >
                        {item.spaceName}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  root: {
    margin: 10,
  },
  container: {
    // backgroundColor: '#2D2F39',
    width: '100%',
    height: '7%',
    minHeight: '55rem',
    zIndex: 9999,
    borderRadius: 8,
  },
  accordian: {
    height: '95%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '98%',
  },
  dropDownContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '15rem',
    paddingVertical: '8rem',
  },
  dropDownList: {
    position: 'relative',
    zIndex: 99999,
  },
  dropDown: {
    backgroundColor: '#2D2F39',
    maxHeight: '200rem',
    position: 'absolute',
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { height: 5, width: 5 },
    borderColor: '#C9CCD680',
    borderWidth: 1,
    borderRadius: 4,
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  selectedText: {
    fontSize: '14rem',
    lineHeight: '17rem',
    fontWeight: 600,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    flexDirection: 'row',
    width: 202,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
});

export default DropdownHeader;
