import {
  Accordion as AccordionPrimitive,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface AccordionProps {
  title: string
  children: React.ReactNode
}

export function Accordion({ title, children }: AccordionProps) {
  return (
    <AccordionPrimitive type="single" collapsible className="my-4 w-full sm:my-6">
      <AccordionItem value="item-1">
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </AccordionPrimitive>
  )
}
