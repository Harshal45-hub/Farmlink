module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@react-navigation/native$': '<rootDir>/__mocks__/@react-navigation/native.js',
    '^@react-navigation/bottom-tabs$': '<rootDir>/__mocks__/@react-navigation/bottom-tabs.js',
    '^react-native-vector-icons/MaterialCommunityIcons$': '<rootDir>/__mocks__/react-native-vector-icons/MaterialCommunityIcons.js',
    '^react-native-vector-icons$': '<rootDir>/__mocks__/react-native-vector-icons.js'
  }
};
