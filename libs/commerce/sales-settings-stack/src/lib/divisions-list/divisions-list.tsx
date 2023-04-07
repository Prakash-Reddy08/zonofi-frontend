import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
interface DivisionsListProps {
    divisionsList : any;
}

export const DivisionsList: React.FC<DivisionsListProps> = ({
  divisionsList
}) => {
  return (
    <View>
      <Text>divisionsList</Text>
    </View>
  )
}

export default DivisionsList

const styles = StyleSheet.create({})