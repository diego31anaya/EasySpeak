import { Button, View, Text } from 'react-native'
import React from 'react'
import { useAuth } from '@/providers/AuthProvider'

export default function Index() {
  const { signOut } = useAuth()

  return (
    <View style={{flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <Text>index</Text>
      <Button title="Sign out" onPress={() => signOut()} />
    </View>
  )
}

