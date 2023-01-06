import React from 'react';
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
  linkedWorkspacesModel,
  SelectedPrincipal,
  updateSelectedPrincipal,
} from '@zonofi/seller-store';
import { SVGS } from '../../Assets';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';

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

  return (
    <View style={styles.container}>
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
            <Text style={styles.selectedText}>
              {disableDropDown
                ? customerName
                : selectedLinkedWorkSpace?.spaceName}
            </Text>
          </View>
          {!disableDropDown && (
            <img src={SVGS.DropdownIcon} height={10} width={17} />
          )}
        </Pressable>
        {showDropdown && linkedWorkSpaces?.length > 0 && (
          <View style={styles.dropDownList}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
              nestedScrollEnabled={true}
              style={styles.dropDown}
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
                    <Text style={styles.selectedText}>{item.spaceName}</Text>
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
    backgroundColor: '#2D2F39',
    width: '100%',
    height: '7%',
    minHeight: '68rem',
    zIndex: 9999,
  },
  accordian: {
    width: '13.5%',
    height: '100%',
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
    backgroundColor: '#2D2F39',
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
    color: '#ffffff',
    fontFamily: 'Fira Sans',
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
