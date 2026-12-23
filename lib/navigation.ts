export const navItems = [
  ['Our story', '/our-story'],
  ['The menu', '/menu'],
  ['Celebrations', '/celebrations'],
  ['Find us', '/find-us'],
] as const

export type NavItem = (typeof navItems)[number]
