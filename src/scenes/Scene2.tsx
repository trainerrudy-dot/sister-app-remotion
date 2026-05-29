import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

export const Scene2: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Left panel in: frame 20
	// Right panel in: frame 55
	// Hold: ~110–210
	// Aging X: 210–260
	// Disuse glow: 240–300
	// Caption: 300–360
	// Hold: 360–450

	const leftIn = spring({ frame: frame - 20, fps, config: { damping: 160, stiffness: 60 } });
	const rightIn = spring({ frame: frame - 55, fps, config: { damping: 160, stiffness: 60 } });

	const agingFade = interpolate(frame, [210, 260], [1, 0.2], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const crossIn = interpolate(frame, [212, 252], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const crossScale = spring({ frame: frame - 212, fps, config: { damping: 120, stiffness: 280 } });

	const disuseGlow = interpolate(frame, [240, 300], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const captionIn = interpolate(frame, [300, 355], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: BRAND.bgTeal,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 64,
				overflow: 'hidden',
			}}
		>
			{/* Grid */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: [
						'linear-gradient(rgba(3,152,158,0.14) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(3,152,158,0.14) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* AGING panel */}
			<div
				style={{
					opacity: interpolate(leftIn, [0, 1], [0, agingFade]),
					transform: `translateX(${interpolate(leftIn, [0, 1], [-120, 0])}px)`,
					background: 'rgba(10,15,15,0.9)',
					border: `4px solid rgba(240,236,228,0.2)`,
					borderRadius: 28,
					padding: '80px 88px',
					width: 500,
					textAlign: 'center',
					position: 'relative',
					flexShrink: 0,
				}}
			>
				<div
					style={{
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 96,
						letterSpacing: '-0.04em',
						color: `rgba(240,236,228,${agingFade})`,
						marginBottom: 36,
					}}
				>
					AGING
				</div>
				<svg
					width="240"
					height="70"
					style={{ opacity: agingFade * 0.55, display: 'block', margin: '0 auto' }}
				>
					<polyline
						points="0,8 60,20 120,38 180,56 240,66"
						fill="none"
						stroke="rgba(240,236,228,0.6)"
						strokeWidth="4"
						strokeLinecap="round"
					/>
				</svg>

				{crossIn > 0 && (
					<div
						style={{
							position: 'absolute',
							inset: 0,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							opacity: crossIn,
							transform: `scale(${crossScale})`,
						}}
					>
						<span
							style={{
								fontFamily: poppins,
								fontWeight: 800,
								fontSize: 180,
								color: 'rgba(220,70,55,0.75)',
								lineHeight: 1,
							}}
						>
							✕
						</span>
					</div>
				)}
			</div>

			{/* Divider */}
			<div
				style={{
					width: 4,
					height: 320,
					background: 'rgba(240,236,228,0.15)',
					borderRadius: 2,
					flexShrink: 0,
				}}
			/>

			{/* DISUSE panel — single clean text, no overlay */}
			<div
				style={{
					opacity: interpolate(rightIn, [0, 1], [0, 1]),
					transform: `translateX(${interpolate(rightIn, [0, 1], [120, 0])}px)`,
					background: `rgba(2,107,112,${0.35 + disuseGlow * 0.5})`,
					border: `4px solid rgba(3,152,158,${0.25 + disuseGlow * 0.65})`,
					borderRadius: 28,
					padding: '80px 88px',
					width: 500,
					textAlign: 'center',
					flexShrink: 0,
					boxShadow: `0 0 ${disuseGlow * 70}px rgba(3,152,158,0.3)`,
				}}
			>
				<div
					style={{
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 96,
						letterSpacing: '-0.04em',
						color: BRAND.text,
						marginBottom: 32,
					}}
				>
					DISUSE
				</div>
				<div
					style={{
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 52,
						letterSpacing: '0.05em',
						color: BRAND.orange,
						opacity: disuseGlow,
					}}
				>
					IT'S FIXABLE
				</div>
			</div>

			{/* Caption */}
			<div
				style={{
					position: 'absolute',
					bottom: 90,
					left: 0,
					right: 0,
					textAlign: 'center',
					opacity: captionIn,
					transform: `translateY(${interpolate(captionIn, [0, 1], [24, 0])}px)`,
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 52,
					letterSpacing: '-0.01em',
					color: 'rgba(240,236,228,0.6)',
				}}
			>
				THE TRUTH MOST WOMEN ARE NEVER TOLD
			</div>
		</AbsoluteFill>
	);
};
