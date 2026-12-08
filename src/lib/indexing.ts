// Runtime switch: set ALLOW_INDEXING=true in Dokploy's Environment tab to let
// search engines index the site. Anything else (or unset) keeps it hidden.
export const isIndexingAllowed = () => process.env.ALLOW_INDEXING === 'true';

// Runtime switch: set SITE_ENABLED=true to make the public website visible.
// Anything else returns 404. Unset is "on" only under `next dev`.
export const isSiteEnabled = () =>
  process.env.SITE_ENABLED
    ? process.env.SITE_ENABLED === 'true'
    : process.env.NODE_ENV === 'development';
