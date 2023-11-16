import React, {
  MutableRefObject,
  Ref,
  useContext,
  useEffect,
  useRef,
} from 'react';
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
import Popup from 'reactjs-popup';
import { SVGS } from '../Assets';
import CustomAvatar from '../CustomAvatar';
import { ThemeContext, imageTitle } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

interface DropdownHeaderProps {
  linkedWorkSpaces?: any[];
  selectedLinkedWorkSpace: SelectedPrincipal;
  disableDropDown?: boolean;
  customerName?: string;
  tourRefPrincipal?: MutableRefObject<any>;
}
export const DropdownHeader: React.FC<DropdownHeaderProps> = ({
  linkedWorkSpaces,
  selectedLinkedWorkSpace,
  disableDropDown,
  customerName,
  tourRefPrincipal,
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';
  const ref = useRef() as any;

  return (
    <TouchableOpacity>
      <Popup
        ref={ref}
        trigger={
          <View
            style={[
              styles.container,
              {
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: 'row',

                borderColor: showDropdown ? '#4481B4' : '#DFE0E0',
                backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : '#fff',
              },
            ]}
          >
            <View style={[styles.title]} ref={tourRefPrincipal}>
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
            </View>
            <Icon
              type="antdesign"
              name={showDropdown ? 'caretup' : 'caretdown'}
              size={15}
              color={theme.dropDown.arrow}
              style={styles.iconStyles}
            />
          </View>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setShowDropdown(true);
        }}
        onClose={() => {
          setShowDropdown(false);
        }}
        open={showDropdown}
        contentStyle={{
          zIndex: 1500,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        {linkedWorkSpaces?.length > 0 && (
          <ScrollView
            showsHorizontalScrollIndicator={true}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[
              styles.dropDown,
              {
                backgroundColor: theme.enableEdit
                  ? 'rgb(52, 53, 62)'
                  : theme.primary,
                borderColor: theme.enableEdit ? 'transparent' : '#C9CCD680',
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
                        selectedLinkedWorkSpace?.id === item?.id && '#4481B41F',
                    },
                  ]}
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
                        spaceName: item.spaceName,
                      })
                    );
                    setShowDropdown(!showDropdown);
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
                          fontSize: 14,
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
        )}
      </Popup>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  container: {
    zIndex: 999999,
    height: 35,
    width: 220,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  accordian: {
    height: '95%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '98%',
  },
  dropDown: {
    // backgroundColor: '#2D2F39',
    borderRadius: 6,
    borderWidth: 1,
    minWidth: 220,
    width: 'auto',
    borderStyle: 'solid',
    shadowColor: '#0000000A',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    padding: 10,
    maxHeight: '200rem',
    position: 'absolute',
    borderColor: '#C9CCD680',
    zIndex: 99999,
  },
  dropDownListStyle: {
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
    width: 24,
    height: 24,
    marginRight: 3,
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
