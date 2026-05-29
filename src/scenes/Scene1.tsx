import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

const CARDS = ['SLOW DOWN', 'WALK MORE', 'TAKE IT EASY', 'BE CAREFUL'];

export const Scene1: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Cards stagger in: 0, 40, 80, 120
	// Hold: ~160–260
	// Slash: 260–320
	// Cards fade: 300–370
	// Question: 360–430
	// Hold: 430–450

	const slashProgress = interpolate(frame, [260, 320], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const cardsFade = interpolate(frame, [300, 370], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const questionIn = interpolate(frame, [360, 420], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(145deg, #027a7f 0%, #025f63 60%, #041c1e 100%)`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				overflow: 'hidden',
			}}
		>
			{/* Subtle grid */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: [
						'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* Orange band at top */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					height: 16,
					background: BRAND.orange,
					boxShadow: `0 0 48px ${BRAND.orange}`,
				}}
			/>

			{/* 2×2 card grid */}
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '1fr 1fr',
					gap: 44,
					width: 1200,
				}}
			>
				{CARDS.map((text, i) => {
					const p = spring({
						frame: frame - i * 40,
						fps,
						config: { damping: 200, stiffness: 60 },
					});
					const opacity = interpolate(p, [0, 1], [0, 1]) * cardsFade;
					const y = interpolate(p, [0, 1], [60, 0]);
					return (
						<div
							key={text}
							style={{
								opacity,
								transform: `translateY(${y}px)`,
								background: 'rgba(0,0,0,0.35)',
								border: `5px solid ${BRAND.teal}`,
								borderRadius: 20,
								padding: '56px 60px',
								textAlign: 'center',
							}}
						>
							<span
								style={{
									fontFamily: poppins,
									fontWeight: 800,
									fontSize: 64,
									letterSpacing: '-0.03em',
									color: BRAND.text,
								}}
							>
								{text}
							</span>
						</div>
					);
				})}
			</div>

			{/* Orange slash */}
			<div
				style={{
					position: 'absolute',
					top: '48%',
					left: -200,
					width: slashProgress * 2400,
					height: 10,
					background: `linear-gradient(90deg, transparent, ${BRAND.orange} 10%, ${BRAND.orange})`,
					transform: 'rotate(-8deg)',
					transformOrigin: 'left center',
					boxShadow: `0 0 40px ${BRAND.orange}cc, 0 0 16px ${BRAND.orange}`,
					borderRadius: 5,
					pointerEvents: 'none',
				}}
			/>

			{/* Question */}
			<div
				style={{
					position: 'absolute',
					bottom: 110,
					opacity: questionIn,
					transform: `translateY(${interpolate(questionIn, [0, 1], [28, 0])}px)`,
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 60,
					letterSpacing: '-0.03em',
					color: BRAND.orange,
					textAlign: 'center',
				}}
			>
				WHAT IF THAT ADVICE IS THE PROBLEM?
			</div>
		</AbsoluteFill>
	);
};
