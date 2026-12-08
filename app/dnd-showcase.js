const imageRoot = "./assets/products/dnd/";

const slides = [
  {
    image: "citadel-console.webp",
    title: "The adventure, at a glance",
    description: "The Blighted Citadel with a party and encounter loaded. Keep characters, enemies, initiative and hit points beside the map, ready for the next turn.",
    alt: "Ull Hexa GM Console showing the Blighted Citadel, four player tokens, three enemies and the initiative panel."
  },
  {
    image: "conditions-initiative.webp",
    title: "Keep track of every condition",
    description: "Open a character’s condition controls directly on the map. Poisoned, restrained and frightened markers help keep the state of the encounter visible, alongside the turn order.",
    alt: "Brom’s condition controls open over the Citadel, with Poisoned selected and condition markers visible in initiative."
  },
  {
    image: "spell-areas.webp",
    title: "Give spells room to work",
    description: "Place, resize and rotate coloured circles, cones and squares to mark spell areas. On the Blighted Farm, a 15-foot radius, a cone, a square and a character aura make the battlefield easier to read.",
    alt: "The Blighted Farm with a red 15-foot spell radius, orange cone, blue square and blue character aura."
  },
  {
    image: "ruler-measurements.webp",
    title: "Measure before you move",
    description: "Check distances directly on the map with the ruler. This measurement across the Blighted Ridge helps you judge movement and range before committing to an action.",
    alt: "A dashed ruler spanning the Blighted Ridge, displaying a distance of 52.9 feet."
  },
  {
    image: "autotrace.webp",
    title: "Autotrace your movement",
    description: "Enable automatic movement measurement and drag a token: the ruler follows, showing the distance as you move. Here, Aria’s route through the Blighted Homestead measures 47.7 feet.",
    alt: "Aria being moved through the Blighted Homestead, with an automatic ruler tracing 47.7 feet from her starting position."
  },
  {
    image: "fog-of-war.webp",
    title: "Reveal the world as you explore",
    description: "Paint and erase fog of war to control what the party can see. Mist covers the unexplored side of the Blighted Cavern while the DM keeps an overview of the encounter.",
    alt: "The Blighted Cavern with the party in a revealed passage and painted mist covering the eastern chambers."
  },
  {
    image: "dice-machine.webp",
    title: "Roll without leaving the table",
    description: "The dice machine sits over the map, with dice from D4 to D100, individual results and a combined total. This roll at the Last Lantern combines a D20 and two D6s.",
    alt: "The dice machine over the Last Lantern map, showing a D20 result of 14 and two D6 results of 6 and 1, totalling 21."
  },
  {
    image: "citadel-floors.webp",
    title: "There is more beneath the roof",
    description: "Uncover buildings and move between their available floors. The Citadel’s headquarters opens into its sewers, with the darkness control setting the mood for what waits below.",
    alt: "The Blighted Citadel’s headquarters on floor minus one, revealing its sewer interior with darkness set to 40 percent."
  }
];

export function renderDndShowcase() {
  const first = slides[0];
  return `
    <section class="dndShowcase">
      <div class="contactIntro dndIntro">
        <div class="dndTitleRow">
          <h2>Ull Hexa GM Console</h2>
          <a class="softActionBtn dndPlay" href="https://ullhexa.com/dnd/" target="_blank" rel="noopener noreferrer" aria-label="Play Ull Hexa GM Console (opens in a new tab)">Play <span aria-hidden="true">↗</span></a>
        </div>
        <p class="dndLead">An independent Game Master Console optimized for Dungeons &amp; Dragons</p>
        <p class="dndDescription">Run your sessions with interactive maps, party and encounter group editors, dice machine, and included spell cards. Made to fit your storylines and ideas, with the freedom to load your own maps, character tokens, image objects and spell cards.</p>
        <p class="dndDescription">Track initiative and conditions, place spell areas, measure movement and reveal the world with fog of war. Use the separate Player Display on a second screen while you manage the session from your console.</p>
        <p class="dndAvailability">Free to use. Runs in your browser.</p>
      </div>

      <section class="dndGallery" tabindex="0" aria-label="Ull Hexa GM Console feature gallery" aria-roledescription="carousel">
        <div class="dndGalleryControls">
          <button class="softActionBtn dndGalleryArrow" type="button" data-gallery-previous aria-label="Previous image" aria-controls="dndGallerySlide"><span aria-hidden="true">←</span></button>
          <p class="dndGalleryCount"><span data-gallery-count>01 / 08</span><span class="dndGalleryHint">Explore the console</span></p>
          <button class="softActionBtn dndGalleryArrow" type="button" data-gallery-next aria-label="Next image" aria-controls="dndGallerySlide"><span aria-hidden="true">→</span></button>
        </div>
        <figure id="dndGallerySlide" class="dndGallerySlide" aria-roledescription="slide" aria-label="1 of ${slides.length}">
          <button class="dndGalleryImageLink" type="button" data-gallery-preview aria-haspopup="dialog" aria-controls="dndPreview" aria-label="Enlarge screenshot: ${first.title}">
            <img class="dndGalleryImage" data-gallery-image src="${imageRoot}${first.image}" alt="${first.alt}" width="1600" height="1000" decoding="async" />
          </button>
          <figcaption class="dndGalleryCaption" aria-live="polite" aria-atomic="true">
            <h3 data-gallery-title>${first.title}</h3>
            <p data-gallery-description>${first.description}</p>
          </figcaption>
        </figure>
      </section>

      <dialog class="skinPreview dndPreview" id="dndPreview" aria-label="Ull Hexa GM Console image viewer">
        <button class="skinPreviewClose" type="button" aria-label="Close image viewer" autofocus>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="m5 5 14 14M19 5 5 19" /></svg>
        </button>
        <div class="skinPreviewStage">
          <button class="skinPreviewArrow" type="button" data-preview-previous aria-label="Previous screenshot">
            <svg width="40" height="64" viewBox="0 0 48 72" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M38 8 10 36 38 64" /></svg>
          </button>
          <img class="skinPreviewImage" alt="" width="1600" height="1000" decoding="async" />
          <button class="skinPreviewArrow" type="button" data-preview-next aria-label="Next screenshot">
            <svg width="40" height="64" viewBox="0 0 48 72" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 8 38 36 10 64" /></svg>
          </button>
        </div>
        <p class="visuallyHidden" data-preview-status aria-live="polite" aria-atomic="true"></p>
      </dialog>

      <footer class="dndNotice">
        <p><strong>Independence notice:</strong> Ull Hexa is not affiliated with, endorsed by, or sponsored by Wizards of the Coast.</p>
        <p>Spell content includes material from SRD 5.2.1, licensed under CC BY 4.0. <a href="https://ullhexa.com/dnd/spell-credits.html" target="_blank" rel="noopener noreferrer">Spell content credits and licence</a>.</p>
      </footer>
    </section>
  `;
}

export function mountDndShowcase(root) {
  const gallery = root.querySelector(".dndGallery");
  if (!gallery) return;
  const image = gallery.querySelector("[data-gallery-image]");
  const opener = gallery.querySelector("[data-gallery-preview]");
  const dialog = root.querySelector("#dndPreview");
  // Keep the fixed viewer independent of the catalogue grid and content frame.
  root.ownerDocument.body.append(dialog);
  const previewImage = dialog.querySelector(".skinPreviewImage");
  const previewStatus = dialog.querySelector("[data-preview-status]");
  const title = gallery.querySelector("[data-gallery-title]");
  const description = gallery.querySelector("[data-gallery-description]");
  const count = gallery.querySelector("[data-gallery-count]");
  const figure = gallery.querySelector(".dndGallerySlide");
  let index = 0;

  const show = next => {
    index = (next + slides.length) % slides.length;
    const slide = slides[index];
    image.src = imageRoot + slide.image;
    image.alt = slide.alt;
    opener.setAttribute("aria-label", `Enlarge screenshot: ${slide.title}`);
    if (dialog.open) {
      previewImage.src = imageRoot + slide.image;
      previewImage.alt = slide.alt;
      previewStatus.textContent = `${slide.title}, ${index + 1} of ${slides.length}`;
    }
    title.textContent = slide.title;
    description.textContent = slide.description;
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    figure.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
  };

  gallery.querySelector("[data-gallery-previous]").addEventListener("click", () => show(index - 1));
  gallery.querySelector("[data-gallery-next]").addEventListener("click", () => show(index + 1));
  const navigateWithKeys = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    show(next);
  };
  gallery.addEventListener("keydown", navigateWithKeys);
  dialog.addEventListener("keydown", navigateWithKeys);
  opener.addEventListener("click", () => {
    if (dialog.open) return;
    dialog.showModal();
    show(index);
  });
  dialog.querySelector("[data-preview-previous]").addEventListener("click", () => show(index - 1));
  dialog.querySelector("[data-preview-next]").addEventListener("click", () => show(index + 1));
  dialog.querySelector(".skinPreviewClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (opener.isConnected) opener.focus({ preventScroll: true });
  });
  let pressedOutside = false;
  dialog.addEventListener("pointerdown", event => { pressedOutside = event.target === dialog; });
  dialog.addEventListener("pointercancel", () => { pressedOutside = false; });
  dialog.addEventListener("click", event => {
    if (pressedOutside && event.target === dialog) dialog.close();
    pressedOutside = false;
  });
  // Release the native modal and scroll lock before a route replaces the page.
  return () => {
    if (dialog.open) dialog.close();
    dialog.remove();
  };
}

// Shared source for the small homepage previews.
export { slides as dndSlides };
