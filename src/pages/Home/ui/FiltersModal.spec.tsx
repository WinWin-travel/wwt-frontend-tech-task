import filtersData from '@shared/temp/filterData.json'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'

import { FiltersConfig, FiltersModal } from './FiltersModal'

const renderComponent = (props?: {
	isOpen?: boolean
	filters?: Record<string, boolean>
	onApply?(): void
	onChange?(): void
	onClose?(): void
}) => {
	return render(
		<FiltersModal
			filters={props?.filters ?? {}}
			isOpen={props?.isOpen ?? true}
			filtersConfig={filtersData as FiltersConfig}
			onApply={props?.onApply ?? vi.fn()}
			onChange={props?.onChange ?? vi.fn()}
			onClose={props?.onClose ?? vi.fn()}
		/>
	)
}

describe('ApplyFiltersConfirmationModal -', () => {
	test('renders the heading, filters and buttons', () => {
		renderComponent({ filters: { sauna: true, spa: true } })

		expect(
			screen.getByRole('heading', {
				name: 'Filters'
			})
		).toBeVisible()

		expect(
			screen.getByRole('button', {
				name: 'Apply filters'
			})
		).toBeVisible()

		const expectedFilterItems = [
			'Meal options',
			'Rules, Policies, and Payment',
			'Facilities',
			'Bed type',
			'Health, Entertainment, and Sports'
		]
		const filterItems = screen.getAllByRole('heading', { level: 2 })
		expect(filterItems).toHaveLength(expectedFilterItems.length)

		expectedFilterItems.forEach(item => {
			expect(screen.getByRole('heading', { name: item })).toBeVisible()
		})

		const expectedFilters = [
			'Breakfast included',
			'Lunch included',
			'Dinner included',
			'All inclusive',
			'Free cancellation',
			'Pets allowed',
			'Non-Smoking room',
			'Private bathroom',
			'Air conditioning',
			'Heating',
			'Coffee/Tea maker',
			'Shuttle service',
			'Wi-Fi',
			'Parking',
			'Pool',
			'Twin beds',
			'Double Bed',
			'Gym',
			'Spa',
			'Sauna'
		]

		const filters = screen.getAllByRole('checkbox')
		expect(filters).toHaveLength(expectedFilters.length)

		expectedFilters.forEach(filter => {
			expect(screen.getByRole('checkbox', { name: filter })).toBeVisible()
		})

		expect(filters[filters.length - 1]).toBeChecked()
		expect(filters[filters.length - 2]).toBeChecked()
	})

	test('opens the confirmation modal when the Apply filters button is clicked', async () => {
		const user = userEvent.setup()
		const openConfirmationModalMock = vi.fn()

		renderComponent({ onApply: openConfirmationModalMock })

		expect(
			screen.getByRole('heading', {
				name: 'Filters'
			})
		).toBeVisible()

		const applyFiltersButton = screen.getByRole('button', {
			name: 'Apply filters'
		})

		await user.click(applyFiltersButton)

		expect(openConfirmationModalMock).toHaveBeenCalled()
	})

	test('closes when the close button is clicked', async () => {
		const user = userEvent.setup()
		const onCloseMock = vi.fn()

		renderComponent({ onClose: onCloseMock })

		expect(
			screen.getByRole('heading', {
				name: 'Filters'
			})
		).toBeVisible()

		const closeButton = screen.getByRole('button', {
			name: 'Close modal'
		})

		await user.click(closeButton)

		expect(onCloseMock).toHaveBeenCalled()
	})
})
