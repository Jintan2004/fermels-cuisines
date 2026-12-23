export const navItems = [
  ['Our story', '/our-story'],
  ['The menu', '/menu'],
  ['Celebrations', '/celebrations'],
] as const

export type NavItem = (typeof navItems)[number]
