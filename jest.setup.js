jest.mock('react-native', () => {
  const React = require('react')

  const MockComponent = name => {
    /* eslint-disable react/prop-types */
    const Component = ({ children, ...props }) => {
      return React.createElement(name, props, children)
    }
    /* eslint-enable react/prop-types */
    Component.displayName = name
    return Component
  }

  return {
    View: MockComponent('View'),
    Text: MockComponent('Text'),
    FlatList: MockComponent('FlatList'),
    StyleSheet: {
      create: styles => styles,
      hairlineWidth: 1,
    },
  }
})
