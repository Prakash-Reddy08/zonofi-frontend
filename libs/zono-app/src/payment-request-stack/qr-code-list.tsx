import React, { useRef } from 'react';
import { View, FlatList, Image, Text, TouchableOpacity } from 'react-native';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { globalStyles, colors } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { isEmpty } from 'lodash';

interface QRCodeListProps {
  QRcodeData: any[];
  paginationIndex: number;
  setPaginationIndex: (index: number) => void;
  handleSelect: (index: number) => void;
  onAddNewQRPress?: () => void;
  flatlistRef: any;
  onSharePress?: (item: any) => void;
}

const QRCodeList: React.FC<QRCodeListProps> = ({
  QRcodeData = [],
  paginationIndex = 0,
  setPaginationIndex,
  handleSelect,
  onAddNewQRPress,
  flatlistRef,
  onSharePress,
}) => {
  const RenderItem = ({ QRcode, index }) => (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mL16,
        globalStyles.borderWidth1,
        globalStyles.borderRd16,
        {
          borderColor: QRcode.selected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].cloudedPearl,
        },
      ]}
      key={index}
    >
      <TouchableOpacity
        key={index}
        activeOpacity={0.7}
        onPress={() => handleSelect(index)}
      >
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.flexRowAlCenter,
            globalStyles.width100,
            index === 0 ? globalStyles.p16 : globalStyles.p18,
            index === 0
              ? globalStyles.justifyContentSpcbtwn
              : globalStyles.justifyContentFlexEnd,
            {
              zIndex: 999,
            },
          ]}
        >
          {index === 0 && (
            <View
              style={[
                globalStyles.pH6,
                globalStyles.pV4,
                globalStyles.borderRd4,
                globalStyles.borderWidth1,
                {
                  backgroundColor: colors['lightTheme'].cloudedPearl,
                  borderColor: colors['lightTheme'].grayishblue,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {Strings.DEFAULT}
              </Text>
            </View>
          )}

          <Icon
            type={'material-community'}
            name={
              QRcode.selected
                ? 'checkbox-marked-circle'
                : 'checkbox-blank-circle-outline'
            }
            size={20}
            color={colors['lightTheme'].brandiesBlue}
          />
        </View>
        <Image
          key={index}
          style={[
            globalStyles.borderRdTop16,
            {
              width: ACTUAL_WIDTH * 0.7,
              height: ACTUAL_HEIGHT * 0.4,
              resizeMode: 'contain',
            },
          ]}
          source={{ uri: QRcode.file }}
        />
      </TouchableOpacity>
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.borderRdBottom16,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => onSharePress(QRcode)}
          activeOpacity={0.7}
          style={[globalStyles.flexRowAlCenter]}
        >
          <Icon
            type={'entypo'}
            name={'share'}
            size={16}
            color={colors['lightTheme'].brandiesBlue}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mL6,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.SHARE}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.MANAGE}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const Pagination = ({ currentIndex, total }) => (
    <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mV16]}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            globalStyles.borderRd4,
            globalStyles.mH2,
            {
              width: currentIndex === index ? 18 : 8,
              height: 8,
              backgroundColor:
                currentIndex === index
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].lightSlateGray,
            },
          ]}
        />
      ))}
    </View>
  );

  const AddNewQRComponent = () => (
    <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mB18]}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.p4]}
        onPress={onAddNewQRPress}
      >
        <Icon
          type={'entypo'}
          name={'plus'}
          size={16}
          color={colors['lightTheme'].brandiesBlue}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.mL4,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.ADD_NEW_QR}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
      <FlatList
        ref={flatlistRef}
        data={QRcodeData}
        renderItem={({ item: QRcode, index }) => (
          <RenderItem QRcode={QRcode} index={index} />
        )}
        keyExtractor={(item, index) => item.id || index.toString()}
        horizontal
        onMomentumScrollEnd={(event) => {
          const index = Math.floor(
            event.nativeEvent.contentOffset.x / ACTUAL_WIDTH
          );
          setPaginationIndex(index + 1);
        }}
        contentContainerStyle={[globalStyles.pR16]}
        showsHorizontalScrollIndicator={false}
      />
      <Pagination currentIndex={paginationIndex} total={QRcodeData.length} />
      {isEmpty(QRcodeData) && <AddNewQRComponent />}
    </View>
  );
};

export default QRCodeList;
