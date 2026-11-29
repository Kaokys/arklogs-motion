export const projects = [
  {
    slug: 'esp32-spotify-usb-dock',
    title: 'ESP32 Spotify USB Dock',
    category: 'Embedded systems',
    summary: 'A USB-powered desktop display for what’s playing on Spotify and how the PC is doing.',
    cover: '/spotify-usb-dock.svg',
    tools: ['ESP32', '240 × 240 ST7789 display', 'Python', 'USB serial'],
    notes: [
      'A Windows helper reads the browser’s media session and renders the track, artist, progress, and album art when the browser provides it. The display supports Thai text and also shows the local time, CPU and RAM usage, and battery status.',
      'The helper sends only changed eight-row strips over USB serial. The ESP32 checks each strip with CRC32 and acknowledges it. On the same COM port, the helper can reconnect after an unplug.',
      'I chose USB so the dock could work without a hotspot, Spotify API credentials, or a local network server.',
    ],
  },
  {
    slug: 'arklogs',
    title: 'Arklogs',
    category: 'Frontend',
    summary: 'My personal archive for projects, cybersecurity write-ups, and experiments in web design.',
    cover: '/atlas-landscape.svg',
    tools: ['Astro', 'TypeScript', 'CSS', 'SVG'],
    links: [
      { label: 'Explore Arklogs', href: '/' },
      { label: 'View source on GitHub', href: 'https://github.com/Kaokys/arklogs-motion' },
    ],
    notes: [
      'I designed the portfolio around illustrated route cards, a pinned About Me board, and a scrollable magazine-style Blog.',
      'Astro builds the articles from Markdown. The blog offers search, category and tag filters, and an RSS feed.',
    ],
  },
];
