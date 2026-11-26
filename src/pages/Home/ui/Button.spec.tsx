import { render, screen } from '@testing-library/react'
import { describe, expect } from 'vitest'

import { Button } from '@pages/Home/ui/Button.tsx'

describe('Button', () => {
	test('renders primary button with correct styles', () => {
		render(<Button variant="primary" />)

		const button = screen.getByRole('button')

		expect(button).toBeVisible()
		expect(button).toHaveClass(
			'w-46 px-2 py-4 rounded-2xl cursor-pointer bg-orange text-white'
		)
	})

	test('renders secondary button with correct styles', () => {
		render(<Button variant="secondary" />)

		const button = screen.getByRole('button')

		expect(button).toBeVisible()
		expect(button).toHaveClass(
			'w-46 px-2 py-4 rounded-2xl cursor-pointer border-black border-2'
		)
	})
})
