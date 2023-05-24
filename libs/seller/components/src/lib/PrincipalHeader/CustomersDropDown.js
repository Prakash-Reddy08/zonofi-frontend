import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomAvatar from '../CustomAvatar';
import { CheckCircleIcon, CircleIcon } from '../Icons';
import { useRoute } from '@react-navigation/native';
import { SVGS } from '../Assets';
import {
  dispatch,
  updateSelectedPrincipal,
  useLazyGetPartyLedgerQuery,
} from '@zonofi/seller-rtk-store';
import { imageTitle } from '@zonofi/shared';

const CustomersDropDown = (props) => {
  const { selectedLinkedWorkSpace, show, setShow, disable, workspaceId } =
    props;

  const [data, setData] = useState();
  const route = useRoute();
  const [getLedgerPartyList, response] = useLazyGetPartyLedgerQuery();
  React.useEffect(() => {
    const getData = async () => {
      await getLedgerPartyList({
        workspaceId: workspaceId,
      });
      if (response?.isSuccess) {
        setData(response.data.clients);
      }
    };
    getData();
  }, []);

  React.useEffect(() => {
    if (data && data?.length > 0 && route?.name !== 'order') {
      dispatch(
        updateSelectedPrincipal({
          customerName: data[0].customerName,
          id: data[0].id,
          workspaceId: data[0]?.invitedWorkspaceId,
        })
      );
    }
    // if (
    //   route?.name === 'order' &&
    //   workspaceId === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    // ) {
    //   dispatch(
    //     updateSelectedPrincipal({
    //       id: '',
    //       customerName: 'All',
    //     })
    //   );
    // }
  }, [data]);

  return (
    <>
      {disable ? (
        <View
          style={{
            width: 197,
            marginLeft: '8%',
            backgroundColor: '#3A3D4A',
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
              color: '#FFFFFF',
              fontSize: 14,
              fontFamily: 'Fira Sans, Regular',
            }}
          >
            All
          </Text>
          <img
            src={SVGS.Dropdown}
            height={16}
            width={19}
            style={{
              alignSelf: 'center',
              paddingRight: '3%',
            }}
          />
        </View>
      ) : (
        <View
          style={{
            width: 197,
            marginLeft: '8%',
            // backgroundColor: '#3A3D4A',
            backgroundColor: 'white',
            zIndex: 1000,
            borderRadius: 6,
            marginTop: show ? '11rem' : '0%',
            paddingLeft: 2,
            paddingRight: 2,
          }}
        >
          <Pressable
            onPress={() => setShow(!show)}
            style={{
              flexDirection: 'row',
              height: 48,
            }}
          >
            <View style={styles.title}>
              <CustomAvatar
                style={styles.avatar}
                userName={selectedLinkedWorkSpace?.customerName}
                source={''}
                title={imageTitle(selectedLinkedWorkSpace?.customerName, 1)}
              />
              <Text style={styles.selectedText}>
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
            />
          </Pressable>

          {show && (
            <ScrollView
              style={{
                height: 170,
              }}
            >
              {data?.map((el) => {
                return (
                  <TouchableOpacity
                    style={[styles.dropDownListStyle, { marginTop: 8 }]}
                    onPress={() => {
                      dispatch(
                        updateSelectedPrincipal({
                          customerName: el.customerName,
                          id: el.id,
                          workspaceId: el?.invitedWorkspaceId,
                        })
                      );
                      setShow(!show);
                    }}
                  >
                    <View
                      style={[
                        {
                          color: 'white',
                          flexDirection: 'row',
                          width: '89%',
                        },
                      ]}
                    >
                      <CustomAvatar
                        style={[
                          styles.avatar,
                          {
                            width: 22,
                            height: 22,
                            fontSize: 8,
                          },
                        ]}
                        userName={el.customerName}
                        source={el.icon ?? ''}
                        title={imageTitle(el.customerName, 1)}
                      />
                      <Text
                        numberOfLines={2}
                        style={[
                          styles.selectedText,
                          {
                            width: '75%',
                            fontSize: 12,
                            marginTop: 2,
                            marginRight: 2,
                          },
                        ]}
                      >
                        {el.customerName}
                      </Text>
                    </View>
                    {selectedLinkedWorkSpace?.id === el.id ? (
                      <View
                        style={{
                          backgroundColor: 'white',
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
          )}
        </View>
      )}
    </>
  );
};

export default CustomersDropDown;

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
    paddingVertical: '6rem',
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
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
