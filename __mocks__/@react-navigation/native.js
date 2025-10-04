import React from 'react';

export const NavigationContainer = ({ children }) => React.createElement('NavigationContainer', null, children);

export const useNavigation = () => ({ navigate: () => {} });

export const useRoute = () => ({ params: {} });
