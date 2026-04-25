import TOCInline from 'pliny/ui/TOCInline'
import Pre from './Pre'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import { Callout } from './mdx/Callout'
import { Accordion } from './mdx/Accordion'
import { Tabs } from './mdx/Tabs'
import { Metric, MetricGrid } from './mdx/Metric'
import { RcaRoot, RcaItem } from './mdx/RCA'
import { Step } from './mdx/Step'
import { Figure } from './mdx/Figure'
import { LinkCard } from './mdx/LinkCard'

import { ResumeSection, ExperienceItem, EducationItem, ActivityItem } from './mdx/Resume'
import Mermaid from './Mermaid'

export const components: MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  pre: Pre,
  table: TableWrapper,
  BlogNewsletterForm,
  Callout,
  Accordion,
  Tabs,
  Metric,
  MetricGrid,
  RcaRoot,
  RcaItem,
  Step,
  Figure,
  LinkCard,
  ResumeSection,
  ExperienceItem,
  EducationItem,
  ActivityItem,
  Mermaid,
}
