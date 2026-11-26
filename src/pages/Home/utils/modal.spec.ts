import { beforeEach, describe } from 'vitest'

import { isTopModal, registerModal } from '@pages/Home/utils/modal'

describe('registerModal -', () => {
	test('returns an unregister function', () => {
		const modalId = Symbol('modal')

		const unregister = registerModal(modalId)

		expect(unregister).toBeInstanceOf(Function)

		unregister()
	})

	test('registers a modal in the stack', () => {
		const modalId = Symbol('modal')

		registerModal(modalId)

		expect(isTopModal(modalId)).toBe(true)
	})

	test('removes the modal from the stack when unregistered', () => {
		const modalId1 = Symbol('modal1')
		const modalId2 = Symbol('modal2')

		registerModal(modalId1)
		const unregister = registerModal(modalId2)

		unregister()

		expect(isTopModal(modalId1)).toBe(true)
		expect(isTopModal(modalId2)).toBe(false)
	})
})

describe('isTopModal -', () => {
	const modalId1 = Symbol('modalId1')
	const modalId2 = Symbol('modalId2')

	beforeEach(() => {
		registerModal(modalId1)
		registerModal(modalId2)
	})

	test("returns false when the modal is the topmost modal'", () => {
		expect(isTopModal(modalId2)).toBe(true)
	})

	test("returns false when the modal is not the topmost modal'", () => {
		expect(isTopModal(modalId1)).toBe(false)
	})
})
