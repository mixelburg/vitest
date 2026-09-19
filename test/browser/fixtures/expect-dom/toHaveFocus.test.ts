import { expect, test } from 'vitest'
import { render } from './utils'

test('.toHaveFocus', () => {
  const {container} = render(`
      <div>
        <label for="focused">test</label>
        <input id="focused" type="text" />
        <button type="submit" id="not-focused">Not Focused</button>
      </div>`)

  const focused = container.querySelector('#focused') as HTMLInputElement
  const notFocused = container.querySelector('#not-focused')

  document.body.appendChild(container)
  focused.focus()

  expect(focused).toHaveFocus()
  expect(notFocused).not.toHaveFocus()

  expect(() => expect(focused).not.toHaveFocus()).toThrow()
  expect(() => expect(notFocused).toHaveFocus()).toThrow()
})

test('.toHaveFocus inside a shadow root', () => {
  const { container } = render(`<div id="host"></div>`)
  const host = container.querySelector('#host') as HTMLElement
  const shadowRoot = host.attachShadow({ mode: 'open' })
  shadowRoot.innerHTML = `
        <input id="focused" type="text" />
        <button type="submit" id="not-focused">Not Focused</button>`

  const focused = shadowRoot.querySelector('#focused') as HTMLInputElement
  const notFocused = shadowRoot.querySelector('#not-focused')

  focused.focus()

  // the document only sees the host, the focused input is one level down
  expect(document.activeElement).toBe(host)

  expect(focused).toHaveFocus()
  expect(notFocused).not.toHaveFocus()

  expect(() => expect(focused).not.toHaveFocus()).toThrow()
  expect(() => expect(notFocused).toHaveFocus()).toThrow()
})
