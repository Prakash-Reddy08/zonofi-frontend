import React, { useContext } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomAvatar from '../CustomAvatar';
import { imageTitle } from '@zonofi/seller-utilities';
import { dispatch, updateSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { SVGS } from '../Assets';
import { ThemeContext } from '@zonofi/shared';

const PrincipalDropDown = (props) => {
  const { linkedWorkSpaces, selectedLinkedWorkSpace, show, setShow, disable } =
    props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(props);
  return (
    <View>
      {disable ? (
        <View
          style={{
            // width: 197,
            // marginLeft: '8%',
            // backgroundColor: '#3A3D4A',
            backgroundColor: theme.dropDown.primary,
            zIndex: 1000,
            borderRadius: 6,
            marginTop: '0%',
            paddingLeft: '6%',
            paddingRight: '12%',
            paddingVertical: '6%',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={{
              color: theme.text.primary,
              fontSize: 14,
              fontFamily: 'Fira Sans, Regular',
            }}
          >
            No Principal
          </Text>
          <img
            src={SVGS.Dropdown}
            height={16}
            width={19}
            style={{
              alignSelf: 'center',
              paddingRight: '3%',
            }}
            alt=""
          />
        </View>
      ) : (
        <View
          style={{
            // width: 197,
            // marginLeft: '8%',
            // backgroundColor: theme.dropDown.primary,
            backgroundColor: theme.header.primary,
            zIndex: 1000,
            borderRadius: 6,
            paddingLeft: 2,
            paddingRight: 2,
          }}
        >
          <Pressable
            onPress={() => setShow(!show)}
            style={{
              flexDirection: 'row',
              paddingVertical: 4,
              paddingHorizontal: 10,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: 'transparent',
              ...(show
                ? {
                    backgroundColor: '#4481B41F',
                    borderColor: '#4481B480',
                  }
                : {}),
            }}
          >
            <View style={[styles.title]}>
              <CustomAvatar
                style={styles.avatar}
                userName={selectedLinkedWorkSpace?.customerName}
                source={''}
                title={imageTitle(selectedLinkedWorkSpace?.customerName, 1)}
              />
              <Text
                style={[styles.selectedText, { color: theme.text.primary }]}
              >
                {selectedLinkedWorkSpace?.customerName}
              </Text>
            </View>

            <img
              src={SVGS.Dropdown}
              height={10}
              width={17}
              style={{
                alignSelf: 'center',
                paddingLeft: '3%',
              }}
              alt=""
            />
          </Pressable>

          {show && (
            <ScrollView
              style={{
                maxHeight: 300,
                width: 202,
                shadowColor: '#000000',
                shadowOpacity: 0.2,
                shadowRadius: 6,
                shadowOffset: { height: 5, width: 5 },
                position: 'absolute',
                top: 40,
                backgroundColor: theme.header.primary,
                borderColor: '#C9CCD680',
                borderWidth: 1,
                borderRadius: 4,
              }}
            >
              {linkedWorkSpaces?.map((el) => {
                return (
                  <TouchableOpacity
                    key={el?.id}
                    style={[
                      styles.dropDownListStyle,
                      {
                        backgroundColor:
                          selectedLinkedWorkSpace?.id === el.id && '#4481B41F',
                      },
                    ]}
                    onPress={() => {
                      dispatch(
                        updateSelectedPrincipal({
                          customerName: el.spaceName,
                          id: el.id,
                          inviteId: el.inviteId,
                          principalWorkspaceId: el.principalWorkspaceId,
                          spaceName: el.spaceName,
                          workspaceId: el?.clientWorkspaceId,
                        })
                      );
                      setShow(!show);
                    }}
                  >
                    <View
                      style={[
                        {
                          color: theme.text.primary,
                          flexDirection: 'row',
                          // width: '89%',
                          height: 56,
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: 7,
                        },
                      ]}
                    >
                      <CustomAvatar
                        style={styles.avatar}
                        userName={el.spaceName}
                        source={el.icon ?? ''}
                        title={imageTitle(el.spaceName, 1)}
                      />
                      <Text
                        numberOfLines={2}
                        style={[
                          styles.selectedText,
                          {
                            width: '75%',
                            fontSize: 15,
                            color: theme.text.primary,
                          },
                        ]}
                      >
                        {el.spaceName}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}
        </View>
      )}
    </View>
  );
};

export default PrincipalDropDown;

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
    paddingHorizontal: '12rem',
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
    // color: '#ffffff',
    fontFamily: 'Fira Sans',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
