// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import { initReactI18next } from 'react-i18next'

import { en } from '@shared/i18n/locales/en'
import '@testing-library/jest-dom'
import i18n from 'i18next'
import { afterEach, beforeEach } from 'vitest'

i18n.use(initReactI18next).init({
	lng: 'en',
	fallbackLng: 'en',
	resources: {
		en: {
			translation: en
		}
	},
	interpolation: {
		escapeValue: false
	}
})

beforeEach(() => {
	const modalRoot = document.createElement('div')
	modalRoot.id = 'modal-root'
	document.body.appendChild(modalRoot)
})

afterEach(() => {
	document.body.innerHTML = ''
})
