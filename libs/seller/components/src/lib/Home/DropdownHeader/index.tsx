import React, { useContext } from 'react';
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
  toggleCartModal,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';
import { OrderCartIcon } from '@zonofi/commerce-order-stack';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector } from '@zonofi/zono-money-helpers';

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
  const activeOrder = useAppSelector(getActiveOrder);
  const cartCount = activeOrder?.orders?.reduce(
    (sum, order) => sum + order.orderLine.length,
    0
  );

  return (
    <View
      style={[
        {
          backgroundColor: theme.dropDown.background,
        },
        styles.container,
      ]}
    >
      <View style={styles.accordian}>
        {/* <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          > */}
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

        {cartCount > 0 && (
          <TouchableOpacity onPress={() => dispatch(toggleCartModal())}>
            <View
              style={{
                height: '80%',
                borderRadius: 20,
              }}
            >
              <OrderCartIcon cartCount={cartCount} />
            </View>
          </TouchableOpacity>
        )}
        {/* </View> */}

        {showDropdown && linkedWorkSpaces?.length > 0 && (
          <View style={styles.dropDownList}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
              nestedScrollEnabled={true}
              style={[
                styles.dropDown,
                { backgroundColor: theme.dropDown.background },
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

                      handlePress();
                    }}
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
                          color: theme.text.secondary,
                          fontFamily: theme.fontConfig.bold.fontFamily,
                        },
                      ]}
                    >
                      {item.spaceName}
                    </Text>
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
  container: {
    // backgroundColor: '#2D2F39',
    width: '98.7%',
    height: '7%',
    minHeight: '68rem',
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
    width: '92%',
  },
  dropDownContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: '15rem',
    paddingVertical: '8rem',
  },
  dropDownList: {
    position: 'relative',
    zIndex: 99999,
  },
  dropDown: {
    // backgroundColor: '#2D2F39',
    maxHeight: '200rem',
    position: 'absolute',
    width: '100%',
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
