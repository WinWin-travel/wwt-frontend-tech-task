import { ReactNode, useEffect, useId } from 'react'
import { createPortal } from 'react-dom'

import { isTopModal, registerModal } from '../utils/modal'

type ModalProps = {
	children: ReactNode
	onClose(): void
}

export const Modal = ({ children, onClose }: ModalProps) => {
	const id = useId()

	useEffect(() => {
		const modalId = Symbol(id)
		const unregister = registerModal(modalId)

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isTopModal(modalId)) {
				onClose()
			}
		}

		document.addEventListener('keydown', handleKeyDown)

		return () => {
			document.removeEventListener('keydown', handleKeyDown)
			unregister()
		}
	}, [id, onClose])

	const modalRoot = document.getElementById('modal-root')

	if (!modalRoot) {
		return null
	}

	return createPortal(children, modalRoot)
}
