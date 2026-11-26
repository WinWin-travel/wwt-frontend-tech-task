import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'

import { App } from './App'

describe('App -', () => {
	test('renders the Filters button', () => {
		render(<App />)

		expect(screen.getByRole('button', { name: 'Filters' })).toBeVisible()
	})

	test('opens the Filters modal when the Filters button ic clicked', async () => {
		const user = userEvent.setup()
		render(<App />)

		await user.click(screen.getByRole('button', { name: 'Filters' }))

		expect(
			screen.getByRole('dialog', {
				name: 'Filters'
			})
		).toBeVisible()
	})
})
