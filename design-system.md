# Personal Growth Companion — Design System

**Document:** `design-system.md`  
**Version:** 1.0  
**Status:** Approved design direction  
**Date:** 14 December 2026  
**Project:** Personal Growth Companion  

---

## 1. Purpose of this document

This document records the approved visual and user-interface design decisions for the Personal Growth Companion. It is the reference point for designing and implementing the product's screens, components, responsive layouts, and visual behaviour.

The design must support the product's purpose: helping one person understand themselves, manage their goals, develop capabilities, work through challenges, reflect on experiences, and make meaningful progress.

The interface must not look or behave like a conventional habit tracker or a generic AI-generated productivity dashboard.

### Decision status

The visual direction and principles in this document are approved. Exact screen compositions and detailed component specifications will be worked out during screen design, while remaining consistent with this system.

---

## 2. Design vision

### 2.1 Core identity

The product's visual identity is:

**Nature-inspired. Dark. Modern. Refined. Calm. Glassmorphic.**

The experience should feel like a beautiful, peaceful, sophisticated digital environment for reflection, learning, planning, and personal growth. It should feel personal and inviting without becoming decorative, distracting, or overly sentimental.

The intended atmosphere takes inspiration from a quiet forest at dusk: deep natural greens, dark neutral surfaces, subtle lighting, organic photography, and clear typography.

### 2.2 Design philosophy

The design is built around four ideas:

- **Nature provides the atmosphere.** Natural colours and carefully selected photography create a calm and grounded feeling.
- **Glass provides the character.** Restrained glassmorphism adds depth and refinement to selected interface surfaces.
- **Typography provides the personality.** Strong, clean typography makes the interface confident, readable, and easy to navigate.
- **Simplicity provides the elegance.** Clear hierarchy, purposeful content, and generous spacing prevent visual clutter.

### 2.3 The interface should communicate

- Intentional growth rather than task completion.
- Clarity rather than pressure.
- Steady development rather than instant transformation.
- Self-awareness, discipline, and reflection.
- A private, comfortable space that belongs to the user.

---

## 3. Overall visual direction

### 3.1 Approved direction

Use a modern, nature-inspired interface with:

- Dark neutral backgrounds with forest-green undertones.
- A complementary light theme.
- Restrained glassmorphism.
- Evergreen and sage as the main colour identity.
- Large, clean typography.
- Bento-grid composition where it improves information hierarchy.
- Minimal navigation and low visual clutter.
- Carefully selected natural photography in a few meaningful locations.
- Responsive layouts designed mobile-first.
- Subtle, purposeful interactions.

### 3.2 What the product must not resemble

Avoid the appearance of:

- A conventional habit tracker dominated by streaks and checklists.
- A generic SaaS analytics dashboard filled with charts and metrics.
- A template-generated productivity interface.
- A generic AI-generated dashboard or “AI slop” aesthetic.
- A neon, cyberpunk, or overly futuristic interface.
- A decorative landing page that sacrifices everyday usability.

---

## 4. Colour system

The colour system must reflect the product's purpose and natural visual identity. The main palette is based on graphite, forest slate, evergreen, and sage. Supporting colours should remain restrained.

### 4.1 Dark theme — primary theme

The dark theme is the primary visual expression of the product.

| Token / role | Hex value | Usage |
|---|---|---|
| Deep graphite | `#171E1B` | Main application background |
| Forest slate | `#222D28` | Elevated surfaces and panels |
| Elevated surface | `#303C35` | Secondary containers and selected surfaces |
| Soft sage | `#A6C9B1` | Primary accent, selected states, and key actions |
| Primary text | `#F0F4EF` | Main headings and important text |
| Muted text | `#A6B4AA` | Descriptions and supporting text |

The palette should retain a natural green undertone without making the interface look uniformly green. Graphite and slate remain the dominant surfaces; sage is an accent, not a background colour for every component.

### 4.2 Light theme

The light theme must be a considered companion to the dark theme, not a simple colour inversion.

| Token / role | Hex value | Usage |
|---|---|---|
| Soft background | `#F3F5F0` | Main application background |
| White surface | `#FFFFFF` | Cards, panels, and content surfaces |
| Subtle surface | `#E7EDE6` | Secondary containers and selected surfaces |
| Evergreen | `#386B49` | Primary accent and key actions |
| Primary text | `#202C24` | Main headings and important text |
| Muted text | `#68766B` | Descriptions and supporting text |

The light theme should retain the same natural, calm identity as the dark theme. Avoid harsh pure-white page backgrounds and overly saturated green areas.

### 4.3 Supporting accent

A muted amber may be used sparingly for milestones, noteworthy events, or attention indicators. It must not compete with evergreen and sage or become a routine decorative colour.

### 4.4 Colour usage rules

- Use colour to communicate hierarchy, interaction, status, or meaning.
- Keep primary and secondary accents restrained.
- Do not give every card its own accent colour.
- Avoid unnecessary gradients and colour transitions.
- Avoid neon green, glowing purple, electric blue, or other high-saturation accents as the main identity.
- Maintain readable contrast in both themes.
- Use the same semantic colour roles across dark and light themes.

---

## 5. Theme behaviour

The application must provide three appearance options:

1. **Dark mode** — the primary designed theme.
2. **Light mode** — a complete complementary theme.
3. **System** — follows the device or operating-system preference.

### Theme toggle requirements

- Provide a clear theme control in the application settings.
- Make the current theme easy to identify.
- Persist the user's selected preference between visits.
- Apply the selected theme consistently across all screens and components.
- Avoid flashes of the wrong theme during page load where practical.
- Ensure charts, dialogs, menus, forms, borders, and interactive states are themed consistently.

Theme support is a system-wide requirement; it must not be implemented only on the dashboard.

---

## 6. Glassmorphism and surfaces

### 6.1 Approved glass treatment

Glassmorphism is a defining visual characteristic, but it must be restrained and functional.

Use:

- Translucent surface backgrounds.
- Subtle backdrop blur.
- Thin, low-contrast borders.
- Soft and restrained shadows.
- Clear separation between layered surfaces.
- Strong text and control contrast.

### 6.2 Where glass is appropriate

Glass treatment may be used for:

- Selected dashboard panels and bento tiles.
- Floating menus and overlays.
- Dialogs and popovers.
- The companion interface where it improves the sense of depth.
- Selected cards placed over photographic backgrounds.

### 6.3 Where glass should not be forced

Do not apply glass to every component by default. Functional forms, tables, long-form writing areas, and dense information views may use solid or lightly tinted surfaces when that improves readability.

### 6.4 Glassmorphism restrictions

- Do not use excessive blur.
- Do not make text sit on busy or low-contrast surfaces.
- Do not use bright glowing outlines.
- Do not stack many translucent layers without a clear purpose.
- Do not make every card appear to float.
- Do not sacrifice performance or accessibility for the effect.

Glassmorphism should add refinement, not visual noise.

---

## 7. Background imagery and nature elements

### 7.1 Approved use of photography

Background images and natural photography may be used where they add atmosphere or support the meaning of a section. They are not required on every page.

Appropriate subjects include:

- Misty forests and quiet woodland scenes.
- Forests and mountains at dusk.
- Sunlight filtering through trees.
- Calm natural landscapes.
- Close-up natural textures, such as leaves, where appropriate.
- Modern architecture that combines glass and greenery.

### 7.2 Suitable placements

| Area | Potential image treatment | Purpose |
|---|---|---|
| Dashboard welcome area | Subtle landscape image with a dark overlay | Establish the personal atmosphere |
| My Direction | Carefully selected natural landscape | Reinforce purpose, direction, and long-term growth |
| Reflection / Journal | Occasional subdued natural image | Support a calm reflective mood |

These are approved placement principles. The exact image and composition must be chosen during the design of each screen.

### 7.3 Image treatment rules

- Use images selectively and intentionally.
- Use dark overlays or other contrast treatments when text is placed over an image.
- Keep images secondary to the content and controls.
- Select imagery that feels natural, calm, and visually coherent with the palette.
- Optimize image dimensions, format, and loading behaviour for mobile devices.
- Prefer a small number of high-quality, relevant images over many decorative images.

### 7.4 Imagery to avoid

- Random stock images used only to fill empty space.
- Generic motivational photography.
- Artificial-looking AI illustrations.
- Abstract AI-generated wave patterns or decorative blobs.
- Images with excessive visual detail behind text.
- Repetitive nature imagery that makes every page look the same.

---

## 8. Typography

### 8.1 Primary typeface

**Geist Sans** is the approved primary typeface.

Use it consistently for headings, body text, navigation, labels, buttons, and interface controls unless a specific design requirement justifies an exception.

### 8.2 Typographic character

Typography should be:

- Clean and modern.
- Confident without being aggressive.
- Large enough to establish hierarchy.
- Highly readable on mobile screens.
- Consistent across both themes.

### 8.3 Hierarchy

Use a clear hierarchy between:

- Page titles and major section headings.
- Card or panel headings.
- Body copy and descriptions.
- Form labels and navigation labels.
- Metadata and secondary information.

Large headings should be used where they help create focus. Supporting text should remain comfortably readable. Avoid tiny labels and excessive use of uppercase text.

### 8.4 Typography restrictions

- Do not use too many font families or weights.
- Do not shrink text simply to fit an overcrowded layout.
- Avoid long blocks of dense text on overview screens.
- Do not use decorative typefaces for functional interface content.

---

## 9. Layout and composition

### 9.1 Bento-grid approach

Bento-grid composition is an approved layout direction, especially for the dashboard and selected overview screens.

Use different panel sizes to communicate importance. The layout should be intentionally composed rather than a uniform collection of identical cards.

Potential dashboard composition:

- A prominent personal greeting or focus area.
- A major goals and projects area.
- A dedicated companion area.
- Smaller challenge and reflection areas.
- A compact personal development overview.

The exact composition will be established during dashboard design.

### 9.2 Layout rules

- Give important content more space than secondary content.
- Use consistent alignment and spacing.
- Maintain clear visual grouping.
- Avoid excessive card nesting.
- Avoid unnecessary dividers and decorative separators.
- Use whitespace to create hierarchy rather than filling every available area.
- Do not display metrics or charts unless they provide useful information.

### 9.3 Responsive bento grids

Bento layouts must adapt to the available screen size. On mobile, panels should reflow into a clear single-column or appropriately compact arrangement. Do not simply shrink a desktop grid until its content becomes cramped.

---

## 10. Mobile-first and responsive design

### 10.1 Non-negotiable requirement

**The application must be designed mobile-first.** The mobile experience is not a reduced version of desktop; it is a first-class experience.

Design for small screens first, then progressively enhance the layout for tablets and desktop screens.

### 10.2 Mobile experience

The mobile interface must provide:

- A clear and compact navigation system.
- Comfortable touch targets.
- Readable typography without zooming.
- Single-column layouts where appropriate.
- Easy access to goals, journal, and companion features.
- Comfortable long-form writing and reflection.
- Forms that are easy to complete on a phone.
- Responsive bento tiles that reflow naturally.
- The same design quality and visual identity as desktop.

### 10.3 Navigation

The proposed mobile navigation has five primary destinations:

1. Home.
2. Goals.
3. Journal.
4. Companion.
5. More.

The More destination can contain secondary areas such as My Direction, Challenges, Development, and Settings. The navigation should remain simple and predictable. The companion should be easy to reach without navigating through several screens.

Desktop may use a spacious sidebar or another suitable navigation arrangement. The final layout will be confirmed during screen design.

### 10.4 Scrolling and density

The interface should minimize unnecessary scrolling, but it must not force content into an unusably small space just to avoid scrolling.

Approved rules:

- Keep primary overview screens focused and compact.
- Avoid nested scrollbars.
- Avoid horizontal scrolling.
- Do not cram all content into one screen.
- Use focused detail screens for longer content.
- Let long-form journal entries and detailed pages scroll naturally.
- Prioritize essential information and reveal secondary details when needed.

The goal is to remove unnecessary scrolling and clutter, not to prohibit all vertical scrolling.

### 10.5 Desktop experience

Desktop should make good use of available space without becoming crowded. It may use a persistent sidebar, wider content regions, richer goal views, and multi-column bento layouts where helpful.

The desktop experience must remain consistent with the mobile design language.

---

## 11. Navigation and information hierarchy

The interface should make it easy to understand where the user is and what they can do next.

The major product areas are:

- Home / Overview.
- My Direction.
- Goals.
- Challenges.
- Development.
- Journal.
- Companion.
- Settings.

Navigation should be concise. Avoid adding destinations simply because a feature exists. Group related secondary areas where appropriate.

The dashboard should be an entry point into the user's personal development environment, not an analytics wall or a task checklist.

---

## 12. Components and interaction style

### 12.1 Component character

Interface components should feel:

- Clean and contemporary.
- Calm and confident.
- Visually consistent.
- Easy to understand.
- Comfortable to use on touch screens.

Use consistent styles for buttons, inputs, cards, navigation items, dialogs, menus, badges, and feedback messages.

### 12.2 Interaction principles

- Use subtle transitions and animations.
- Provide clear hover, focus, pressed, selected, disabled, and loading states.
- Make interactive elements visibly interactive.
- Keep actions predictable.
- Avoid animation that delays or distracts from the task.
- Respect reduced-motion preferences.

### 12.3 Icons

Use icons only when they improve recognition or navigation. Maintain a consistent icon family and visual weight. Avoid adding decorative icons to every heading or card.

### 12.4 Charts and indicators

Use charts, progress indicators, and status labels only when they communicate something meaningful about the user's development. Do not add graphs, percentages, streak counters, or progress rings merely to make the dashboard look more like a productivity app.

---

## 13. Avoiding generic AI-generated design

The product must have a deliberate visual identity and avoid common generic AI-dashboard patterns.

### Explicitly avoid

- Unnecessary gradient backgrounds.
- Purple-and-blue glowing blobs.
- Neon glows and glowing card borders.
- Abstract AI-generated wave patterns.
- Random decorative dots and geometric patterns.
- Decorative shapes with no product meaning.
- Excessive floating glass cards.
- Artificial-looking illustrations.
- Generic motivational graphics and quotes.
- Unnecessary icons and visual decoration.
- Repetitive stock imagery used as filler.

### Preferred approach

Create visual interest through:

- Strong typography.
- Clear composition.
- Thoughtful bento-grid layouts.
- Natural photography in selected areas.
- Subtle glass surfaces.
- Consistent colour use.
- Spacing and alignment.
- Meaningful content and carefully designed interactions.

The interface should look intentionally designed, not automatically assembled from fashionable effects.

---

## 14. Accessibility and readability

The visual direction must not reduce usability.

Requirements:

- Maintain sufficient contrast for text and controls in both themes.
- Do not rely on colour alone to communicate status.
- Provide visible keyboard focus states.
- Ensure interactive controls can be used with a keyboard where applicable.
- Use accessible labels for inputs and icon-only controls.
- Respect reduced-motion settings.
- Make touch targets comfortable on mobile.
- Ensure text remains readable over background images and glass surfaces.
- Use semantic structure and appropriate accessible names.

Glass effects and photography must always remain secondary to readable content.

---

## 15. Performance and implementation considerations

The design must be practical to implement and performant on everyday devices and mobile networks.

Requirements:

- Optimize background images and use appropriate modern image formats.
- Avoid large images when a smaller crop is sufficient.
- Lazy-load non-critical imagery where appropriate.
- Avoid excessive backdrop blur, stacked shadows, and expensive visual effects.
- Keep animations lightweight.
- Avoid loading decorative assets that do not improve the experience.
- Ensure layouts remain usable when images fail to load.
- Use theme tokens and reusable components rather than duplicating styles for each screen.

Performance is part of the design quality. A beautiful interface that loads slowly or feels heavy is not acceptable.

---

## 16. Screen design sequence

Design and refine the product screens in this order:

1. **Dashboard** — establish the main layout, visual hierarchy, navigation, and overall atmosphere.
2. **My Direction** — vision, values, identity, and long-term aspirations.
3. **Goals** — goals, projects, milestones, and progress.
4. **Challenges** — understand and work through obstacles.
5. **Development** — learning, skills, and personal improvement.
6. **Journal** — writing, reflection, and lessons learned.
7. **Companion** — the conversational interface and contextual assistance.
8. **Settings** — appearance, privacy, and account preferences.

Each major screen must be considered in both dark and light themes and at mobile and desktop sizes.

---

## 17. Design acceptance checklist

A screen or component should not be considered complete until it satisfies the relevant checks below.

### Visual identity

- [ ] Uses the approved nature-inspired visual direction.
- [ ] Uses the correct dark or light theme tokens.
- [ ] Uses Geist Sans consistently.
- [ ] Uses glassmorphism selectively and appropriately.
- [ ] Avoids unnecessary gradients, glows, and decorative patterns.
- [ ] Uses photography only where it adds meaning or atmosphere.

### Layout and usability

- [ ] Has a clear visual hierarchy.
- [ ] Uses space intentionally.
- [ ] Avoids unnecessary cards and repeated containers.
- [ ] Avoids irrelevant charts, metrics, and icons.
- [ ] Makes the primary action or information easy to identify.
- [ ] Avoids unnecessary scrolling and nested scrollbars.

### Responsive behaviour

- [ ] Works on small mobile screens.
- [ ] Has comfortable touch targets.
- [ ] Reflows rather than compresses desktop layouts.
- [ ] Remains clear and usable on tablets and desktops.
- [ ] Does not introduce horizontal scrolling.

### Accessibility and performance

- [ ] Text and controls have sufficient contrast.
- [ ] Focus and interaction states are visible.
- [ ] Reduced-motion preferences are respected.
- [ ] Images are optimized.
- [ ] Visual effects do not make the interface feel slow.
- [ ] Content remains readable over images and translucent surfaces.

---

## 18. Approved design decisions summary

| Area | Approved decision |
|---|---|
| Overall identity | Nature-inspired, dark, modern, refined, calm, glassmorphic |
| Primary theme | Dark neutral with forest-green undertones |
| Secondary theme | Complementary light neutral theme |
| Theme options | Dark, Light, System |
| Main palette | Graphite, forest slate, evergreen, sage, soft white, muted text |
| Supporting accent | Muted amber, used sparingly |
| Primary typeface | Geist Sans |
| Layout style | Bento grid where useful |
| Surface treatment | Restrained glassmorphism |
| Background imagery | Selective natural photography in meaningful sections |
| Mobile strategy | Mobile-first; desktop progressively enhanced |
| Navigation | Minimal; five-destination proposed mobile navigation |
| Scrolling | Minimize unnecessary scrolling; avoid nested and horizontal scrolling |
| Visual effects | Subtle and purposeful |
| Gradients | No unnecessary gradients |
| Decorative patterns | Avoid generic AI-generated patterns and visual filler |
| Icons | Consistent and purposeful |
| Performance | Optimize imagery and effects for mobile devices |
| Accessibility | Readability, contrast, keyboard focus, touch usability, reduced motion |

---

## 19. Final design principle

> Nature gives the platform its atmosphere. Glass gives it its character. Typography gives it its personality. Simplicity gives it its elegance.

Every design decision should support the central purpose of the Personal Growth Companion: creating a calm, beautiful, practical environment that helps the user understand themselves, develop their capabilities, work through challenges, and make meaningful progress.

The interface should not compete for the user's attention. It should help the user focus on what matters.
