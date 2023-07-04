import React, { useContext, useEffect } from 'react';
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
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { CheckCircleIcon, CircleIcon } from '../../Icons';
import _ from 'lodash';
import { CartButton } from '@zonofi/seller-utilities';
import { useLinkTo } from '@react-navigation/native';
import { OrdersCart } from '@zonofi/commerce-masters-stack';

interface DropdownHeaderProps {
  linkedWorkSpaces?: any[];
  selectedLinkedWorkSpace: SelectedPrincipal;
  disableDropDown?: boolean;
  customerName?: string;
}
const DropdownHeader: React.FC<DropdownHeaderProps> = ({
  linkedWorkSpaces,
  selectedLinkedWorkSpace,
  disableDropDown,
  customerName,
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const handlePress = () => setShowDropdown(!showDropdown);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListCartQuery();
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal.sellerId,
      body: {
        customerId: selectedPrincipal.inviteId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  }, [selectedPrincipal]);

  const linkTo = useLinkTo();

  return (
    <>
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
            <View style={styles.title}>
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
                <img src={SVGS.DropdownIcon} height={10} width={17} />
              )}
            </View>
          </Pressable>
          <CartButton
            navigateToUploadOrderFilePath={() =>
              linkTo('/admin/principal/productsMapping')
            }
            navigateToSearchAndOrderPath={() =>
              linkTo('/admin/principal/searchAndAdd')
            }
            summary={response?.data?.summary}
            isLoading={response?.isFetching}
          />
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
                    style={[styles.dropDownListStyle]}
                    onPress={() => {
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
                      dispatch(
                        updatePrincipalWorkspaceDetails({
                          sellerId: item.principalWorkspaceId,
                          customerId: item.clientWorkspaceId,
                          type: '',
                          inviteId: item.inviteId,
                          id: item.id,
                          isCfa: isCfa,
                        })
                      );
                      handlePress();
                    }}
                  >
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          width: '89%',
                        },
                      ]}
                    >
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
                            fontSize: 12,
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
                    {selectedLinkedWorkSpace?.id === item.id ? (
                      <View
                        style={{
                          backgroundColor: theme.text.primary,
                          borderRadius: 100,
                        }}
                      >
                        <CheckCircleIcon />
                      </View>
                    ) : (
                      <CircleIcon />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>
      <OrdersCart />
    </>
  );
};

const styles = EStyleSheet.create({
  container: {
    // backgroundColor: '#2D2F39',
    width: '98.7%',
    height: '7%',
    minHeight: '55rem',
    zIndex: 9999,
    borderRadius: 10,
    marginVertical: 10,
    marginLeft: 10,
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
    width: '20%',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { height: 5, width: 5 },
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '8rem',
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedText: {
    fontSize: '14rem',
    lineHeight: '17rem',
    fontWeight: 600,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DropdownHeader;
