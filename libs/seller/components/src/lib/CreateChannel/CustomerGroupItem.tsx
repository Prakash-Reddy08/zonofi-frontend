import React, { useState, useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import _findIndex from 'lodash/findIndex';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import { isWeb } from '@zonofi/common';

const CustomerGroupItem = (props) => {
  const theme2: any = useTheme();
  const { fonts, fontSize, colors } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedGroupId, setselectedGroupId] = useState();
  const [lastGroup, setLastGroup] = useState();
  const {
    index,
    item,
    id,
    setId,
    onSelectSubGroup,
    header,
    setHeader,
    oldHeader,
    setOldHeader,
    onselectGroupId,
    setOnSelectGroupId,
  } = props;

  // let group: any = groupOperations.getCustomerGroupsByParentId(id);
  const selectedHeaderArray = header.get(`${onselectGroupId}`);
  const innerViewBgColor = colors.bgInnerColorsList[index % 7];
  // useEffect(() => {
  //   if (!_isEmpty(group)) {
  //     if (!group?.length) {
  //       let headerData = new Map(header);
  //       headerData.delete(`${onselectGroupId}`);
  //       let selectedArray: any = Array.from(headerData.keys());
  //       setId(oldHeaderArray[oldHeaderArray.length - 1]);
  //       setOnSelectGroupId(selectedArray[selectedArray.length - 1]);
  //       setHeader(headerData);
  //     }
  //   }
  // }, [group]);

  const renderSubGroups = (groupItem, index, show) => {
    console.log(groupItem, index, show);
    return (
      <TouchableOpacity
        key={index}
        style={[styles.subItemStyle, { backgroundColor: innerViewBgColor }]}
        disabled={show}
        onPress={() => {
          // setOnSelectGroupId(groupItem.id);
          setId(groupItem.id);
          onSelectSubGroup(groupItem?.id);
          setselectedGroupId(groupItem?.id);
          let headerData = new Map(header);
          let array = [];
          let obj = {
            name: groupItem?.name,
            id: groupItem?.id,
            parentGroupId: groupItem.parentGroupId,
          };
          array = [...selectedHeaderArray, ...[obj]];
          setLastGroup(groupItem);
          headerData.set(`${onselectGroupId}`, array);
          setHeader(headerData);
          setOldHeader(headerData);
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
          {groupItem?.name}
        </Text>
        <View
          style={[
            styles.radioIconStyle,
            styles.marginLeftStyle,
            groupItem.id === id
              ? { backgroundColor: '#00c17f' }
              : { borderWidth: 1.5, borderColor: '#34353e' },
          ]}
        >
          {groupItem.id === id && (
            <Icon type="ionicon" name="checkmark" style={styles.ionIconStyle} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      {isWeb() ? (
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.enableEdit
                ? colors.bgColorsList[index % 7]
                : theme.linearGradient.secondary,
              borderColor: theme.enableEdit
                ? colors.borderColorsList[index % 7]
                : theme.input.border,
              width: '54%',
              margin: 'auto',
              marginTop: '1%',
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              setOnSelectGroupId(item?.id);
              onSelectSubGroup(item?.id);
              setId(item?.id);
              const headerData = new Map(header);
              const array = [];
              const obj = {
                name: item?.name,
                id: item?.id,
                parentGroupId: item?.parentGroupId,
              };
              array.push(obj);
              headerData.set(`${item?.id}`, array);
              setHeader(headerData);
              setOldHeader(headerData);
            }}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {item?.id === onselectGroupId && selectedHeaderArray?.length > 1 ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TouchableOpacity
                  style={{ marginLeft: -10, marginEnd: 10 }}
                  onPress={() => {
                    const arrLength = selectedHeaderArray.length - 1;
                    const tempArr = selectedHeaderArray.slice(0, arrLength);
                    const headerData = new Map(header);
                    headerData.set(`${onselectGroupId}`, tempArr);
                    const selectedArray = tempArr[tempArr.length - 1];
                    onSelectSubGroup(selectedArray.id);
                    setId(selectedArray.id);
                    setHeader(headerData);
                    setOldHeader(headerData);
                  }}
                >
                  <Icon
                    type="feather"
                    name="chevron-left"
                    size={28}
                    color={theme.text.primary}
                  />
                </TouchableOpacity>
                {selectedHeaderArray.map((t: any, index) => {
                  return (
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                      key={index}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          onSelectSubGroup(t?.id);
                          setId(t?.id);
                          const selectedIndex = _findIndex(
                            selectedHeaderArray,
                            {
                              id: t?.id,
                            }
                          );
                          const headerData = new Map(header);
                          const tempArr = selectedHeaderArray.slice(
                            0,
                            selectedIndex + 1
                          );
                          headerData.set(`${onselectGroupId}`, tempArr);
                          setHeader(headerData);
                          setOldHeader(headerData);
                        }}
                      >
                        <Text
                          style={[
                            fontSize.p1,
                            fonts.regular,
                            {
                              alignItems: 'center',
                              justifyContent: 'center',
                              color:
                                t?.id === id ? theme.text.primary : '#9295a5',
                              paddingRight: 5,
                            },
                          ]}
                        >
                          {t?.name}
                        </Text>
                      </TouchableOpacity>
                      {selectedHeaderArray.length > 1 &&
                        selectedHeaderArray.length - 1 !== index && (
                          <Icon
                            type="feather"
                            name="arrow-right"
                            size={14}
                            color={theme.text.primary}
                            style={{ paddingRight: 5 }}
                          />
                        )}
                    </View>
                  );
                })}
              </View>
            ) : (
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: theme.text.primary },
                ]}
              >
                {item?.name}
              </Text>
            )}
            <View
              style={[
                styles.radioIconStyle,
                styles.marginLeftStyle,
                id === item?.id || id === selectedGroupId
                  ? { backgroundColor: '#00c17f' }
                  : { borderWidth: 1.5, borderColor: '#34353e' },
              ]}
              pointerEvents="none"
            >
              {id === item?.id && (
                <Icon
                  type="ionicon"
                  name="checkmark"
                  style={styles.ionIconStyle}
                />
              )}
              {id === item?.id ||
                (id === selectedGroupId && (
                  <Icon
                    type="ionicon"
                    name="checkmark"
                    style={styles.ionIconStyle}
                  />
                ))}
            </View>
          </TouchableOpacity>

          {item?.id === onselectGroupId ? (
            <View>
              <View
                style={[
                  styles.dividerLine,
                  { backgroundColor: colors.borderColorsList[index % 7] },
                ]}
              />
              {/* {group.length > 0
                ? group.map((groupItem, index) => {
                    return renderSubGroups(groupItem, index, false);
                  })
                : lastGroup && <>{renderSubGroups(lastGroup, 1, true)}</>} */}
            </View>
          ) : null}
        </View>
      ) : (
        <View
          style={[
            styles.container,
            {
              backgroundColor: colors.bgColorsList[index % 7],
              borderColor: colors.borderColorsList[index % 7],
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              setOnSelectGroupId(item?.id);
              onSelectSubGroup(item?.id);
              setId(item?.id);
              let headerData = new Map(header);
              let array = [];
              let obj = {
                name: item?.name,
                id: item?.id,
                parentGroupId: item?.parentGroupId,
              };
              array.push(obj);
              headerData.set(`${item?.id}`, array);
              setHeader(headerData);
              setOldHeader(headerData);
            }}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {item?.id === onselectGroupId && selectedHeaderArray?.length > 1 ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TouchableOpacity
                  style={{ marginLeft: -10, marginEnd: 10 }}
                  onPress={() => {
                    let arrLength = selectedHeaderArray.length - 1;
                    let tempArr = selectedHeaderArray.slice(0, arrLength);
                    let headerData = new Map(header);
                    headerData.set(`${onselectGroupId}`, tempArr);
                    let selectedArray = tempArr[tempArr.length - 1];
                    onSelectSubGroup(selectedArray.id);
                    setId(selectedArray.id);
                    setHeader(headerData);
                    setOldHeader(headerData);
                  }}
                >
                  <Icon
                    type="feather"
                    name="chevron-left"
                    size={28}
                    color="#fff"
                  />
                </TouchableOpacity>
                {selectedHeaderArray.map((t: any, index) => {
                  return (
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                      key={index}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          onSelectSubGroup(t?.id);
                          setId(t?.id);
                          let selectedIndex = _findIndex(selectedHeaderArray, {
                            id: t?.id,
                          });
                          let headerData = new Map(header);
                          let tempArr = selectedHeaderArray.slice(
                            0,
                            selectedIndex + 1
                          );
                          headerData.set(`${onselectGroupId}`, tempArr);
                          setHeader(headerData);
                          setOldHeader(headerData);
                        }}
                      >
                        <Text
                          style={[
                            fontSize.p1,
                            fonts.regular,
                            {
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: t?.id === id ? colors.white : '#9295a5',
                              paddingRight: 5,
                            },
                          ]}
                        >
                          {t?.name}
                        </Text>
                      </TouchableOpacity>
                      {selectedHeaderArray.length > 1 &&
                        selectedHeaderArray.length - 1 !== index && (
                          <Icon
                            type="feather"
                            name="arrow-right"
                            size={14}
                            color="#9295a5"
                            style={{ paddingRight: 5 }}
                          />
                        )}
                    </View>
                  );
                })}
              </View>
            ) : (
              <Text
                style={[fonts.regular, fontSize.p1, { color: colors.white }]}
              >
                {item?.name}
              </Text>
            )}
            <View
              style={[
                styles.radioIconStyle,
                styles.marginLeftStyle,
                id === item?.id
                  ? { backgroundColor: '#00c17f' }
                  : { borderWidth: 1.5, borderColor: '#34353e' },
              ]}
            >
              {id === item?.id && (
                <Icon
                  type="ionicon"
                  name="checkmark"
                  style={styles.ionIconStyle}
                />
              )}
            </View>
          </TouchableOpacity>
          {item?.id === onselectGroupId ? (
            <View>
              <View
                style={[
                  styles.dividerLine,
                  { backgroundColor: colors.borderColorsList[index % 7] },
                ]}
              />
              {/* {group.length > 0
                ? group.map((groupItem, index) => {
                    return renderSubGroups(groupItem, index, false);
                  })
                : lastGroup && <>{renderSubGroups(lastGroup, 1, true)}</>} */}
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '13.5rem',
    paddingVertical: '12rem',
    borderRadius: '6rem',
    borderWidth: '1rem',
    marginVertical: '10rem',
  },
  radioIconStyle: {
    height: '36rem',
    width: '36rem',
    borderRadius: '18rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marginLeftStyle: { marginLeft: -60 },
  ionIconStyle: {
    color: '#fff',
    fontSize: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subItemStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '10rem',
    // backgroundColor: '#281f3a',
    marginVertical: '10rem',
    // marginEnd: '13rem',
    alignItems: 'center',
    paddingHorizontal: '13rem',
    borderRadius: '6rem',
  },
  dividerLine: {
    height: '2rem',
    marginVertical: '18rem',
    marginEnd: '10rem',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});

export default CustomerGroupItem;
