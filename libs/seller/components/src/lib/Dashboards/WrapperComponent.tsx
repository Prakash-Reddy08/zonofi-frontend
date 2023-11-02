import React, { useState } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import {
  Image,
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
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
}
export const WrapperChartComponent: React.FC<Props> = ({
  headerText,
  component,
  onLayout,
  getDateSelectedId,
  selectedDateId,
}) => {
  const [popup, setPopup] = useState(false);
  const { theme } = useContext(ThemeContext);

  const Header = () => {
    return (
      <View style={[styles.header]}>
        <Text style={{ ...theme.fontConfig.bold, fontSize: 14 }}>
          {' '}
          {headerText}
        </Text>
        <View style={[styles.headerRightSection]}>
          <TouchableOpacity>
            <Popup
              trigger={
                <View
                  style={{
                    height: 35,
                    width: '100%',
                    minWidth: 110,
                    borderColor: popup ? '#4481B4' : 'transparent',
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderRadius: 4,
                    flexDirection: 'row',
                    justifyContent: 'center'
                  }}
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
                        color: colors.steelBlue.color,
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
                        color={colors.steelBlue.color}
                      />
                    </View>
                  </View>
                </View>
              }
              onOpen={() => setPopup(true)}
              onClose={() => setPopup(false)}
              open={popup}
              on={['click']}
              position={[ 'bottom right', 'bottom center']}
            >
              <DayFilterPickerModal
                getDateSelectedId={(dateSelectedId: string) => {
                  getDateSelectedId(dateSelectedId);
                }}
                selectedId={selectedDateId}
                applyDateRangeFilter={() => {
                  setPopup(false)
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
    );
  };


  return (
    <View style={[styles.container]} onLayout={onLayout}>
      <Header />
      {component}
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
  },
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  headerRightSection: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
});
