import PropTypes from 'prop-types'
import React from 'react'
import { FlatList, View } from 'react-native'
import LicenseItem from './LicenseItem'

const LicenseList = ({ data, style = undefined }) => {
  return (
    <View style={style}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <LicenseItem license={item} />}
      />
    </View>
  )
}

LicenseList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      project: PropTypes.string,
      license: PropTypes.string,
    })
  ).isRequired,
  style: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.number,
  ]),
}

export default LicenseList
