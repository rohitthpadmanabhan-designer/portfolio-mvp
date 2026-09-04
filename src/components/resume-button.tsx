import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResumeButton() {
  return <a className={cn(buttonVariants({ variant: "outline", size: "sm" }), "resume-button")} href="/rohitth-padmanabhan-resume.pdf" download="Rohitth-Padmanabhan-Resume.pdf"><span className="resume-label">Download Resume</span></a>;
}
