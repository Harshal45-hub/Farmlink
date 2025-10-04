import React from 'react';

export const createBottomTabNavigator = () => {
  const Navigator = ({ children }) => React.createElement('Navigator', null, children);
  const Screen = ({ component: Component }) => React.createElement(Component);
  return { Navigator: ({ children }) => React.createElement('Navigator', null, children), Screen: ({ component: Component }) => React.createElement(Component) };
};
