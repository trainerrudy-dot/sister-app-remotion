import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

export const Scene5: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Label: frame 10
	// "BE CAREFUL": fades in 40–100, out 130–200
	// Barbell: frame 155, glow 165–250
	// "SHE LIFTED IT.": frame 215
	// Subtitle: 215–290
	// Hold: 290–450

	const labelIn = spring({ frame: frame - 10, fps, config: { damping: 200, stiffness: 70 } });

	const beCarefulIn = interpolate(frame, [40, 100], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const beCarefulOut = interpolate(frame, [130, 200], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const barbellIn = spring({ frame: frame - 155, fps, config: { damping: 180, stiffness: 60 } });
	const barbellGlow = interpolate(frame, [165, 250], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const statementIn = spring({ frame: frame - 215, fps, config: { damping: 140, stiffness: 80 } });
	const statementOpacity = interpolate(frame, [215, 270], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const vignette = interpolate(frame, [130, 200], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(ellipse 1400px 900px at center, #1e0f00 0%, ${BRAND.background} 70%)`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				overflow: 'hidden',
			}}
		>
			{/* Orange grid */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: [
						'linear-gradient(rgba(248,99,0,0.08) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(248,99,0,0.08) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* Vignette */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: `radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,${vignette * 0.65}) 100%)`,
					pointerEvents: 'none',
				}}
			/>

			{/* Reason label */}
			<div
				style={{
					position: 'absolute',
					top: 88,
					left: 110,
					opacity: interpolate(labelIn, [0, 1], [0, 1]),
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 52,
					letterSpacing: '0.14em',
					color: BRAND.orange,
				}}
			>
				REASON 03
			</div>

			{/* "BE CAREFUL" — the old story, fading away */}
			<div
				style={{
					position: 'absolute',
					opacity: beCarefulIn * beCarefulOut,
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 140,
					letterSpacing: '-0.04em',
					color: 'rgba(240,236,228,0.07)',
					userSelect: 'none',
					textAlign: 'center',
				}}
			>
				BE CAREFUL
			</div>

			{/* Barbell */}
			<div
				style={{
					opacity: interpolate(barbellIn, [0, 1], [0, 1]),
					transform: `scale(${barbellIn}) translateY(${interpolate(statementIn, [0, 1], [0, -100])}px)`,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						fontSize: 120,
						filter: `drop-shadow(0 0 ${barbellGlow * 56}px ${BRAND.orange}) drop-shadow(0 0 ${barbellGlow * 24}px ${BRAND.orange})`,
						lineHeight: 1,
					}}
				>
					🏋️
				</div>
			</div>

			{/* "SHE LIFTED IT." */}
			<div
				style={{
					position: 'absolute',
					opacity: statementOpacity,
					transform: `translateY(${interpolate(statementIn, [0, 1], [70, 0])}px) scale(${interpolate(statementIn, [0, 1], [0.9, 1])})`,
					textAlign: 'center',
					marginTop: 200,
				}}
			>
				<div
					style={{
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 140,
						letterSpacing: '-0.04em',
						color: BRAND.text,
						lineHeight: 1,
					}}
				>
					SHE LIFTED IT.
				</div>
				<div
					style={{
						marginTop: 32,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 56,
						letterSpacing: '0.06em',
						color: BRAND.orange,
						opacity: statementOpacity,
					}}
				>
					CONFIDENCE ISN'T THOUGHT. IT'S BUILT.
				</div>
			</div>
		</AbsoluteFill>
	);
};
