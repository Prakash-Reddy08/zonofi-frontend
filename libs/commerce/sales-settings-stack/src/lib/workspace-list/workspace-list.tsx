import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
interface WorkspaceListProps {
    workspaceList : any;
}

export const WorkspaceList: React.FC<WorkspaceListProps> = ({
  workspaceList
}) => {
  return (
    <View>
      <Text>workspaceList</Text>
    </View>
  )
}

export default WorkspaceList

const styles = StyleSheet.create({})