# Qiko Logo Refinement Brief for Manus

## Objective
Transform the current logo into a unified wordmark where "Qiko" reads as one continuous cohesive design, while preserving the existing stylised Q icon exactly as it is.

## Current State
- Q icon: Blue-to-purple gradient circle with diagonal line and dot (excellent design - DO NOT CHANGE)
- Current implementation: Q icon + separate "iko" text in gradient
- Issue: Reads as icon + text rather than unified wordmark

## Requirements

### Design Specifications
1. **Preserve the Q Icon Completely**
   - Keep the existing gradient (blue-to-purple)
   - Keep the stroke style and proportions
   - Keep the inner diagonal line and dot
   - No changes to shape or visual treatment

2. **Design "iko" Lettering**
   - Match the Q's gradient style exactly (blue-to-purple)
   - Match the stroke weight and rounded geometry of the Q
   - Use the same visual language and thickness
   - Letters should feel like they're drawn with the same "pen" as the Q

3. **Layout & Alignment**
   - Place Q icon flush against the "iko" text (tight but readable kerning)
   - Baseline alignment: circular part of Q and letters i, k, o on same baseline
   - Cap height/x-height consistency across all characters
   - Kerning: gap between Q-i should match gaps between i-k and k-o
   - Visual impression: single, unified logotype reading horizontally as "Qiko"

4. **Background Treatment**
   - Remove white square background around Q
   - Full logo appears on transparent/dark background
   - Complete horizontal lockup: Qiko

### Deliverables

**Version 1: Full Wordmark**
- File: `qiko-logo-wordmark.png`
- Content: "Qiko" as single unified logotype (Q icon + iko letters)
- Usage: Navbar, footer, branding materials
- Background: Transparent

**Version 2: Icon Only**
- File: `qiko-logo-icon.png`
- Content: Q icon unchanged from current design
- Usage: Favicon, app icon, profile picture
- Background: Transparent

## Technical Notes
- Both versions should be SVG or high-resolution PNG (transparent background)
- Gradient should work on both light and dark backgrounds
- Icon version should be square format for favicon use
- Wordmark version should be horizontal rectangular format

## Reference
Current Q icon location: `/home/ubuntu/qiko-landing/client/public/images/qiko-logo-final.png`

## Success Criteria
- "Qiko" reads as a single, cohesive wordmark
- No changes to the Q icon's visual design
- All letters share consistent visual language and weight
- Professional, premium appearance
- Works well at all sizes (favicon to billboard)
