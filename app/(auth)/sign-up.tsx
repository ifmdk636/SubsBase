import { View, Text } from 'react-native'
import React from 'react'
import SignIn from './sign-in'
import { Link } from 'expo-router'

const SignUp = () => {
  return (
    <View>
      <Text>Sign-Up</Text>
      <Link href="/(auth)/sign-in" style={{ marginTop: 20, color: 'black' }}>
        Go to Login
      </Link>
    </View>
  )
}

export default SignUp