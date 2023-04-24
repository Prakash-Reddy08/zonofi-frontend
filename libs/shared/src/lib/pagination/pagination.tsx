import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface PaginationProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      {totalRecords !== 0 && (
        <>
          <Text style={[styles.text, { color: theme.text.primary }]}>
            {`${startRecord} - ${endRecord} of ${totalRecords}`}
          </Text>
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo - 1)}
            disabled={pageNo === 1}
          >
            <Icon
              type="entypo"
              name="chevron-left"
              color={pageNo === 1 ? colors.quartz.color : colors.manatee.color}
              size={25}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo + 1)}
            disabled={pageNo === lastPage}
          >
            <Icon
              type="entypo"
              name="chevron-right"
              color={
                pageNo === lastPage ? colors.quartz.color : colors.manatee.color
              }
              size={25}
            />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', height: 20 },
  text: {
    fontSize: 14,
    // color: colors.white.color,
    ...fontConfig.default.regular,
  },
});

export default Pagination;
