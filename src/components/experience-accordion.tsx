import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ExperienceItem, TextPart } from "@/data/about";

function RichText({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? part : <strong key={index}>{part.em}</strong>,
      )}
    </>
  );
}

export function ExperienceAccordion({ items }: { items: ExperienceItem[] }) {
  return (
    <Accordion multiple defaultValue={["experience-0"]} className="experience-list grid gap-8">
      {items.map((item, index) => (
        <AccordionItem
          className="experience-item"
          key={`${item.company}-${item.period}`}
          value={`experience-${index}`}
        >
          <AccordionTrigger className="experience-trigger grid grid-cols-[180px_minmax(0,1fr)] items-center hover:no-underline *:data-[slot=accordion-trigger-icon]:hidden">
            <span className="period">{item.period}</span>
            <span className="timeline-detail">
              <span className="role-and-badge">
                <span>{item.role}</span>
                <span className="brand-badge" data-tone={item.tone}>
                  <span className="brand-logo" style={{ width: item.logoWidth, height: item.logoHeight }}>
                    <img
                      className="brand-logo-dark"
                      src={item.logo}
                      alt=""
                      width={item.logoWidth}
                      height={item.logoHeight}
                      loading="lazy"
                    />
                    <img
                      className="brand-logo-light"
                      src={item.lightLogo}
                      alt=""
                      width={item.logoWidth}
                      height={item.logoHeight}
                      loading="lazy"
                    />
                  </span>
                </span>
              </span>
              <span className="state-icon" aria-hidden="true">
                <img
                  className="add-icon ml-auto size-5 shrink-0 group-aria-expanded/accordion-trigger:hidden"
                  src="/assets/about/add.svg"
                  alt=""
                  width="20"
                  height="20"
                />
                <img
                  className="subtract-icon ml-auto hidden size-5 shrink-0 group-aria-expanded/accordion-trigger:inline"
                  src="/assets/about/subtract.svg"
                  alt=""
                  width="20"
                  height="20"
                />
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="experience-content">
            <div className="experience-summary">
              <p>{item.summary}</p>
              <ul>
                {item.details.map((detail, detailIndex) => (
                  <li key={detailIndex}>
                    <RichText parts={detail} />
                  </li>
                ))}
              </ul>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
