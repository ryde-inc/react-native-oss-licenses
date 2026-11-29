# react-native-oss-licenses

A license list generator of all your dependencies for react-native applications.

## Installation

```
yarn add -D ryde-inc/react-native-oss-licenses
```

Yarn 2 以降（Berry）では、`ryde-inc/react-native-oss-licenses#<tag>` のような git の指定では入らない。Yarn は git の依存を入れるときにそのリポジトリのパッケージマネージャーで pack するが、pnpm には対応していないため（`Assertion failed: Unsupported workflow` になる）。GitHub の tarball の URL を指定する。

```
yarn add -D https://github.com/ryde-inc/react-native-oss-licenses/archive/refs/tags/<tag>.tar.gz
```

pnpm と npm は git の指定のままで入る。

```
pnpm add -D github:ryde-inc/react-native-oss-licenses#<tag>
```

### iOS

No additional steps are required.

### Android

Install [Gradle License Plugin](https://github.com/jaredsburrows/gradle-license-plugin).

#### Gradle License Plugin Version

| React Native | Gradle | gradle-license-plugin |
| ------------ | ------ | --------------------- |
| 0.72 以前    | 7.x    | 0.8.42                |
| 0.73 以降    | 8.x    | 0.9.6                 |

```android/build.gradle
buildscript {
    // ...
    dependencies {
        // ...
        classpath 'com.jaredsburrows:gradle-license-plugin:0.9.6' // <- ADD
    }
}
```

```android/app/build.gradle
apply plugin: 'com.android.application'
apply plugin: 'com.jaredsburrows.license' // <- ADD

// ...

licenseReport {
    generateHtmlReport = false
    generateJsonReport = true
    copyHtmlReportToAssets = false
    copyJsonReportToAssets = false
}
```

## Usage

```
yarn run react-native-oss-licenses > ./licenses.json
```

## Development

```
pnpm install
pnpm lint
pnpm test
```

## Example

### Using the built-in components

```javascript
import React from 'react'
import { LicenseList } from 'react-native-oss-licenses'
import licenses from './licenses.json'

const LicenseScreen = () => {
  return <LicenseList data={licenses} style={{ flex: 1 }} />
}

export default LicenseScreen
```

### Using custom components

```javascript
import React from 'react'
import { FlatList, Text, View } from 'react-native'
import licenses from './licenses.json'

const LicenseScreen = () => {
  return (
    <FlatList
      data={licenses}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) => (
        <View>
          <Text>{item.project}</Text>
          <Text>{item.license}</Text>
        </View>
      )}
    />
  )
}

export default LicenseScreen
```
