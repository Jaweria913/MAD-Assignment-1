import { StyleSheet } from 'react-native';

// Global stylesheet to define common styles for all screens
export const globalStyles = StyleSheet.create({
  // Main container for all screens
  container: {
    flex: 1,
    padding: 20,
  },
  // Title style for all screens
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  // Button style for navigation
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  // Input field style
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginVertical: 10,
    width: '100%',
  },
  // Label style for inputs
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
  },
  // Card style for displaying data
  card: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  // Row for flex layout
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  // Icon container
  iconContainer: {
    marginRight: 10,
  },
  // Text display for live data
  displayText: {
    fontSize: 18,
    marginVertical: 5,
    color: '#333',
  },
});

// Dark theme styles
export const darkTheme = {
  container: {
    backgroundColor: '#121212',
  },
  title: {
    color: '#ffffff',
  },
  input: {
    backgroundColor: '#333',
    borderColor: '#555',
    color: '#fff',
  },
  label: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#2d2d2d',
    borderColor: '#444',
  },
  displayText: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#0056b3',
  },
};

// Light theme styles (default)
export const lightTheme = {
  container: {
    backgroundColor: '#f5f5f5',
  },
  title: {
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
    color: '#000',
  },
  label: {
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderColor: '#eee',
  },
  displayText: {
    color: '#333',
  },
  button: {
    backgroundColor: '#007bff',
  },
};