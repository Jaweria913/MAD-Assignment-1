import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ImageBackground, 
  StyleSheet 
} from 'react-native';
import { globalStyles } from '../globalStyles';

const HomeScreen = ({ navigation }) => {
  // Using navigation prop from React Navigation
  
  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800' }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={[globalStyles.title, styles.title]}>
            Student App
          </Text>
          
          {/* Navigation Buttons */}
          <TouchableOpacity 
            style={[globalStyles.button, styles.homeButton]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={globalStyles.buttonText}>Go to Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[globalStyles.button, styles.homeButton]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={globalStyles.buttonText}>Go to Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[globalStyles.button, styles.homeButton]}
            onPress={() => navigation.navigate('Contact')}
          >
            <Text style={globalStyles.buttonText}>Go to Contact</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

// Custom styles for HomeScreen
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for better text visibility
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 36,
    marginBottom: 40,
    fontFamily: 'sans-serif-medium', // Custom font style
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  homeButton: {
    width: '80%',
    backgroundColor: '#4CAF50',
  },
});

export default HomeScreen;