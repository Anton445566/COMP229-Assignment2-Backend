// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import Home from './Home.jsx'

test('Home renders the portfolio introduction and links to Projects', () => {
  render(<Home />, { wrapper: MemoryRouter })

  expect(screen.getByRole('heading', { level: 1, name: "Hi, I'm Anton Nasr" })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'View My Projects' }).getAttribute('href')).toBe('/projects')
})
