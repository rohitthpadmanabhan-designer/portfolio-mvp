import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"

export function ThoughtWritingLink({
  title,
  href = "/thoughts/writing",
}: {
  title: string
  href?: string
}) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant: "link" }), "h-auto px-0")}
    >
      {title}
    </Link>
  )
}

