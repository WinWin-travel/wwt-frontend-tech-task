const modalsStack: symbol[] = []

export const registerModal = (modalId: symbol) => {
	modalsStack.push(modalId)

	return () => {
		const index = modalsStack.indexOf(modalId)

		if (index !== -1) {
			modalsStack.splice(index, 1)
		}
	}
}

export const isTopModal = (modalId: symbol) => {
	return modalId === modalsStack.at(-1)
}
