import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'

import { ApplyFiltersConfirmationModal } from './ApplyFiltersConfirmationModal'

const renderComponent = (props?: {
	isOpen?: boolean
	onApply?(): void
	onClose?(): void
	onUseOldFilters?(): void
}) => {
	return render(
		<ApplyFiltersConfirmationModal
			isOpen={props?.isOpen ?? true}
			onApply={props?.onApply ?? vi.fn()}
			onClose={props?.onClose ?? vi.fn()}
			onUseOldFilters={props?.onUseOldFilters ?? vi.fn()}
		/>
	)
}

describe('ApplyFiltersConfirmationModal -', () => {
	test('renders the heading and buttons', () => {
		renderComponent()

		expect(
			screen.getByRole('heading', {
				name: 'Do you want to apply new filters?'
			})
		).toBeVisible()
		expect(
			screen.getByRole('button', {
				name: 'Use old filters'
			})
		).toBeVisible()
		expect(
			screen.getByRole('button', {
				name: 'Apply new filters'
			})
		).toBeVisible()
	})

	test('uses old filters when the Use old filters button is clicked', async () => {
		const user = userEvent.setup()
		const onUseOldFiltersMock = vi.fn()

		renderComponent({ onUseOldFilters: onUseOldFiltersMock })

		expect(
			screen.getByRole('heading', {
				name: 'Do you want to apply new filters?'
			})
		).toBeVisible()

		const useOldFiltersButton = screen.getByRole('button', {
			name: 'Use old filters'
		})

		await user.click(useOldFiltersButton)

		expect(onUseOldFiltersMock).toHaveBeenCalled()
	})

	test('applies new filters when the Apply new filters button is clicked', async () => {
		const user = userEvent.setup()
		const onApplyMock = vi.fn()

		renderComponent({ onApply: onApplyMock })

		expect(
			screen.getByRole('heading', {
				name: 'Do you want to apply new filters?'
			})
		).toBeVisible()

		const applyNewFiltersButton = screen.getByRole('button', {
			name: 'Apply new filters'
		})

		await user.click(applyNewFiltersButton)

		expect(onApplyMock).toHaveBeenCalled()
	})

	test('closes when the close button is clicked', async () => {
		const user = userEvent.setup()
		const onCloseMock = vi.fn()

		renderComponent({ onClose: onCloseMock })

		expect(
			screen.getByRole('heading', {
				name: 'Do you want to apply new filters?'
			})
		).toBeVisible()

		const closeButton = screen.getByRole('button', {
			name: 'Close modal'
		})

		await user.click(closeButton)

		expect(onCloseMock).toHaveBeenCalled()
	})
})
