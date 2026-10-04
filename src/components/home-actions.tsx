import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeActions() {
  return (
    <div className="home-actions">
      <a
        className="home-action home-action-primary"
        href="https://calendar.notion.so/meet/rpadmanabhan/748h4yk8"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Book a Call</span>
        <ChevronRight aria-hidden="true" />
      </a>
      <Button
        variant="secondary"
        nativeButton={false}
        className="home-action-secondary rounded-[8px] active:translate-y-0"
        render={
          <a
            href="/rohitth-padmanabhan-resume.pdf"
            download="Rohitth-Padmanabhan-Resume.pdf"
          />
        }
      >
        <span>Download Resume</span>
      </Button>
    </div>
  );
}
