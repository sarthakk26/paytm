import { atom } from 'jotai'

export const userAtom = atom<string | null>(null)
export const isLoggedInAtom = atom((get) => !!get(userAtom))
