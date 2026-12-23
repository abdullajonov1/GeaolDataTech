// Set to true to bring the careers section (pages, nav links, sitemap, application API) back online.
export const CAREERS_ENABLED = false

export function isNavSlugVisible(slug: string): boolean {
  return CAREERS_ENABLED || slug !== 'careers'
}
