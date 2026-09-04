import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { ExperienceItem, TextPart } from "@/data/about";

function RichText({ parts }: { parts: TextPart[] }) { return <>{parts.map((part, index) => typeof part === "string" ? part : <strong key={index}>{part.em}</strong>)}</>; }

export function ExperienceAccordion({ items }: { items: ExperienceItem[] }) {
  return <Accordion defaultValue={["experience-0"]} className="experience-list">{items.map((item, index) => <AccordionItem value={`experience-${index}`} className="experience-item" key={`${item.company}-${item.period}`}>
    <AccordionTrigger className="experience-trigger"><span className="period">{item.period}</span><span className="timeline-detail"><span className="role-and-badge"><span>{item.role}</span><span className="brand-badge" data-tone={item.tone}><span className="brand-logo" style={{ width: item.logoWidth, height: item.logoHeight }}><img className="brand-logo-dark" src={item.logo} alt="" width={item.logoWidth} height={item.logoHeight} loading="lazy" /><img className="brand-logo-light" src={item.lightLogo} alt="" width={item.logoWidth} height={item.logoHeight} loading="lazy" /></span></span></span><span className="state-icon" aria-hidden="true"><img className="add-icon" src="/assets/about/add.svg" alt="" width="20" height="20" /><img className="subtract-icon" src="/assets/about/subtract.svg" alt="" width="20" height="20" /></span></span></AccordionTrigger>
    <AccordionContent className="experience-content"><div className="experience-summary"><p>{item.summary}</p><ul>{item.details.map((detail, detailIndex) => <li key={detailIndex}><RichText parts={detail} /></li>)}</ul></div></AccordionContent>
  </AccordionItem>)}</Accordion>;
}
