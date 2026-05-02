import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  StyleSheet 
} from 'react-native';
import { globalStyles, lightTheme, darkTheme } from '../globalStyles';

const ContactScreen = ({ route }) => {
  // Get theme from navigation params (passed from Settings screen)
  const { isDarkMode } = route.params || { isDarkMode: false };
  const theme = isDarkMode ? darkTheme : lightTheme;

  // State for email input
  const [email, setEmail] = useState('');

  // Function to handle submit button press
  const handleSubmit = () => {
    if (email) {
      Alert.alert(
        "Email Submitted",
        `Your email (${email}) has been received. We'll contact you soon!`,
        [{ text: "OK" }]
      );
    } else {
      Alert.alert(
        "Error",
        "Please enter an email address",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <View style={[globalStyles.container, theme.container]}>
      <Text style={[globalStyles.title, theme.title]}>
        Contact Screen
      </Text>

      {/* Email Input with Icon */}
      <View style={styles.inputContainer}>
        <Text style={[globalStyles.label, theme.label]}>Email Address:</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.icon}>✉️</Text>
          <TextInput
            style={[globalStyles.input, theme.input, styles.emailInput]}
            placeholder="Enter your email"
            placeholderTextColor={isDarkMode ? '#aaa' : '#666'}
            value={email}
            onChangeText={(text) => setEmail(text)}
            keyboardType="email-address"
            inputMode="email"
            autoCapitalize="none"
          />
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity 
        style={[globalStyles.button, styles.submitButton]}
        onPress={handleSubmit}
      >
        <Text style={globalStyles.buttonText}>Submit</Text>
      </TouchableOpacity>

      {/* Display entered email (optional) */}
      {email ? (
        <View style={[globalStyles.card, theme.card, styles.previewCard]}>
          <Text style={[globalStyles.displayText, theme.displayText]}>
            Email to submit: {email}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  icon: {
    fontSize: 24,
    marginRight: 10,
  },
  emailInput: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#28a745',
    marginTop: 20,
  },
  previewCard: {
    marginTop: 30,
  },
});

export default ContactScreen;