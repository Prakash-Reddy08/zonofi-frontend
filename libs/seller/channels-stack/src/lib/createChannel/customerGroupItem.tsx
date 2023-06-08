import React, { useState, useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import _findIndex from 'lodash/findIndex';
import Icon from 'react-native-easy-icon';
import { getCustomerGroupsByParentId } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';


const CustomerGroupItem = (props) => {
  const themeOld: any = useTheme();
  const { fonts, fontSize, colors } = themeOld;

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
    setOldHeader,
    onselectGroupId,
    setOnSelectGroupId,
  } = props;

  const group: any = getCustomerGroupsByParentId(id);
  const selectedHeaderArray = header.get(`${onselectGroupId}`);
  const innerViewBgColor = colors.bgInnerColorsList[index % 7];

  const renderSubGroups = (groupItem, index, show) => {
    return (
      <TouchableOpacity
        key={index}
        style={[styles.subItemStyle, { backgroundColor: theme.enableEdit ? innerViewBgColor : 'white' }]}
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
              color: theme.text.primary,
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
              ? { backgroundColor:  '#00c17f'  }
              : { borderWidth: 1.5, borderColor: '#34353e' },
          ]}
        >
          {groupItem.id === id && (
            <Icon type="ionicon" name="checkmark" style={[ { color: theme.text.primary }, styles.ionIconStyle]} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <View
        style={[
          styles.container,
          {
            backgroundColor: (theme.enableEdit ? colors.bgColorsList[index % 7] : theme.communication.foreground) ,
            borderColor: theme.enableEdit ? colors.borderColorsList[index % 7] : 'black',
             borderWidth: 1, borderRadius: 6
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
                            color: t?.id === id ? theme.text.primary  : '#9295a5',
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
            <Text style={[fonts.regular, fontSize.p1, { color: theme.text.primary }]}>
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
                { backgroundColor: theme.enableEdit ? colors.borderColorsList[index % 7] : theme.text.primary },
              ]}
            />
            {group.length > 0
              ? group.map((groupItem, index) => {
                  return renderSubGroups(groupItem, index, false);
                })
              : lastGroup && <>{renderSubGroups(lastGroup, 1, true)}</>}
          </View>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 13.5,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    marginVertical: 10,
  },
  radioIconStyle: {
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marginLeftStyle: { marginLeft: -60 },
  ionIconStyle: {
    
    fontSize: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subItemStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    // backgroundColor: '#281f3a',
    marginVertical: 10,
    // marginEnd: 13,
    alignItems: 'center',
    paddingHorizontal: 13,
    borderRadius: 6,
  },
  dividerLine: {
    height: 2,
    marginVertical: 18,
    marginEnd: 10,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});

export default CustomerGroupItem;
