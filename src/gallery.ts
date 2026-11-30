// Event photos for the Gallery page. Add image files to src/gallery/ (see the README there).
// While the folder has no photos, the Gallery page isn't built and the menu link is hidden.
const files = import.meta.glob<{ default: ImageMetadata }>('./gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function caption(file: string) {
  const base = file.replace(/^.*\//, '').replace(/\.[^.]+$/, '');
  const m = base.match(/^(\d{4})-(\d{2})-(\d{2})-?(.*)$/);
  const words = (m ? m[4] : base).replace(/[-_]+/g, ' ').trim();
  const text = words ? words.charAt(0).toUpperCase() + words.slice(1) : '';
  const date = m ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : '';
  return [text, date].filter(Boolean).join(', ');
}

export const GALLERY = Object.entries(files)
  .sort(([a], [b]) => b.localeCompare(a))
  .map(([file, mod]) => ({ image: mod.default, caption: caption(file) }));
