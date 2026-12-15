import type { ComponentType } from 'react'
import { AboutSection } from './about/AboutSection'
import { HeroSection } from './hero/HeroSection'
import { CareerSection } from './career/CareerSection'
import { ChaosSection } from './chaos/ChaosSection'
import { ServicesSection } from './services/ServicesSection'
import { WorkSection } from './work/WorkSection'
import { TechMarquee } from '@/components/fx/TechMarquee'
import { ContactSection } from '@/features/contact/ContactPage'

/**
 * The Home page, in scroll order. Add a section = build it in its own folder (component + css +
 * scene, copy from src/content) and add one line here. Delete a section = remove its line.
 * Each section renders its own <section id> so it can be linked to with /#<id>.
 */
export type HomeSection = { id: string; Component: ComponentType }

export const homeSectionList: HomeSection[] = [
  { id: 'hero', Component: HeroSection },
  { id: 'chaos', Component: ChaosSection },
  { id: 'tools', Component: TechMarquee },
  { id: 'work', Component: WorkSection },
  { id: 'career', Component: CareerSection },
  { id: 'services', Component: ServicesSection },
  { id: 'about', Component: AboutSection },
  // Contact is the last section. /contact stays a page too.
  { id: 'contact', Component: ContactSection },
]
