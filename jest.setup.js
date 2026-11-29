// React 19 の act() を jest の中で使うことを React に伝える
globalThis.IS_REACT_ACT_ENVIRONMENT = true

// react-native は devDependencies に入れず、使うコンポーネントだけをモックする（virtual: true）
jest.mock(
  'react-native',
  () => {
    const React = require('react')

    const MockComponent = (name) => {
      const Component = ({ children, ...props }) => {
        return React.createElement(name, props, children)
      }
      Component.displayName = name
      return Component
    }

    return {
      View: MockComponent('View'),
      Text: MockComponent('Text'),
      FlatList: MockComponent('FlatList'),
      StyleSheet: {
        create: (styles) => styles,
        hairlineWidth: 1,
      },
    }
  },
  { virtual: true },
)
