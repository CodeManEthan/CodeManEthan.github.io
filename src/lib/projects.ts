import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export interface ProjectLink {
  label: string;
  href: string;
  external: boolean;
}

/** Every project in list order; `group` narrows it to one list. */
export async function projects(group?: 'selected' | 'more'): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !group || data.group === group);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** The running head's number: 01, 02, ... */
export const number = (p: Project) => String(p.data.order).padStart(2, '0');

export const detailUrl = (p: Project) => `/projects/${p.id}/`;

/** The picture the lists and the project page frame: a made graphic first, then the screenshot. */
export const art = (p: Project) => p.data.image ?? p.data.screenshot;

/** Alt text for `art`; check.mjs makes sure every entry with a picture sets `alt`. */
export const artAlt = (p: Project) => p.data.alt ?? '';

/**
 * The text links under a project: the live demo (Genesis opens its own page on this
 * site), then the source when it is public. An entry with neither links to its write-up.
 */
export function projectLinks(p: Project, { writeUp = true } = {}): ProjectLink[] {
  const { status, repo, demo } = p.data;
  const out: ProjectLink[] = [];
  if (p.id === 'genesis') out.push({ label: 'Open the valley', href: '/genesis/', external: false });
  else if (demo) out.push({ label: 'Live demo', href: demo, external: true });
  if (status === 'public' && repo) out.push({ label: 'Source', href: repo, external: true });
  if (writeUp && out.length === 0) out.push({ label: 'Read the write-up', href: detailUrl(p), external: false });
  return out;
}
