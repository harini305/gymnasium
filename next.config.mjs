// Files under these folders are cached for a year: give a file a new name when it changes.
const cache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
export default {
  images: { unoptimized: true },
  poweredByHeader: false,
  headers: async () => ['img', 'video', 'fonts'].map((d) => ({ source: `/${d}/:path*`, headers: cache })),
};
