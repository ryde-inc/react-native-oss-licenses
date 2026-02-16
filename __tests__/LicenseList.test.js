import React from 'react'
import renderer from 'react-test-renderer'
import LicenseList from '../lib/components/LicenseList'

describe('LicenseList', () => {
  it('正しくレンダリングされること', () => {
    const data = [
      {
        project: 'Project 1',
        license: 'MIT',
      },
      {
        project: 'Project 2',
        license: 'Apache-2.0',
      },
    ]
    const tree = renderer.create(<LicenseList data={data} />).toJSON()
    expect(tree).toMatchSnapshot()
  })

  it('スタイルが指定された場合に正しくレンダリングされること', () => {
    const data = [
      {
        project: 'Project 1',
        license: 'MIT',
      },
    ]
    const tree = renderer
      .create(<LicenseList data={data} style={{ padding: 10 }} />)
      .toJSON()
    expect(tree).toMatchSnapshot()
  })
})
