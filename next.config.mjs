/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Legacy .php URLs, as specified in the design documents' SEO panels.
    // Old links survive in WhatsApp forwards and printed material for years.
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/activity.php", destination: "/activities", permanent: true },
      { source: "/facility.php", destination: "/facilities", permanent: true },
      {
        source: "/principal.php",
        destination: "/our-school/principals-welcome",
        permanent: true,
      },
      { source: "/team.php", destination: "/careers", permanent: true },
      { source: "/photo.php", destination: "/life-at-canvas", permanent: true },
      {
        source: "/activities_img.php",
        destination: "/life-at-canvas",
        permanent: true,
      },
      { source: "/video.php", destination: "/life-at-canvas", permanent: true },
    ];
  },
};

export default nextConfig;
