import Image from "next/image";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { ClosingStatement } from "@/components/closing-statement";
import { stackGroups, type StackGroup } from "@/data/about";

const [visibleGroup, ...hiddenGroups] = stackGroups;

function StackGroupList({ group }: { group: StackGroup }) {
  return (
    <div className="stack-group">
      <h3>{group.title}</h3>
      <div className="stack-grid">
        {group.items.map((item) => (
          <article className="stack-item" key={`${group.title}-${item.name}`}>
            <Image src={item.icon} alt="" width={48} height={48} />
            <div>
              <h4>{item.name}</h4>
              <p>{item.use}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function StackSection() {
  return (
    <section className="profile-section stack-section" aria-labelledby="stack-title">
      <Accordion className="stack-accordion">
        <AccordionItem className="stack-accordion-item" value="stack-more">
          <div className="section-heading">
            <h2 id="stack-title">Stack</h2>
            <AccordionPrimitive.Header render={<div className="contents" />}>
              <AccordionPrimitive.Trigger className="group/accordion-trigger stack-toggle hover:no-underline">
                <span className="group-aria-expanded/accordion-trigger:hidden">View All</span>
                <span className="hidden group-aria-expanded/accordion-trigger:inline">View Less</span>
                <img src="/assets/about/chevron-up.svg" alt="" width="20" height="20" />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
          </div>
          <div className="stack-groups">
            <StackGroupList group={visibleGroup} />
          </div>
          <AccordionContent className="stack-more">
            <div className="stack-groups stack-groups-more">
              {hiddenGroups.map((group) => (
                <StackGroupList group={group} key={group.title} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <ClosingStatement className="principle" />
    </section>
  );
}
