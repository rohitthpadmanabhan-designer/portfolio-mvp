import Image from "next/image";
import Link from "next/link";

export function WorkCard({
  title,
  description,
  image,
  imageAlt,
  href,
  external = false,
}: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  external?: boolean;
}) {
  const body = (
    <>
      <div className="work-card-media">
        <Image
          className="work-card-image"
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 720px) calc(100vw - 40px), 316px"
        />
      </div>
      <div className="work-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </>
  );

  if (external) {
    return (
      <a className="work-card" href={href} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  }

  return (
    <Link className="work-card" href={href}>
      {body}
    </Link>
  );
}
