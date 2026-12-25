import { act } from 'react'
import { expect, test } from 'vitest'
import { render } from '@/pages/home/ui/test/render'
import App from '../App'

test('Приложение открывает главную страницу в тёмной теме', ({ onTestFinished }) => {
  const { container, unmount } = render(<App />)

  onTestFinished(unmount)
  expect(container.querySelector('#top main #feed')).toBeTruthy()
  expect(container.querySelector('#top')?.classList.contains('light')).toBe(false)
})

test('Два нажатия на переключатель включают светлую тему и возвращают тёмную', ({ onTestFinished }) => {
  const { container, unmount } = render(<App />)
  const toggle = container.querySelector<HTMLButtonElement>('button[aria-label="Сменить тему"]')

  onTestFinished(unmount)
  act(() => toggle?.click())
  expect(container.querySelector('#top.light')).toBeTruthy()

  act(() => toggle?.click())
  expect(container.querySelector('#top')?.classList.contains('light')).toBe(false)
})

test('Ссылка «Наверх» ведёт к корневому элементу приложения', ({ onTestFinished }) => {
  const { container, unmount } = render(<App />)
  const link = container.querySelector<HTMLAnchorElement>('a[aria-label="Наверх"]')

  onTestFinished(unmount)
  expect(link?.hash).toBe('#top')
  expect(document.getElementById('top')).toBe(container.firstElementChild)
})
