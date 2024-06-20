import React, { useContext, useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
  ScrollView,
} from 'react-native';
import Popup from 'reactjs-popup';
import { CustomSvg } from '../custom-svg/custom-svg';
import { SHARED_SVGS } from '../assets';
import { ThemeContext } from '../contexts/ThemeContext';
import _ from 'lodash';
import { colors } from '../colors/colors';
import { Button } from '../button/button';

interface Option {
  id: string;
  text: string;
  avatarName?: string;
  avatarUrl?: string;
  subText?: string;
}

interface CustomFiltersProps {
  multiSelection: boolean;
  options: Option[];
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  isSearchIncludes: boolean;
  tabs: string[];
}

export const customFilters: React.FC<CustomFiltersProps> = ({
  multiSelection,
  options,
  selectedIds,
  setSelectedIds,
  isSearchIncludes,
  tabs,
}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedTabId, setSelectedTabId] = useState(0);
  const [highlight, setHighlight] = useState(false);
  const [open, setOpen] = useState(false);

  const theme = useContext(ThemeContext).theme;
  const ref = useRef() as any;
  const scrollViewRef = useRef() as any;

  const baseColor = theme.table.linearGradient.primary;

  return (
    <TouchableOpacity activeOpacity={1}>
      <Popup
        ref={ref}
        trigger={
          <View
            style={[
              styles.filterButton,
              highlight
                ? theme.filterButton.selected
                : baseColor
                ? { backgroundColor: baseColor, borderColor: baseColor }
                : theme.filterButton.unselected,
            ]}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              height={30}
              width={30}
              colors={{
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              }}
            />
          </View>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setOpen && setOpen(true);
          !_.isUndefined(setHighlight) && setHighlight(true);
        }}
        onClose={() => {
          setTimeout(() => {
            setOpen && setOpen(false);
          }, 140);
          !_.isUndefined(setHighlight) && setHighlight(false);
        }}
        open={open}
        contentStyle={{
          zIndex: 150000,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.enableEdit
                ? 'rgb(52, 53, 62)'
                : theme.primary,
              borderColor: theme.enableEdit ? 'transparent' : '#C9CCD680',
            },
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 8,
            }}
          >
            <Text
              style={[
                styles.semiBoldText,
                {
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              FILTERS
            </Text>
            <TouchableOpacity
              disabled={false}
              onPress={() => {
                ref?.current?.close();
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color:
                    selectedIds?.length > 0
                      ? theme.filter.tick
                      : theme.addToCart.backGround,
                }}
              >
                Clear Filter
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={true}
            style={{
              height: 'auto',
              maxHeight: 450,
              paddingTop: 10,
              flexDirection: 'column',
            }}
          >
            
          </ScrollView>
          <View
            style={{
              paddingHorizontal: 8,
              paddingTop: 15,
              justifyContent: 'center',
            }}
          >
            <Button
              variant="gradient"
              gradientColors={Object.values(theme.gradientButton)}
              text={'Apply Filter'}
              style={styles.button}
              textStyle={[
                styles.buttonText,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
              ]}
              onPress={() => {
                ref?.current?.close();
              }}
            />
          </View>
        </View>
      </Popup>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterButton: {
    borderRadius: 6,
    borderWidth: 1,
  },
  lightText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
  },
  lightTextGrey: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee.color,
  },
  container: {
    borderRadius: 6,
    borderWidth: 1,
    minWidth: 304,
    borderStyle: 'solid',
    shadowColor: '#0000000A',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    padding: 10,
    paddingBottom: 12,
  },
  semiBoldText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  paymentIncludeText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee.color,
    fontWeight: '300',
    paddingTop: 10,
    paddingBottom: 10,
  },
  inputBox: {
    borderColor: '#ECF2F7',
    width: '50%',
    borderRadius: 4,
    borderWidth: 0.5,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  dropDownStyle: {
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white.color,
  },
  listStyle: {
    maxHeight: 125,
    flexWrap: 'wrap',
  },
  button: {
    height: 35,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
});
