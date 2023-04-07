import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
interface CustomersGroupsListProps {
    customersGroupsList : any;
}

export const CustomersGroupsList: React.FC<CustomersGroupsListProps> = ({
  customersGroupsList
}) => {
  return (
    <View>
      <Text>CustomersGroupsList</Text>
    </View>
  )
}

export default CustomersGroupsList

const styles = StyleSheet.create({})