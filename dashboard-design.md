# TIZOOMA — Dashboard Design Specification

**Version:** 1.0  
**Status:** Initial screen specification  
**Date:** 14 December 2026

## 1. Dashboard purpose

The dashboard should help the owner orient themselves and decide what is worth attention now. It is not an analytics wall, daily checklist or command centre that demands activity.

The primary question is: **“What matters to me now, and what is one useful next step?”**

## 2. Design priorities

1. Communicate personal ownership and calm focus.
2. Surface useful context without overwhelming the user.
3. Make key actions easy to reach on a phone.
4. Link the dashboard to full feature pages rather than squeezing all functionality into cards.
5. Keep the page useful when there is little or no stored data.

## 3. Recommended content hierarchy

### Primary area: welcome and current focus

- Greeting using the owner's chosen name only if configured.
- Short current-focus statement if one exists.
- Optional nature photograph in a bounded welcome area.
- Clear text overlay and sufficient contrast.
- No rotating quotes or automatically generated motivational messages.

### Main bento areas

| Area | Suggested weight | Content |
|---|---|---|
| Current focus / personal direction | Large | Short current direction or chosen focus |
| Active goals | Large | A small number of active goals and next milestones |
| Companion | Medium | Entry point to start or resume a conversation when enabled |
| Challenges | Medium | One relevant open challenge or a create action |
| Recent reflection | Medium | A short excerpt or date/title, with private text hidden unless appropriate |
| Development | Small/medium | One current skill or learning plan |

The actual grid should be reduced if available data is sparse. Empty cards should not be shown just to fill the design.

## 4. Mobile composition

Mobile is the primary design target.

Order:
1. Top bar: TIZOOMA identity and compact account/settings action.
2. Greeting and current-focus area.
3. One primary action or highlighted goal.
4. Active goals summary.
5. Relevant challenge or recent reflection, whichever is more useful.
6. Companion access.
7. Bottom navigation.

The order may be personalized later, but it must remain predictable. Avoid a large image that pushes useful content far below the first view. Use one-column stacking and compact panel heights.

## 5. Desktop composition

- Sidebar navigation on the left.
- Main content with a clear title and welcome area.
- Bento grid with varied panel sizes.
- Avoid filling empty width with redundant statistics.
- Keep line lengths comfortable; do not stretch text across the full monitor width.

## 6. Image and glass treatments

- Use one selected atmospheric background at most in the initial dashboard view.
- Apply an appropriate overlay and test both themes.
- Do not place long paragraphs over photography.
- Use glass panels selectively; solid panels may be more readable over detailed images.
- Do not add glow, gradients, patterns and heavy blur to the same panel.
- If image loading fails, the panel must remain readable using the base surface colour.

See `image-usage-guidelines.md` for asset licensing, optimization and responsive crops.

## 7. Data rules

- Show only real saved data.
- Never fabricate progress, dates or activity.
- A “current focus” must be explicitly entered or derived transparently from a selected active goal.
- Display dates in the owner's locale/time zone.
- Do not expose long journal passages on the home screen by default.
- Do not count usage frequency as a measure of worth or growth.

## 8. Empty states

Examples:
- No goals: explain that goals capture outcomes that matter; offer “Create a goal”.
- No reflections: offer “Write a reflection”.
- No challenges: offer “Work through a challenge” without implying a problem must exist.
- Companion not configured: explain that AI support is not enabled yet; do not show a fake conversation.

## 9. Interaction rules

- Every bento tile must be clearly interactive if it looks interactive.
- Use a full-card link only when the whole tile has one destination.
- Use explicit action buttons for multiple actions inside a card.
- Provide hover, focus, pressed, loading and disabled states.
- Avoid charts in the first dashboard unless one answers a real question.

## 10. Dashboard acceptance checklist

- At 320–375 CSS px width, content is readable without horizontal scrolling.
- Top-priority content appears early in the page.
- The dashboard does not require nested scrolling.
- Keyboard users can reach all links and controls.
- Theme changes preserve contrast and image readability.
- Empty states look intentional.
- The dashboard remains useful without AI and without a large amount of stored data.
