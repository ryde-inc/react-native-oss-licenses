import React from 'react'

import renderer, { act } from 'react-test-renderer'

import { LicenseList } from '../lib/components/LicenseList'

// React 19 の react-test-renderer は act の中で描画しないと toJSON() が null になる
const render = (element) => {
  let instance
  act(() => {
    instance = renderer.create(element)
  })
  return instance.toJSON()
}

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
    const tree = render(<LicenseList data={data} />)
    expect(tree).toMatchSnapshot()
  })

  it('スタイルが指定された場合に正しくレンダリングされること', () => {
    const data = [
      {
        project: 'Project 1',
        license: 'MIT',
      },
    ]
    const tree = render(<LicenseList data={data} style={{ padding: 10 }} />)
    expect(tree).toMatchSnapshot()
  })
})
