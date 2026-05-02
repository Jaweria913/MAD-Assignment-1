import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Image, 
  StyleSheet,
  ScrollView 
} from 'react-native';
import { globalStyles, lightTheme, darkTheme } from '../globalStyles';

const ProfileScreen = ({ route }) => {
  // Get theme from navigation params (passed from Settings screen)
  const { isDarkMode } = route.params || { isDarkMode: false };
  const theme = isDarkMode ? darkTheme : lightTheme;

  // State for user input
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  return (
    <ScrollView style={[globalStyles.container, theme.container]}>
      <Text style={[globalStyles.title, theme.title]}>
        Profile Screen
      </Text>

      {/* Profile Image from online URL */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
          style={styles.profileImage}
          resizeMode="cover"
        />
      </View>

      {/* Name Input */}
      <Text style={[globalStyles.label, theme.label]}>Name:</Text>
      <TextInput
        style={[globalStyles.input, theme.input]}
        placeholder="Enter your name"
        placeholderTextColor={isDarkMode ? '#aaa' : '#666'}
        value={name}
        onChangeText={(text) => setName(text)}
        inputMode="text"
        keyboardType="default"
      />

      {/* Age Input */}
      <Text style={[globalStyles.label, theme.label]}>Age:</Text>
      <TextInput
        style={[globalStyles.input, theme.input]}
        placeholder="Enter your age"
        placeholderTextColor={isDarkMode ? '#aaa' : '#666'}
        value={age}
        onChangeText={(text) => setAge(text)}
        keyboardType="numeric"
        inputMode="numeric"
      />

      {/* Live Data Display */}
      <View style={[globalStyles.card, theme.card]}>
        <Text style={[globalStyles.displayText, theme.displayText]}>
          Your Information:
        </Text>
        {name ? (
          <Text style={[globalStyles.displayText, theme.displayText]}>
            Name: {name}
          </Text>
        ) : null}
        {age ? (
          <Text style={[globalStyles.displayText, theme.displayText]}>
            Age: {age}
          </Text>
        ) : null}
        {!name && !age ? (
          <Text style={[globalStyles.displayText, theme.displayText]}>
            No data entered yet
          </Text>
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
});

export default ProfileScreen;