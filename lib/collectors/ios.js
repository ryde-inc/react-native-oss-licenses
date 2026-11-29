const fs = require('node:fs')
const path = require('node:path')
const { globSync } = require('glob')

module.exports = async (rootPath) => {
  const acknowledgements = await readPodsAcknowledgements(rootPath)
  return acknowledgements.PreferenceSpecifiers.filter((dict) => dict.License).map((dict) => ({
    project: dict.Title,
    license: dict.FooterText,
  }))
}

const readPodsAcknowledgements = async (rootPath) => {
  const acknowledgementsPath = detectPodsAcknowledgementsPath(rootPath)
  // plist 4 以降は ESM だけを配っている。Node 18〜20 の require では読めないので import() で読む
  const plist = await import('plist')
  return plist.parse(fs.readFileSync(acknowledgementsPath, 'utf8'))
}

const detectPodsAcknowledgementsPath = (rootPath) => {
  const pattern = path.resolve(
    rootPath,
    './ios/Pods/Target Support Files/Pods-*/Pods-*-acknowledgements.plist',
  )
  // glob 9 以降は結果を並べ替えない。Pods のターゲットが複数あるときに選ぶファイルを変えないよう、
  // glob 7 と同じ並べ方（localeCompare の 'en'）で並べてから先頭を取る
  return globSync(pattern).sort((a, b) => a.localeCompare(b, 'en'))[0]
}
