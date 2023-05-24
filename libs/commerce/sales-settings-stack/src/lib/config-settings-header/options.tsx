import React,{useContext } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';

interface OptionsProps {
    filterData:  string[],
    selectedFilter: string
    onFilterSelection: (val: string) => void
    setIsFilterOpen: (val: boolean) => void,
} 
const Options: React.FC<OptionsProps> = ({
    filterData, 
    selectedFilter, 
    onFilterSelection, 
    setIsFilterOpen
}) => {
  const theme2 = useTheme() as any;
  const {fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <TouchableOpacity
      style={{ marginRight: 10, marginTop: 3 }}
      onPress={() => {
        setIsFilterOpen(true);
      }}
    >
      <Popup
        trigger={
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 4,
              backgroundColor: theme.header.primary,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <SVGS.FilterIcon />
          </View>
        }
        onOpen={() => {
          setIsFilterOpen(true);
        }}
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        <View style={styles['popOver']}>
          <Text
            style={[
              fonts.regular,
              fontSize.p10,
              {
                color: theme.text.primary,
                marginTop: 15,
                marginBottom: 10,
                letterSpacing: 1,
              },
            ]}
          >
            FILTERS
          </Text>
          <ScrollView
            style={{
              backgroundColor: theme.header.primary,
            }}
          >
            {filterData?.map((item : string, index: number) => {
              const isSelected = selectedFilter === item;
              return (
                <TouchableOpacity
                  style={styles['item']}
                  key={index}
                  onPress={() => {
                    onFilterSelection(item);
                  }}
                >
                  <Text
                    style={[fonts.regular, { color: theme.text.primary, fontSize: 14 }]}
                  >
                    {item}
                  </Text>

                  <View
                    style={[
                      styles['circleStyle'],
                      {
                        backgroundColor: isSelected ? '#11d02f' : '#0f0f12',
                        borderColor: isSelected ? '#00c17f' : '#21222b',
                      },
                    ]}
                  >
                    {isSelected && (
                      <Icon
                        type="ionicon"
                        name="checkmark"
                        color={'#ffffff'}
                        style={styles['iconStyle']}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </Popup>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: '#34353e',
    // marginRight: 40,
    paddingLeft: 15,
    paddingVertical: 10,
    borderRadius: 4,
    width: 188,
  },
  popOverTitle: {
    color: '#9295a5',
    letterSpacing: 1,
    marginBottom: 5,
  },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    color: '#e85b49',
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 15,
  },
  item: {
    borderRadius: '20rem',
    paddingVertical: '6rem',
    paddingHorizontal: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleStyle: {
    width: '22rem',
    height: '22rem',
    borderWidth: 1,
    borderRadius: '11rem',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popOver: {
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    height: '150rem',
    width: '250rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
    fontSize: '14px',
  },
});

export default Options;
