import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
interface CustomersListProps {
    customersList : any;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  customersList
}) => {
  return (
    <View>
      <Text>CustomersList</Text>
    </View>
  )
}

export default CustomersList

const styles = StyleSheet.create({})