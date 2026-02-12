import React from 'react'
import renderer from 'react-test-renderer'
import LicenseItem from '../lib/components/LicenseItem'

describe('LicenseItem', () => {
  it('正しくレンダリングされること', () => {
    const license = {
      project: 'Test Project',
      license: 'MIT',
    }
    const tree = renderer.create(<LicenseItem license={license} />).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
