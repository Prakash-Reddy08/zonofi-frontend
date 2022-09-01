import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Correct from '../../../../Common/Components/Icons/Correct';
import { useTheme } from 'react-native-paper';

const ItemListLayout = ({
  setSelectedItem,
  item,
  setShowList,
  setShowCheck,
  isBank,
}) => {
  const [selected, setSelected] = useState(false);
  const theme = useTheme() as any;
  const { colors } = theme;
  const styles = makeStyles(colors);
  const handleSelected = () => {
    setSelected(!selected);
    setSelectedItem(item);
    setShowList(false);
    setShowCheck(!selected);
  };
  return (
    <TouchableOpacity onPress={() => handleSelected()} style={styles.itemRow}>
      <View style={styles.itemContainer}>
        <View style={isBank ? styles.bankDetails : styles.branchDetails}>
          {isBank && (
            <Image
              style={styles.logo}
              source={{
                uri:
                  'http://www.logotaglines.com/wp-content/uploads/2016/08/HDFC_Bank_Logo.jpg',
              }}
            />
          )}
          <Text style={isBank ? styles.bankName : styles.branchName}>
            {item.name}
          </Text>
          {!isBank && <Text style={styles.itemSubText}>{item.subText}</Text>}
        </View>
        {selected ? (
          <Correct height="26" width="26" />
        ) : (
          <View style={styles.selectItem} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    itemContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    itemRow: {
      marginTop: '20rem',
      width: '90%',
    },
    logo: {
      height: '30rem',
      width: '30rem',
    },
    bankDetails: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
    branchDetails: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    bankName: {
      color: colors.white,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '15rem',
      marginLeft: '20rem',
      fontWeight: 'bold',
    },
    branchName: {
      color: colors.white,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '15rem',
      fontWeight: 'bold',
    },
    selectItem: {
      borderColor: colors.borderColor1,
      height: '26rem',
      width: '26rem',
      borderRadius: '13rem',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
    },
    itemSubText: {
      color: colors.textColor5,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '10rem',
      lineHeight: '15rem',
    },
  });

export default ItemListLayout;
