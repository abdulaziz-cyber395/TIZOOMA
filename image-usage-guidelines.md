# Image Usage Guidelines

**Project:** Personal Growth Companion  
**Document:** Image Usage Guidelines  
**Version:** 1.0  
**Status:** Approved project guidance  
**Applies to:** Website photography, decorative backgrounds, textures, and other image assets

---

## 1. Purpose

This document defines how downloaded images should be organized, selected, optimized, and used throughout the Personal Growth Companion.

Images are part of the product's visual identity, but they must support the experience rather than compete with it. The platform should feel like a calm, nature-inspired, modern personal space: refined, welcoming, focused, and comfortable to use frequently.

The guiding principle is:

> Nature creates the atmosphere. The interface provides clarity. The content remains the focus.

This document complements `design-system.md`. It does not replace the colour, typography, layout, glassmorphism, or responsive-design rules already established there.

## 2. What images should contribute

Images should have a clear purpose. They can:

- Establish a calm, nature-inspired atmosphere.
- Give selected sections a distinct visual identity.
- Create visual depth behind carefully chosen content.
- Make the product feel warm and personal rather than sterile.
- Support the meaning of a section, such as direction, reflection, or growth.

Images should not be used simply to fill empty space, make a page look busier, or imitate a design trend.

## 3. The intended visual language

The image style should support the approved visual direction:

- Natural landscapes, forests, foliage, mountains, and subtle organic textures.
- Deep greens, subdued natural tones, and restrained lighting.
- Realistic or photographic imagery rather than generic AI-style abstract artwork.
- A quiet, thoughtful atmosphere rather than dramatic or distracting scenes.
- Images that work alongside graphite, evergreen, sage, and neutral interface colours.

Avoid imagery that introduces strong colours which fight with the established palette. Avoid obvious stock-photo clichés, artificial-looking compositions, random abstract shapes, neon effects, and decorative patterns that have no relationship to the product.

## 4. Where images should be used

Images are reserved for selected areas. Most functional screens should use the design system's solid or translucent surfaces.

| Area | Recommended image use | Reason |
|---|---|---|
| Dashboard welcome area | One restrained landscape background, when it improves the composition | Creates a welcoming first impression and establishes the product's atmosphere |
| My Direction | A landscape or nature image, used selectively | Supports the ideas of purpose, perspective, and long-term direction |
| Journal and reflection | Optional subtle foliage or nature image in a focused writing area | Creates a calm atmosphere without interrupting writing |
| Goals and projects | Usually no background image | Keeps information, milestones, and actions easy to scan |
| Challenges | Usually no background image | Keeps attention on the problem, options, and next steps |
| Development and learning | Images only where they explain or meaningfully support content | Prevents decorative imagery from distracting from learning |
| Companion | Avoid a large photographic background behind the conversation | Keeps messages readable and the interaction focused |
| Settings and forms | No decorative backgrounds | Prioritizes clarity, accessibility, and task completion |

These are usage rules, not a requirement to place an image on every listed screen. A screen should remain clean when no image improves it.

## 5. Image usage by visual role

### 5.1 Atmospheric background images

Use atmospheric images only in selected, bounded regions such as a dashboard welcome panel or a section introduction.

Requirements:

- Apply a dark overlay in dark mode when needed to keep text readable.
- Use an appropriate light overlay, tint, or alternate image in light mode.
- Keep important text away from visually busy areas of the photograph.
- Use `background-position` or `object-position` to preserve the useful focal area on mobile.
- Do not stretch an image beyond its proportions.
- Do not use a large image as the background of every page.
- Ensure the content remains understandable if the image fails to load.

### 5.2 Textures

Textures may be used very sparingly to add subtle depth to a surface. They must not reduce text contrast, create visual noise, or compete with glass panels. A plain surface is preferable when the texture is not clearly improving the design.

### 5.3 Content images

When an image communicates actual information, it must be treated as content rather than decoration. Provide meaningful alternative text and use an image element/component rather than hiding it as a CSS background.

## 6. Relationship with glassmorphism

Photography and glassmorphism must work together without making the interface muddy.

- Use photographs behind selected hero or welcome panels, not behind every card.
- Glass panels should have enough opacity to keep their contents readable.
- Use blur selectively; excessive blur can make the whole page feel hazy.
- Keep borders subtle and shadows restrained.
- Do not add a gradient, glow, blur, and heavy shadow to the same element unless there is a specific design reason.
- Functional cards may use solid surfaces when a photograph underneath would reduce clarity.
- Do not rely on glass transparency alone to distinguish interactive controls.

The photograph should provide atmosphere. The glass panel should provide structure. The text and controls should remain the clearest elements.

## 7. Dark and light theme behaviour

The application supports dark mode, light mode, and system preference. Images must be considered in both themes.

### Dark mode

- Prefer darker, subdued nature imagery.
- Use a charcoal or deep evergreen overlay when necessary.
- Keep primary text soft white and secondary text appropriately muted, following the design tokens.
- Avoid bright image highlights directly behind text or controls.

### Light mode

- Do not assume that a dark-mode image will automatically look right in light mode.
- Use a lighter crop, a separate light-theme asset, a carefully tuned overlay, or a plain surface where appropriate.
- Preserve text contrast and the light theme's clean, natural appearance.
- Do not darken the entire light interface just to reuse one photograph.

### Theme switching

Changing the theme must also update the relevant overlays, surface colours, borders, and text colours. The theme switch must not leave dark-mode text on a light image or light-mode text on a dark image.

## 8. Mobile-first image behaviour

Images must be selected and implemented for small screens first, then adapted to larger layouts.

- Check every background at narrow phone widths as well as tablet and desktop widths.
- Use responsive crops or `object-position` adjustments where the focal subject would otherwise be lost.
- Keep important content out of areas likely to be cropped.
- Avoid loading a very large desktop image when a smaller mobile asset is sufficient.
- Do not introduce horizontal scrolling to display an image.
- Do not let a decorative image make a mobile screen unnecessarily tall.
- Keep text and buttons readable over images at all supported sizes.
- Respect reduced-motion preferences; do not add parallax or animated image effects by default.

A background image is successful only if it works in the actual layout on a phone, not merely in a desktop preview.

## 9. Image impact and trade-offs

Images can improve the product, but they also introduce costs and risks. We should use them deliberately.

| Potential benefit | Potential negative impact | How we manage it |
|---|---|---|
| Creates an inviting atmosphere | Can distract from important content | Restrict images to meaningful areas |
| Makes the visual identity more memorable | Too many images make the interface inconsistent | Use a small, curated image library |
| Adds visual depth to glass panels | Busy images can make text hard to read | Use overlays, crops, and adequate surface opacity |
| Gives sections their own character | Large files can slow page loading | Resize, compress, and use modern formats |
| Makes the platform feel more personal | Different image styles can weaken the visual identity | Follow the approved nature-inspired image direction |
| Supports a calm reflective mood | Images may not suit every user or context | Keep functional content usable without imagery |
| Improves a welcome or introduction area | The wrong crop can look poor on mobile | Test responsive crops and focal positions |

The goal is not to maximize the number of images. The goal is to use a few suitable images where they improve the experience.

## 10. Asset organization

Store website images inside the Next.js `public` directory so they can be referenced with stable root-relative paths.

Recommended structure:

```text
public/
└── images/
    ├── backgrounds/
    │   ├── dashboard-welcome.webp
    │   ├── direction-landscape.webp
    │   └── journal-foliage.webp
    │
    ├── textures/
    │   └── subtle-natural-texture.webp
    │
    └── README.md
```

Do not create folders for categories that have no actual assets. Add folders only when the library grows and a clear need exists.

### Naming rules

Use descriptive, lowercase, hyphen-separated filenames.

Good examples:

- `dashboard-welcome.webp`
- `direction-landscape.webp`
- `journal-foliage.webp`
- `forest-canopy-mobile.webp`

Avoid names such as `IMG_2048.jpg`, `new-image-final2.png`, or `background-copy.webp`.

Keep the original downloaded image separately if it may be needed later. Use optimized copies in the website.

## 11. Asset records and licensing

For every image used in the application, record:

- Filename.
- What screen or component uses it.
- Original source URL.
- Photographer or creator, when available.
- Licence or usage terms.
- Whether the image has been modified or cropped.
- Any mobile or light-theme variant.

Example `public/images/README.md` entry:

```markdown
## dashboard-welcome.webp
- Purpose: Dashboard welcome background
- Source: [Original image URL]
- Creator: [Photographer or creator]
- Licence: [Licence name and source]
- Variants: Desktop and mobile crops, if applicable
- Notes: Dark overlay is applied in the dashboard welcome component
```

Do not assume that an image is free to use because it appears in a search result or can be downloaded. Check the source and applicable licence before using it. Follow any attribution requirements and avoid removing creator information where attribution is required.

## 12. File formats, dimensions, and optimization

Use modern, compressed formats where supported.

Preferred formats:

- **AVIF:** useful when supported and when it provides a meaningful size reduction.
- **WebP:** a practical default for photographic website assets.
- **SVG:** for suitable vector icons or illustrations from trusted sources, not for photographs.
- **PNG:** only when transparency or lossless detail is necessary.
- **JPEG:** acceptable for source files or compatibility cases, but optimize it before shipping.

Guidelines:

- Do not upload original camera-resolution photographs without checking their dimensions and file size.
- Resize images to the maximum size actually needed by their layout.
- Compress photographic images while checking that visible quality remains good.
- Avoid serving a desktop-sized image to a small mobile screen when a smaller variant is sufficient.
- Avoid loading multiple high-resolution backgrounds on the initial screen.
- Lazy-load below-the-fold content images when appropriate.
- Give the main visible welcome image appropriate loading priority when it is important to the initial page rendering.
- Do not lazy-load every image indiscriminately; loading behaviour should reflect the image's position and importance.

There is no single file-size target for every image. The acceptance test is that the image looks good at its displayed size and does not noticeably slow the experience, especially on mobile networks.

## 13. Using images in Next.js

Use Next.js image handling for content images and for image-based layouts where it provides useful sizing and responsive behaviour.

Example content image:

```tsx
import Image from "next/image";

export function DirectionImage() {
  return (
    <Image
      src="/images/backgrounds/direction-landscape.webp"
      alt="Misty green mountains beneath a quiet morning sky"
      width={1200}
      height={800}
      sizes="(max-width: 768px) 100vw, 50vw"
    />
  );
}
```

For a purely decorative background, CSS can be appropriate. Keep the background and its overlay behind the content, and ensure the text remains readable without depending on the photograph.

Example CSS concept:

```css
.welcome-panel {
  background-image:
    linear-gradient(rgba(18, 27, 22, 0.48), rgba(18, 27, 22, 0.72)),
    url("/images/backgrounds/dashboard-welcome.webp");
  background-size: cover;
  background-position: center;
}
```

The overlay above is a functional contrast treatment, not a decorative gradient effect. Keep it restrained and adjust it for each image and theme. If the design-system rules favour a solid overlay instead, use a solid translucent layer.

For responsive backgrounds, use CSS media queries or theme-aware component logic to adjust `background-position` or choose a suitable asset variant. Do not construct image paths dynamically from untrusted user input.

## 14. Accessibility and readability

Images must not make the application harder to use.

- Provide meaningful `alt` text for informative images.
- Use empty alternative text (`alt=""`) for purely decorative images rendered as content elements.
- CSS background images are decorative and do not replace information that must be conveyed to users.
- Check text contrast over every photograph and at every crop.
- Do not place small labels, essential instructions, or important buttons over busy image areas.
- Do not communicate status or meaning through an image or colour alone.
- Ensure focus indicators and interactive controls remain visible above image overlays.
- Avoid motion effects that may cause discomfort; respect reduced-motion settings.

If a section cannot remain readable without a specific image, its content treatment needs to be redesigned.

## 15. Performance and loading behaviour

The product should remain fast on mobile connections.

- Use a small, curated set of images rather than a large gallery.
- Load only the images needed for the current screen.
- Lazy-load non-critical images below the fold.
- Prioritize the image that is genuinely part of the initial visible experience, if applicable.
- Use responsive sizing so the browser does not download unnecessarily large images.
- Avoid video backgrounds and animated photographic backgrounds in the initial version.
- Avoid excessive blur over large image surfaces, as it can be costly to render on some devices.
- Test on a mid-range mobile device and a slower connection, not only on a powerful desktop.

The application must still feel complete and attractive if decorative images are unavailable or delayed. Provide a suitable solid background colour as a fallback.

## 16. Image selection checklist

Before adding an image, confirm:

- [ ] Does this image have a clear purpose in the product?
- [ ] Does it fit the nature-inspired visual direction?
- [ ] Does it complement the evergreen, sage, graphite, and neutral palette?
- [ ] Is its source and licence recorded?
- [ ] Is it being used in a suitable location rather than added for decoration?
- [ ] Does the image remain appropriate in both dark and light themes?
- [ ] Is the focal subject visible on mobile and desktop?
- [ ] Is the text readable over every crop?
- [ ] Has the image been resized and compressed?
- [ ] Does the page remain understandable without the image?

If several answers are no, do not add the image until the problem is resolved.

## 17. Implementation checklist

When integrating the downloaded images into the project:

1. Place the selected, optimized website copies in `public/images/`.
2. Rename files using the naming rules in this document.
3. Record source, creator, and licence details in `public/images/README.md`.
4. Assign each asset a specific role and screen.
5. Test the image with the approved dark and light theme tokens.
6. Tune the crop and focal position for mobile.
7. Add the correct overlay and glass surface treatment, if needed.
8. Check image loading, text contrast, and page performance.
9. Remove any asset that does not add meaningful value.

## 18. Final design rules

These rules apply throughout the project:

1. Use images intentionally, not everywhere.
2. Nature-inspired photography should establish atmosphere, not replace interface design.
3. Keep functional areas clean and easy to scan.
4. Use glassmorphism selectively and preserve readability.
5. Support both dark and light themes.
6. Design image crops for mobile first.
7. Optimize all production assets.
8. Record image sources and licences.
9. Avoid generic AI patterns, random decorations, excessive gradients, and visual clutter.
10. Always prioritize clarity, accessibility, and performance over decoration.

---

**The standard:** Every image must earn its place. If removing an image makes the screen clearer without losing meaning or atmosphere, the image probably should not be there.
