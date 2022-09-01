import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SearchIcon from 'Common/Components/Icons/SearchIcon';

interface HeaderProps {}
export const Header: React.FC<HeaderProps> = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>All Reports</Text>
      </View>
      <View>
        <TouchableOpacity style={styles.searchButton}>
          <SearchIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: '2%',
  },
  heading: {
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    fontSize: 18,
    color: '#FFFFFF',
    lineHeight: 15,
  },
  searchButton: {
    backgroundColor: '#34353E',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
