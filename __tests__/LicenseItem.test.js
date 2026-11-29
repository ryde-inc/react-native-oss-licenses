import React from 'react'

import renderer, { act } from 'react-test-renderer'

import { LicenseItem } from '../lib/components/LicenseItem'

// React 19 の react-test-renderer は act の中で描画しないと toJSON() が null になる
const render = (element) => {
  let instance
  act(() => {
    instance = renderer.create(element)
  })
  return instance.toJSON()
}

describe('LicenseItem', () => {
  it('正しくレンダリングされること', () => {
    const license = {
      project: 'Test Project',
      license: 'MIT',
    }
    const tree = render(<LicenseItem license={license} />)
    expect(tree).toMatchSnapshot()
  })
})
