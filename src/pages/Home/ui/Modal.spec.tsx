import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, vi } from 'vitest'

import { Modal } from './Modal'

const renderComponent = (onClose = vi.fn()) => {
	return render(
		<Modal onClose={onClose}>
			<div data-testid="modal-content" />
		</Modal>
	)
}

describe('Modal -', () => {
	test('renders its children', () => {
		renderComponent()

		expect(screen.getByTestId('modal-content')).toBeVisible()
	})

	test('closes when Escape is pressed', async () => {
		const user = userEvent.setup()
		const onCloseMock = vi.fn()

		renderComponent(onCloseMock)

		await user.keyboard('{Escape}')

		expect(onCloseMock).toHaveBeenCalledTimes(1)
	})
})
