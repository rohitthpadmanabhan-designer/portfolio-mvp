import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

export function ProjectRow({
  name,
  description,
  icon,
  href,
  external,
}: {
  name: string
  description: string
  icon: string
  href: string
  external: boolean
}) {
  return (
    <li className="project-row">
      <img src={icon} alt="" width="20" height="20" />
      <p>
        {external ? (
          <a
            className={buttonVariants({ variant: "link", className: "h-auto px-0" })}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
          </a>
        ) : (
          <Link className={buttonVariants({ variant: "link", className: "h-auto px-0" })} href={href}>
            {name}
          </Link>
        )}{" "}
        {description}
      </p>
    </li>
  )
}
