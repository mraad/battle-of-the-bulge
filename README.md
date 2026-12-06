# The Battle of the Bulge: an animated timeline

An animated, game-like map that explains the Battle of the Bulge (Ardennes, 16 Dec 1944 to 28 Jan 1945). You can follow the front line day by day, from the German breakthrough to the siege of Bastogne, the high-water mark near the Meuse, and the Allied pincer that erased the bulge.

**Live:** https://mraad.github.io/battle-of-the-bulge/ · **Write-up:** [Thunderhead Explorer blog](https://thunderheadxpler.blogspot.com/2026/12/the-battle-of-bulge-as-animated-map.html)

![The map on 24 December 1944: the German-held bulge reaches toward the Meuse, Bastogne is surrounded, and the side panel tells the story of the day.](docs/images/high-water-mark-24-dec.jpg)

It is a single-page vanilla JS app built on the [ArcGIS Maps SDK for JavaScript 5.2](https://developers.arcgis.com/javascript/latest/) (CDN). It has no build step and needs no API key.

## Features

- A morphing front line (German-held ground), interpolated between dated period maps.
- NATO-style unit tokens (US, British, German) that move along their routes. Click one for details.
- Encircled pockets: Schnee Eifel, Peiper at La Gleize, Bastogne, and Celles.
- **Story mode** pauses at 26 key moments with a briefing card. Turn it off to watch the whole battle play through.
- A timeline with chapters and clickable event markers. Keyboard: `Space` plays or pauses, and `←`/`→` go to the previous or next event.
- Weather changes (fog, then clear skies with air strikes and supply drops over Bastogne) and force-strength bars.
- A sources panel and a further-watching list.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

ES modules do not load from `file://`, so serve the folder over HTTP.

Deep links: `?t=8.6` jumps to a day (days since 16 Dec 1944 00:00), `&story=0` turns story mode off, `&play=1` starts playback, and `&intro=0` skips the intro.

## Publish on GitHub Pages

This repo is already published at https://mraad.github.io/battle-of-the-bulge/. To publish a fork:

1. Push this folder to a public GitHub repository.
2. Go to **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `style.css` | Layout, HUD, panels, modals |
| `app.js` | ArcGIS map, rendering, playback, story mode |
| `model.js` | Pure time and geometry model (front morphing, unit positions, formatting) |
| `data.js` | All story data: places, front keyframes, units, events, chapters, forces |
| `test/check-data.js` | Self-check (`npm test`) |
| `docs/images/` | Screenshots used by this README and the blog post |

## Check

```sh
npm test
```

The check confirms that keyframes and tracks are well formed. It also confirms that the animated front never crosses itself, that towns which never fell (Elsenborn, Malmedy, Marche, Dinant, Liège, Echternach) stay Allied, and that Bastogne is surrounded from 20 to 26 Dec and Allied afterwards. Finally, it confirms that units stay on their own side of the line and that dates format the same in every time zone.

## Sources and accuracy

- Narrative, dates and figures come from the Wikipedia article [Battle of the Bulge](https://en.wikipedia.org/wiki/Battle_of_the_Bulge). Dates taken from the Bastogne, Malmedy and Houffalize town articles are marked as such in the text.
- Front lines are traced from the Wikimedia [Wacht am Rhein map](https://commons.wikimedia.org/wiki/File:Wacht_am_Rhein_map_(Opaque).svg) (16, 20 and 25 Dec) and the US Army [Ardennes Counteroffensive map](https://commons.wikimedia.org/wiki/File:Allied_counter-offensive_Ardennes.jpg) (3, 16 and 28 Jan). The days in between are interpolated. **The lines and unit positions are illustrative, not exact.**
- Where the sources disagree (end date 25 or 28 Jan, weather clearing on 23 or 24 Dec, Bastogne cut off on 20 or 21 Dec, who stopped the 2nd Panzer at Foy), the event text says so.
- Place coordinates: ArcGIS World Geocoder. Basemap: Esri World Shaded Relief, World Imagery and World Hillshade.

## License

[MIT](LICENSE) for the code and data in this repository. The basemap tiles (Esri) and the linked sources (Wikipedia, Wikimedia Commons, video producers) keep their own terms.
