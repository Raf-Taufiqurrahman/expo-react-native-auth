import React from 'react';
import { StyleSheet, TextInput } from 'react-native';

const Input = ({...props}) => {
  return (
    <TextInput
        style={styles.input}
        autoCapitalize="none"
        {...props}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
});

export { Input };
