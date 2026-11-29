module.exports = async (rootPath) => {
  const results = await Promise.all([
    require('./collectors/js')(rootPath),
    require('./collectors/ios')(rootPath),
    require('./collectors/android')(rootPath),
  ])
  return results.reduce((a, e) => a.concat(e))
}
