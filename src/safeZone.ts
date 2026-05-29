// ─────────────────────────────────────────────────────────────────────────────
// Instagram Reels safe zone — 1080 × 1920 canvas
//
// These values describe how far content must stay from each canvas edge to
// avoid being covered by Instagram's native UI chrome.
//
// Derived from the overlay in SisterIntro.tsx:
//   • Top bar:   108px tall, shifted down 15px  →  bottom edge at y = 123px
//   • Bottom UI: nav bar (138px) + caption area → starts at y ≈ 1470px
//   • Right col: like / comment / share buttons → 210px wide from right edge
//
// Add a few px of breathing room to each edge so content never kisses the UI.
// ─────────────────────────────────────────────────────────────────────────────

export const IG_SAFE = {
	/** Pixels from the TOP of the canvas — below the Reels header bar */
	top: 130,
	/** Pixels from the BOTTOM of the canvas — above username / caption / nav */
	bottom: 455,
	/** Pixels from the LEFT edge */
	left: 14,
	/** Pixels from the RIGHT edge — left of the like/comment/share column */
	right: 218,
} as const;

/** Usable width inside the safe zone */
export const IG_SAFE_W = 1080 - IG_SAFE.left - IG_SAFE.right; // 848 px

/** Usable height inside the safe zone */
export const IG_SAFE_H = 1920 - IG_SAFE.top - IG_SAFE.bottom; // 1335 px

/**
 * Drop-in style object for an AbsoluteFill child that is pinned to the safe
 * zone.  Use it on any full-bleed text container:
 *
 *   <div style={{ ...IG_SAFE_INSET, position: 'absolute' }}>
 *     …your text…
 *   </div>
 */
export const IG_SAFE_INSET = {
	top:    IG_SAFE.top,
	bottom: IG_SAFE.bottom,
	left:   IG_SAFE.left,
	right:  IG_SAFE.right,
} as const;
