// FILE PURPOSE: Reusable logo that splits the profile name into styled name parts.
import { profile } from '@/lib/data'

// Main component/page exported from this file.
export default function Logo() {
  const [first, ...rest] = profile.name.split(' ')
  return (
    <>
      {first} <span className="text-accent-soft">{rest.join(' ')}</span>
    </>
  )
}