export const workIndexQuery = `*[_type == "workProject" && published == true] | order(order asc, _createdAt desc) {
  "slug": slug.current,
  title,
  description,
  collection,
  "cover": cover.asset->url,
  coverAlt,
  "icon": icon.asset->url,
  href,
  external,
  pageLayout
}`

export const workSlugsQuery = `*[_type == "workProject" && published == true && pageLayout == "template" && defined(slug.current)].slug.current`

export const workBySlugQuery = `*[_type == "workProject" && published == true && slug.current == $slug][0] {
  "slug": slug.current,
  title,
  description,
  collection,
  "cover": cover.asset->url,
  coverAlt,
  href,
  external,
  pageLayout,
  body,
  bodyHtml
}`
