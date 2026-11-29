export const projects = [
  {
    slug: 'esp32-spotify-usb-dock',
    title: 'ESP32 Spotify USB Dock',
    category: 'Embedded systems',
    summary: 'A USB-powered 240 × 240 display for Spotify playback and PC stats from my Windows desktop.',
    cover: '/spotify-dock-playing.png',
    coverAlt: 'The dock display showing a sample track, playback progress, CPU and RAM usage, and a pixel cat.',
    preview: {
      idle: '/spotify-dock-idle.png',
      idleAlt: 'The dock display at night, waiting for Spotify to play in a browser.',
    },
    tools: ['ESP32', '240 × 240 ST7789', 'Arduino', 'Python', 'USB serial'],
    sections: [
      {
        title: 'Why I switched to USB',
        text: 'I wanted to see what was playing without switching windows. I replaced the old hotspot setup with a USB data cable that powers the ESP32 and carries display updates. The dock needs no Spotify API credentials, and Spotify Web Player still uses the PC’s normal internet connection.',
      },
      {
        title: 'What the screen shows',
        text: 'A Python helper reads the active Windows media session. The display shows the track, artist, playback state, progress, and album art when the browser provides it. It also shows the PC’s local time and date, CPU and RAM usage, and a day or night icon. The renderer shapes Thai text before scrolling long titles.',
      },
      {
        title: 'How the screen stays in sync',
        text: 'The helper renders a 240 × 240 frame and sends only changed eight-row strips at 460,800 baud. The ESP32 checks each strip with CRC32 before drawing it and sends an acknowledgment. The first full screen takes about three seconds according to the build notes. The helper reconnects on the same COM port after an unplug. A different port needs to be selected again.',
      },
      {
        title: 'Running the dock',
        text: 'Flash spotify_usb.ino from Arduino IDE with the Adafruit GFX and ST7789 libraries. Close the Serial Monitor, connect the dock with a USB data cable, then run START_USB_DOCK.cmd and select the ESP32’s COM port. Play Spotify in Chrome or Edge. Pause other browser media if Windows picks the wrong session. The helper also serves a local-only browser preview while it runs.',
      },
    ],
  },
  {
    slug: 'arklogs',
    title: 'Arklogs',
    category: 'Frontend',
    summary: 'My personal archive for projects, cybersecurity write-ups, and experiments in web design.',
    cover: '/arklogs-homepage.webp',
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
