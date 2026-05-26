import { Camera, Heart, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Menu', path: '/menu' },
  { label: 'Contact', path: '/contact' },
]

export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Camera },
  { label: 'Facebook', href: 'https://facebook.com', icon: Heart },
  { label: 'Twitter', href: 'https://twitter.com', icon: Send },
]

export const cafeDetails = {
  phone: '+1 (415) 555-0187',
  email: 'hello@verdantcup.cafe',
  address: '214 Willow Market Street, San Francisco, CA',
}
