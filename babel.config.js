// jest で lib/ の JSX を読むためだけに使う。react-native は jest.setup.js でモックするので、RN の preset は要らない
module.exports = {
  presets: ['@babel/preset-env', '@babel/preset-react'],
}
