import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

export const Scene6: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Background: 0–60
	// Line 1: frame 60, opacity 60–120
	// Line 2: frame 150, opacity 150–210
	// Accent line: 260–310
	// Brand mark: 310–370
	// Hold: 370–450

	const bgIn = interpolate(frame, [0, 60], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const line1 = spring({ frame: frame - 60, fps, config: { damping: 160, stiffness: 70 } });
	const line1Opacity = interpolate(frame, [60, 120], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const line2 = spring({ frame: frame - 150, fps, config: { damping: 160, stiffness: 70 } });
	const line2Opacity = interpolate(frame, [150, 210], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const accentLine = interpolate(frame, [260, 310], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const brandIn = interpolate(frame, [310, 365], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(155deg, #041c1e 0%, #0a0f0f 45%, #180a00 100%)`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				overflow: 'hidden',
			}}
		>
			{/* Grid */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: [
						`linear-gradient(rgba(3,152,158,${bgIn * 0.08}) 1px, transparent 1px)`,
						`linear-gradient(90deg, rgba(3,152,158,${bgIn * 0.08}) 1px, transparent 1px)`,
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* Warm center glow */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: `radial-gradient(ellipse 1200px 600px at center, rgba(248,99,0,${bgIn * 0.07}), transparent 70%)`,
					pointerEvents: 'none',
				}}
			/>

			<div
				style={{
					textAlign: 'center',
					position: 'relative',
					padding: '0 80px',
					width: '100%',
				}}
			>
				{/* Line 1 */}
				<div
					style={{
						opacity: line1Opacity,
						transform: `translateY(${interpolate(line1, [0, 1], [80, 0])}px)`,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 112,
						letterSpacing: '-0.04em',
						color: BRAND.text,
						lineHeight: 1.05,
						marginBottom: 16,
					}}
				>
					STRENGTH ISN'T WHAT YOU HAD.
				</div>

				{/* Line 2 — orange gradient */}
				<div
					style={{
						opacity: line2Opacity,
						transform: `translateY(${interpolate(line2, [0, 1], [80, 0])}px)`,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 112,
						letterSpacing: '-0.04em',
						lineHeight: 1.05,
						marginBottom: 52,
						background: `linear-gradient(90deg, ${BRAND.orange}, #ffb060)`,
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
					}}
				>
					IT'S WHAT YOU BUILD NOW.
				</div>

				{/* Accent line */}
				<div
					style={{
						height: 6,
						width: `${accentLine * 860}px`,
						background: `linear-gradient(90deg, ${BRAND.orange}, transparent)`,
						borderRadius: 3,
						margin: '0 auto',
						boxShadow: `0 0 28px ${BRAND.orange}88`,
					}}
				/>

				{/* Brand mark */}
				<div
					style={{
						marginTop: 52,
						opacity: brandIn,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 52,
						letterSpacing: '0.2em',
						color: BRAND.teal,
					}}
				>
					STRONGER WOMAN
				</div>
			</div>
		</AbsoluteFill>
	);
};
