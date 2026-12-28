import type { APIRoute } from 'astro';
import { componentMarkdown, registry, type RegistryComponent } from '../../lib/registry';

export function getStaticPaths() {
  return registry.map((component) => ({ params: { slug: component.slug }, props: { component } }));
}

export const GET: APIRoute = ({ props }) => new Response(
  componentMarkdown(props.component as RegistryComponent),
  { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
);
