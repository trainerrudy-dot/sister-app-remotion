// ═════════════════════════════════════════════════════════════════════════════
//  TEMPLATE: AppReveal
//  Format  : Instagram Reels  —  1080 × 1920  @  30 fps  (900 frames / 30 sec)
//
//  What it does:
//    • Phone spins in from small + far (1 rotation, ~0.7 s), zooms to full size
//    • Teal glow radiates behind the phone on the dark background
//    • Callout cards punch in one at a time with a bouncy slide + breathing pulse
//    • Instagram Reels preview overlay (toggle in Studio Props — never renders)
//
//  To use this template for a new video:
//    1. Copy this file to src/scenes/YourSceneName.tsx
//    2. Rename the exported component (bottom of file) to match the filename
//    3. Fill in SECTION A  — swap the screen recording
//    4. Fill in SECTION B  — write your callout text + frame timing
//    5. Register in Root.tsx (see comment there)
//    6. Add your caption to src/captions.ts
// ═════════════════════════════════════════════════════════════════════════════

import React from 'react';
import {
	AbsoluteFill,
	Easing,
	Video,
	getRemotionEnvironment,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';
import { IG_SAFE } from '../safeZone';

// ─────────────────────────────────────────────────────────────────────────────
//  SECTION A — Screen recording
//  Place your .mp4 in /public and update the filename below.
//  Flip RECORDING_READY to true when the file is in place.
// ─────────────────────────────────────────────────────────────────────────────
const RECORDING_READY = true;
const RECORDING_FILE  = 'screen-recording.mp4'; // ← change this

// ─────────────────────────────────────────────────────────────────────────────
//  Phone frame dimensions  (730 × 1445 fits the 1080 × 1920 canvas with ~175px
//  glow strip on each side — adjust if you need a different size)
// ─────────────────────────────────────────────────────────────────────────────
const PHONE_W = 730;
const PHONE_H = 1445;

// ─────────────────────────────────────────────────────────────────────────────
//  SECTION B — Callout cards
//
//  Rules:
//    • text  : ALL CAPS works best at this font size
//    • start : frame the card slides in  (30 fps — so 30 = 1 second)
//    • end   : frame the card fades out
//    • Leave ~12 frames of gap between one card's end and the next card's start
//    • Total video is 900 frames (30 seconds)
//
//  Structure that works well:
//    Frames   0–430  : Hook  (3–4 short punchy lines)
//    Frames 444–840  : Proof (what your product/service actually does)
//    Frames 840–900  : Clean close (phone only, no text)
// ─────────────────────────────────────────────────────────────────────────────
const CALLOUTS = [
	// ── Hook ─────────────────────────────────────────────────────────────────
	{ text: "YOU'RE OVER 50.",                           start:  30, end: 118 },
	{ text: 'YOUR FITNESS APP NEEDS TO KNOW THAT.',      start: 130, end: 230 },
	{ text: 'BECAUSE OF YOUR INJURIES.',                 start: 242, end: 330 },
	{ text: 'BECAUSE OF YOUR ENERGY.',                   start: 342, end: 430 },
	// ── Proof ────────────────────────────────────────────────────────────────
	{ text: 'YOUR APP SHOULD KNOW WHO YOU ARE.',         start: 444, end: 540 },
	{ text: 'SISTER REMEMBERS YOUR INJURIES.',           start: 554, end: 640 },
	{ text: 'SISTER GIVES YOU CUSTOM WORKOUTS.',         start: 654, end: 740 },
	{ text: 'SISTER KNOWS WHO YOU ARE.',                 start: 754, end: 840 },
];

// ─────────────────────────────────────────────────────────────────────────────
//  Callout card component  (no edits needed here — tweak CALLOUTS above)
// ─────────────────────────────────────────────────────────────────────────────
const Callout: React.FC<{
	text: string;
	frame: number;
	fps: number;
	startFrame: number;
	endFrame: number;
}> = ({ text, frame, fps, startFrame, endFrame }) => {
	if (frame < startFrame - 10 || frame > endFrame + 10) return null;

	const slideIn = spring({
		frame: frame - startFrame,
		fps,
		config: { damping: 52, stiffness: 180 }, // lower damping = bouncy snap
	});
	const fadeOut = interpolate(frame, [endFrame - 18, endFrame], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Gentle breathing scale while card is visible
	const settled = Math.min(1, Math.max(0, (frame - startFrame - 15) / 15));
	const pulse   = 1 + Math.sin((frame - startFrame) * 0.1) * 0.022 * settled;

	// Orange glow builds with the entrance
	const glowPx = interpolate(slideIn, [0, 1], [0, 36]);

	return (
		<div
			style={{
				opacity:   interpolate(slideIn, [0, 1], [0, 1]) * fadeOut,
				transform: `translateY(${interpolate(slideIn, [0, 1], [80, 0])}px) scale(${pulse})`,
				background:   'rgba(6,11,11,0.96)',
				borderLeft:   `10px solid ${BRAND.orange}`,
				borderRadius: 18,
				padding:      '36px 48px',
				fontFamily:   poppins,
				fontWeight:   800,
				fontSize:     88,
				letterSpacing:'-0.02em',
				color:        BRAND.text,
				lineHeight:   1.25,
				boxShadow: [
					`0 0 ${glowPx}px rgba(248,99,0,0.5)`,
					`0 0 ${glowPx * 2}px rgba(248,99,0,0.18)`,
					`inset 0 0 16px rgba(248,99,0,0.05)`,
				].join(','),
			}}
		>
			{text}
		</div>
	);
};

// ─────────────────────────────────────────────────────────────────────────────
//  Main component
//  Props are set in Root.tsx defaultProps and editable in the Studio Props panel
// ─────────────────────────────────────────────────────────────────────────────
export const AppReveal: React.FC<{ showIgOverlay: boolean; caption: string }> = ({ showIgOverlay }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Overlay is preview-only — blocked from renders by isRendering check
	const { isRendering } = getRemotionEnvironment();
	const showOverlay = showIgOverlay && !isRendering;

	// ── Phone entrance ────────────────────────────────────────────────────────
	// Spin: 1 rotation (360°→0°) in 22 frames (~0.7 s), fast brake at the end
	const spinAngle = interpolate(frame, [0, 22], [360, 0], {
		extrapolateLeft:  'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.quad),
	});

	// Scale: tiny → full size, spring starts at frame 15 (mid-spin)
	const scaleSpring = spring({
		frame: frame - 15,
		fps,
		config: { damping: 100, stiffness: 28 },
	});
	const phoneScale = interpolate(scaleSpring, [0, 1], [0.08, 1.0]);

	// Fade in
	const phoneOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft:  'clamp',
		extrapolateRight: 'clamp',
	});

	// Teal glow builds as phone settles
	const glowIn = interpolate(frame, [160, 250], [0, 1], {
		extrapolateLeft:  'clamp',
		extrapolateRight: 'clamp',
	});

	// Placeholder mic pulse (shown when RECORDING_READY = false)
	const micPulse = 0.4 + Math.sin(frame * 0.08) * 0.3;

	return (
		<AbsoluteFill
			style={{
				background: 'radial-gradient(ellipse 900px 700px at center, #041c1e 0%, #0a0f0f 100%)',
				overflow: 'hidden',
			}}
		>
			{/* Subtle teal grid */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: [
						'linear-gradient(rgba(3,152,158,0.07) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(3,152,158,0.07) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '60px 60px',
					pointerEvents: 'none',
				}}
			/>

			{/* Teal radial glow — visible in the margins around the phone */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: `radial-gradient(ellipse 1300px 1600px at center, rgba(3,152,158,${glowIn * 0.22}), transparent 70%)`,
					pointerEvents: 'none',
				}}
			/>

			{/* ── Callout cards — pinned to IG safe zone ───────────────────────── */}
			<div
				style={{
					position: 'absolute',
					top:   IG_SAFE.top,    // below Reels header
					left:  IG_SAFE.left,
					right: IG_SAFE.right,  // left of action buttons
					zIndex: 10,
				}}
			>
				{CALLOUTS.map((c) => (
					<Callout
						key={c.start}
						text={c.text}
						frame={frame}
						fps={fps}
						startFrame={c.start}
						endFrame={c.end}
					/>
				))}
			</div>

			{/* ── Phone ─────────────────────────────────────────────────────────── */}
			<div
				style={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					width: PHONE_W,
					height: PHONE_H,
					opacity: phoneOpacity,
					transform: `translate(-50%, -50%) perspective(1400px) rotateY(${spinAngle}deg) scale(${phoneScale})`,
				}}
			>
				{/* Phone shell */}
				<div
					style={{
						width: '100%',
						height: '100%',
						background: '#0e1414',
						border: '3px solid rgba(3,152,158,0.55)',
						borderRadius: 64,
						overflow: 'hidden',
						position: 'relative',
						boxShadow: [
							'0 0 80px rgba(3,152,158,0.4)',
							'0 0 220px rgba(3,152,158,0.18)',
							'inset 0 0 40px rgba(0,0,0,0.7)',
						].join(','),
					}}
				>
					{/* Top bezel + camera notch */}
					<div
						style={{
							position: 'absolute', top: 0, left: 0, right: 0, height: 80,
							background: '#0e1414', zIndex: 20,
							display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
						}}
					>
						<div style={{ width: 200, height: 42, background: '#080d0d', borderRadius: '0 0 28px 28px' }} />
					</div>

					{/* Screen area */}
					<div
						style={{
							position: 'absolute', top: 80, bottom: 80, left: 14, right: 14,
							overflow: 'hidden', background: '#000',
						}}
					>
						{RECORDING_READY ? (
							<Video
								src={staticFile(RECORDING_FILE)}
								style={{ width: '100%', height: '100%', objectFit: 'contain' }}
							/>
						) : (
							<div
								style={{
									width: '100%', height: '100%',
									background: 'linear-gradient(180deg, #041c1e 0%, #0a1a1a 100%)',
									display: 'flex', flexDirection: 'column',
									alignItems: 'center', justifyContent: 'center', gap: 24,
								}}
							>
								<div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 56, letterSpacing: '-0.03em', color: BRAND.teal }}>
									APP NAME
								</div>
								<div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 24, letterSpacing: '0.06em', color: 'rgba(240,236,228,0.3)', textAlign: 'center', padding: '0 48px', lineHeight: 1.5 }}>
									Add {RECORDING_FILE} to /public to preview
								</div>
								<div style={{ fontSize: 52, opacity: micPulse }}>🎙️</div>
							</div>
						)}
					</div>

					{/* Bottom bezel + home bar */}
					<div
						style={{
							position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
							background: '#0e1414', zIndex: 20,
							display: 'flex', alignItems: 'center', justifyContent: 'center',
						}}
					>
						<div style={{ width: 160, height: 6, background: 'rgba(240,236,228,0.5)', borderRadius: 3 }} />
					</div>
				</div>

				{/* Edge highlight — 3D depth illusion */}
				<div
					style={{
						position: 'absolute', inset: 0, borderRadius: 64,
						background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 45%)',
						pointerEvents: 'none',
					}}
				/>
			</div>

			{/* ── Instagram Reels preview overlay (preview-only, never renders) ── */}
			{showOverlay && (
				<div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 200 }}>
					<div style={{ position: 'absolute', inset: 0, transform: 'translateY(15px)' }}>

						<div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 150, background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)' }} />
						<div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 500, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)' }} />

						<div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 108, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}>
							<span style={{ color: '#fff', fontSize: 52 }}>←</span>
							<span style={{ color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 44, letterSpacing: '0.02em' }}>Reels</span>
							<span style={{ color: '#fff', fontSize: 50 }}>📷</span>
						</div>

						<div style={{ position: 'absolute', right: 22, bottom: 410, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
							<div style={{ width: 108, height: 108, borderRadius: 54, background: 'rgba(255,255,255,0.22)', border: '4px solid #fff', marginBottom: 6 }} />
							<div style={{ textAlign: 'center' }}><div style={{ fontSize: 84, lineHeight: 1 }}>🤍</div><div style={{ color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 34 }}>12.4K</div></div>
							<div style={{ textAlign: 'center' }}><div style={{ fontSize: 80, lineHeight: 1 }}>💬</div><div style={{ color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 34 }}>847</div></div>
							<div style={{ textAlign: 'center' }}><div style={{ color: '#fff', fontSize: 76, lineHeight: 1 }}>➦</div><div style={{ color: '#fff', fontFamily: poppins, fontWeight: 600, fontSize: 34 }}>Share</div></div>
							<div style={{ width: 84, height: 84, borderRadius: 42, background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46 }}>🎵</div>
						</div>

						<div style={{ position: 'absolute', bottom: 148, left: 24, right: 210 }}>
							<div style={{ color: '#fff', fontFamily: poppins, fontWeight: 700, fontSize: 46, marginBottom: 12 }}>@your_handle</div>
							<div style={{ color: 'rgba(255,255,255,0.88)', fontFamily: poppins, fontSize: 32, lineHeight: 1.45, marginBottom: 20 }}>Your caption preview · #hashtags</div>
							<div style={{ color: '#fff', fontFamily: poppins, fontSize: 36, display: 'flex', alignItems: 'center', gap: 12 }}><span>🎵</span><span>Original audio</span></div>
						</div>

						<div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 138, background: 'rgba(0,0,0,0.88)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', paddingBottom: 10 }}>
							{(['🏠','🔍','➕','🎬','👤'] as const).map((icon, i) => (
								<span key={i} style={{ fontSize: 62, opacity: i === 3 ? 1 : 0.45 }}>{icon}</span>
							))}
						</div>

						<div style={{ position: 'absolute', top: IG_SAFE.top - 15, left: IG_SAFE.left, bottom: IG_SAFE.bottom - 15, right: IG_SAFE.right, border: '3px dashed rgba(255,60,60,0.55)', borderRadius: 6 }}>
							<div style={{ position: 'absolute', top: 10, left: 16, color: 'rgba(255,70,70,0.85)', fontFamily: poppins, fontWeight: 700, fontSize: 28, letterSpacing: '0.1em' }}>▲ SAFE ZONE</div>
						</div>

					</div>
				</div>
			)}
		</AbsoluteFill>
	);
};
