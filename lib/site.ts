// Set NEXT_PUBLIC_SITE_URL when the redesign moves to the owner's domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hillsometrails-five.vercel.app').replace(/\/$/, '');
