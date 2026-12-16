# TIZOOMA — Today Screen Design

**Version:** 2.0  
**Status:** Approved screen specification  
**Date:** 16 December 2026

## Purpose

Today is a calm, practical place to see habits planned for the owner's local day and record what actually happened. It should make a quick check-in easy without implying that every day must be productive.

## Content hierarchy

1. TIZOOMA identity, Settings access and theme control.
2. Local date and a short, neutral welcome.
3. Scheduled habits with clear completion, partial-progress and missed actions.
4. Optional quantity, duration and note fields.
5. Flexible weekly targets, which can be recorded on any eligible active date.
6. A direct route to manage habits, review the calendar or see statistics.

Do not add decorative metric cards, unrelated personal-development summaries, generated motivation, or activity that is not stored.

## Data behavior

- Today's date follows each habit's saved timezone.
- A check-in updates the unique habit/date record rather than duplicating it.
- An unscheduled, paused or rest day is not marked missed by default.
- A weekly-target habit shows sessions so far against its weekly target; it is not counted as a daily planned session.
- When no habits exist, offer one clear create-habit action. When there are no habits due, explain that a clear day is expected.
- Show saved loading and error states; never substitute sample or cached-looking progress when data cannot load.

## Responsive and accessible behavior

- At mobile widths, place the daily habit list before secondary navigation links.
- Allow normal vertical scrolling; do not create nested scroll regions or horizontal page overflow.
- Use semantic headings and labeled controls, keyboard operation, visible focus, reduced-motion support, contrast-safe states and touch-friendly actions.
- Keep the five primary destinations visible in the mobile navigation.

## Visual direction

Apply the Earth & Clay system: editorial Geist typography, warm cream/sand and charcoal/earth-black surfaces, contrast-safe terracotta accents and selective translucent glass. Keep the actual check-in area grounded and highly readable rather than blurring fields or text.
