// Links to the sections of the full website. It lives at "/", or at "/nahled" while the "coming soon" sign is on; there the links
// stay on the page, elsewhere (privacy page, 404) they lead to the home page.
const isPreview = (pathname: string) => pathname.replace(/\/$/, '') === '/nahled';

export const homeHref = (pathname: string): string => (isPreview(pathname) ? '/nahled' : '/');
export const sectionHref = (pathname: string, id: string): string => (pathname === '/' || isPreview(pathname) ? `#${id}` : `/#${id}`);
