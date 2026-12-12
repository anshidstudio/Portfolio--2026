// FILE PURPOSE: TypeScript types describing skills and skill groups.
import type { IconType } from 'react-icons'

export type SkillGroup = {
  label: string
  items: { name: string; Icon: IconType; color: string }[]
}