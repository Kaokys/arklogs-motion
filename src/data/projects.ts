export const projects = [
  {
    slug: 'esp32-spotify-usb-dock',
    title: 'ESP32 Spotify USB Dock',
    category: 'Embedded systems',
    summary: 'A USB-powered 240 × 240 display for Spotify playback and Windows PC stats, with a Blueprint layout inspired by Arklogs.',
    cover: '/spotify-dock-playing.png',
    coverWidth: 240,
    coverHeight: 240,
    coverAlt: 'The Blueprint dock display showing the clock, a sample track, playback progress, and CPU and RAM meters.',
    preview: {
      idle: '/spotify-dock-idle.png',
      paused: '/spotify-dock-paused.png',
      progress: '/spotify-dock-progress.png',
    },
    tools: ['ESP32', '240 × 240 ST7789', 'Arduino', 'Python', 'USB serial'],
    sections: [
      {
        title: 'Why I switched to USB',
        text: 'I wanted to see what was playing without switching windows. I replaced the old hotspot setup with a USB data cable that powers the ESP32 and carries display updates. The dock needs no Spotify API credentials, and Spotify Web Player still uses the PC’s normal internet connection.',
      },
      {
        title: 'What the screen shows',
        text: 'A Python helper reads the active Windows media session. The display shows the track, artist, playback state, progress, and album art when the browser provides it. The Blueprint layout adds a grid, a local clock and date, and CPU and RAM meters. A vinyl graphic fills in when cover art is unavailable. The renderer shapes Thai and English text and scrolls long track and artist names.',
      },
      {
        title: 'How the screen stays in sync',
        text: 'The helper renders a 240 × 240 frame and sends only changed eight-row strips at 460,800 baud. The ESP32 checks each strip with CRC32 before drawing it and sends an acknowledgment. The first full screen takes about three seconds according to the build notes. The helper reconnects on the same COM port after an unplug. A different port needs to be selected again.',
      },
    ],
  },
  {
    slug: 'arklogs',
    title: 'Arklogs',
    category: 'Frontend',
    summary: 'My personal archive for projects, cybersecurity write-ups, and experiments in web design.',
    cover: '/arklogs-homepage.webp',
    coverWidth: 1280,
    coverHeight: 800,
    coverAlt: 'Screenshot of the live Arklogs homepage with four tilted route cards over a blue map.',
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
