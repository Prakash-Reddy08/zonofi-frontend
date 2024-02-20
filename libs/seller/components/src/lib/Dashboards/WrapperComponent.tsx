import React, { useState } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import {
  Image,
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import DayFilterPickerModal from './DayFilterPickerModal';
import Popup from 'reactjs-popup';
interface Props {
  headerText: string;
  component: React.ReactElement;
  onLayout?: (event: LayoutChangeEvent) => void;
  getDateSelectedId?: (dateSelectedId: string) => void;
  selectedDateId?: string;
  showSort?: boolean;
  updateSort?: (value: SortTerm) => void;
  containerStyles?: StyleProp<ViewStyle>;
}
export enum SortTerm {
  VALUE = 'VALUE',
  QUANTITY = 'QUANTITY',
}

export const WrapperChartComponent: React.FC<Props> = ({
  headerText,
  component,
  onLayout,
  getDateSelectedId,
  selectedDateId,
  showSort = true,
  updateSort,
  containerStyles,
}) => {
  const [popup, setPopup] = useState(false);
  const { theme } = useContext(ThemeContext);
  const [sort, setSort] = useState<SortTerm>(SortTerm.VALUE);

  const getSortValue = (
    text: SortTerm,
    selected: boolean,
    action: () => void
  ) => (
    <TouchableOpacity
      onPress={() => {
        setSort(text);
        updateSort(text);
        action();
      }}
      style={
        selected
          ? { ...styles.selected, borderColor: theme.secondary }
          : styles.select
      }
    >
      <Text
        style={[
          styles.text,
          {
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            color: selected ? theme.secondary : '#808285',
          },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );

  const Header = () => {
    return (
      <View style={styles.column}>
        <View
          style={[
            styles.row,
            { justifyContent: 'space-between', width: '100%' },
          ]}
        >
          <View style={styles.row}>
            <Text
              style={{
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontSize: 16,
                marginRight: 8,
                color: theme.text.primary,
              }}
            >
              {' '}
              {headerText}
            </Text>
            {showSort && (
              <View style={styles.row}>
                {getSortValue(
                  SortTerm.VALUE,
                  SortTerm.VALUE === sort,
                  () => {}
                )}
                {getSortValue(
                  SortTerm.QUANTITY,
                  SortTerm.QUANTITY === sort,
                  () => {}
                )}
              </View>
            )}
          </View>

          <View style={[styles.headerRightSection]}>
            <TouchableOpacity>
              <Popup
                trigger={
                  <View
                    style={[
                      styles.popupContainer,
                      {
                        borderColor: popup ? theme.secondary : 'transparent',
                        backgroundColor: popup
                          ? theme.blurBackground.color
                          : 'transparent',
                      },
                    ]}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        height: '100%',
                      }}
                    >
                      <Text
                        style={{
                          ...theme.fontConfig.semiBold,
                          fontSize: 14,
                          color: theme.secondary,
                          marginLeft: 4,
                        }}
                      >
                        {selectedDateId}
                      </Text>{' '}
                      <View style={{ marginHorizontal: 4 }}>
                        <Icon
                          type={'entypo'}
                          name={popup ? 'chevron-thin-up' : 'chevron-thin-down'}
                          size={14}
                          color={theme.secondary}
                        />
                      </View>
                    </View>
                  </View>
                }
                onOpen={() => setPopup(true)}
                onClose={() => setPopup(false)}
                open={popup}
                on={['click']}
                position={['bottom right', 'bottom center']}
              >
                <DayFilterPickerModal
                  getDateSelectedId={(dateSelectedId: string) => {
                    getDateSelectedId(dateSelectedId);
                  }}
                  selectedId={selectedDateId}
                  applyDateRangeFilter={() => {
                    setPopup(false);
                  }}
                />
              </Popup>
            </TouchableOpacity>

            <Image
              source={{ uri: Z_SVGS.DownloadNew }}
              style={{
                width: 24,
                height: 24,
              }}
            />
          </View>
        </View>

        {showSort && (
          <Text
            style={[
              styles.text2,
              {
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              },
            ]}
          >
            {sort === SortTerm.VALUE
              ? 'Value are in Lakh (Rupees)'
              : 'Quantities are in Thousands'}
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, containerStyles]} onLayout={onLayout}>
      <Header />
      <View style={{ marginHorizontal: 10 }}>{component}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.zonoWhite.color,
    borderWidth: 1,
    borderColor: '#DFE0E0',
    borderRadius: 8,
    height: 374,
    minWidth: 560,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    marginHorizontal: 6,
    marginBottom: 10,
  },
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  headerRightSection: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  popupContainer: {
    height: 35,
    width: '100%',
    minWidth: 110,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: '#eaf2f9',
    paddingHorizontal: 5,
    paddingVertical: 2,
    height: 'auto',
    width: 'auto',
    borderColor: '#4481B4',
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 16,
    marginRight: 8,
  },
  select: {
    borderColor: '#c1c0c3',
    borderWidth: 1,
    borderStyle: 'solid',
    paddingHorizontal: 5,
    paddingVertical: 2,
    height: 'auto',
    width: 'auto',
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: '#efefef',
  },
  text: {
    fontSize: 12,
  },
  text2: {
    fontSize: 12,
    marginLeft: 4,
    lineHeight: 6,
    marginBottom: 4,
  },
});
