export function usePageTitle(title: string, description?: string) {
  document.title = title;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (meta && description) meta.content = description;
}
