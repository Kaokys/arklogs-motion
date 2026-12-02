---
title: "Design notes: the three looks of Arklogs"
description: "How the blue route map became a layered collage, and what changed when I made a dark version."
date: 2026-12-02
category: Field notes
tags: [Arklogs, Web design, SVG]
cover: /design-notes/collage.webp
coverAlt: "The Arklogs Collage homepage, with cobalt route cards and a cutout hand."
---

Arklogs started with an idea I liked from Arknights: a home page could feel like a board you explore. I used four tilted cards for About Me, Achievements, Projects, and Blog, with the navigation always in reach.

<div class="design-comparison">
  <figure>
    <a href="/design-notes/blueprint.webp"><img src="/design-notes/blueprint.webp" width="1200" height="750" alt="Arklogs Blueprint homepage with a blue route map and pale cards." loading="lazy"></a>
    <figcaption>Blueprint</figcaption>
  </figure>
  <figure>
    <a href="/design-notes/collage.webp"><img src="/design-notes/collage.webp" width="1200" height="750" alt="Arklogs Collage homepage with cobalt cutouts, a grayscale hand, and bright paper." loading="lazy"></a>
    <figcaption>Collage</figcaption>
  </figure>
  <figure>
    <a href="/design-notes/dark-collage.webp"><img src="/design-notes/dark-collage.webp" width="1200" height="750" alt="Arklogs Dark-Blue Collage homepage with dark paper, violet accents, and the same tilted cards." loading="lazy"></a>
    <figcaption>Dark-Blue Collage</figcaption>
  </figure>
</div>

## Blueprint

The blue map is the foundation. I layered fine grids, crossing lines, and reticles behind the cards. The illustrations give each route its own shape. The About card uses a profile silhouette, while Projects gets a stack of circuit-board shapes.

<div class="design-comparison">
  <figure>
    <img src="/atlas-bio.svg" alt="Blueprint profile illustration with a silhouette and drafting lines." loading="lazy">
    <figcaption>About Me route illustration</figcaption>
  </figure>
  <figure>
    <img src="/atlas-prj.svg" alt="Blueprint project illustration with a stack of illustrated circuit boards." loading="lazy">
    <figcaption>Projects route illustration</figcaption>
  </figure>
</div>

## Collage

I kept the four routes and made the board feel more like a poster. Cobalt shapes, halftone fields, and a cutout hand fill the gaps between the cards. The ARK LOGS lettering moves through a short three-frame loop. I reused the same ruler artwork around the other pages to tie them back to Home.

## Dark-Blue Collage

I swapped the bright paper for charcoal and used violet on borders and small controls. A few details took extra passes. The Blog tags needed their own background, the Wallpaper Vault needed darker thumbnail backing, and the Spotify embeds had white slivers around their corners. The dark version kept the same board, so I could switch themes without having to relearn where everything was.

## Where it shows up next

The [ESP32 Spotify Dock](/projects/esp32-spotify-usb-dock/) uses a compact version of the Blueprint look. On a 240 × 240 display, I kept the grid, blue rules, and a large clock, with the track and PC stats in their own rows.
