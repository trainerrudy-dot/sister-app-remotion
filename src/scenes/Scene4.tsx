import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

const CARDS = [
	{ label: 'GET UP FROM\nTHE FLOOR', icon: '↑', delay: 80 },
	{ label: 'CARRY\nTHE LOAD', icon: '◈', delay: 150 },
	{ label: 'CLIMB WITHOUT\nHOLDING', icon: '▲', delay: 220 },
];

export const Scene4: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Label: frame 10
	// Headline: frame 35
	// Cards appear: 80, 150, 220
	// Cards glow: delay+30 each
	// Progress: 300–400
	// Hold: 400–450

	const labelIn = spring({ frame: frame - 10, fps, config: { damping: 200, stiffness: 70 } });
	const headlineIn = spring({ frame: frame - 35, fps, config: { damping: 160, stiffness: 60 } });

	const progressFill = interpolate(frame, [300, 400], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const pct = Math.round(progressFill * 100);

	return (
		<AbsoluteFill
			style={{
				background: BRAND.bgTeal,
				display: 'flex',
				flexDirection: 'column',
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
						'linear-gradient(rgba(3,152,158,0.14) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(3,152,158,0.14) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* Teal top band */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					height: 16,
					background: BRAND.teal,
					boxShadow: `0 0 48px ${BRAND.teal}`,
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
					color: BRAND.teal,
				}}
			>
				REASON 02
			</div>

			{/* Headline */}
			<div
				style={{
					opacity: interpolate(headlineIn, [0, 1], [0, 1]),
					transform: `translateY(${interpolate(headlineIn, [0, 1], [60, 0])}px)`,
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 106,
					letterSpacing: '-0.04em',
					color: BRAND.text,
					textAlign: 'center',
					marginBottom: 64,
					lineHeight: 1.0,
				}}
			>
				PROTECTS YOUR
				<br />
				INDEPENDENCE
			</div>

			{/* Three cards — clean, no overlay effects */}
			<div style={{ display: 'flex', gap: 40, marginBottom: 60 }}>
				{CARDS.map(({ label, icon, delay }, i) => {
					const cardIn = spring({ frame: frame - delay, fps, config: { damping: 180, stiffness: 70 } });
					const glowIn = interpolate(frame, [delay + 30, delay + 70], [0, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					});

					return (
						<div
							key={i}
							style={{
								opacity: interpolate(cardIn, [0, 1], [0, 1]),
								transform: `translateY(${interpolate(cardIn, [0, 1], [52, 0])}px)`,
								background: `rgba(2,107,112,${0.3 + glowIn * 0.4})`,
								border: `4px solid rgba(3,152,158,${0.2 + glowIn * 0.7})`,
								borderRadius: 24,
								padding: '52px 48px',
								width: 340,
								textAlign: 'center',
								boxShadow: `0 0 ${glowIn * 52}px rgba(3,152,158,0.25)`,
							}}
						>
							<div
								style={{
									fontSize: 64,
									marginBottom: 28,
									color: BRAND.orange,
									lineHeight: 1,
								}}
							>
								{icon}
							</div>
							{/* Clean single-color text — orange, bold, no overlays */}
							<div
								style={{
									fontFamily: poppins,
									fontWeight: 800,
									fontSize: 52,
									letterSpacing: '-0.02em',
									color: BRAND.orange,
									lineHeight: 1.25,
									whiteSpace: 'pre-line',
								}}
							>
								{label}
							</div>
						</div>
					);
				})}
			</div>

			{/* Progress bar */}
			<div style={{ width: 1300 }}>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						marginBottom: 20,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 52,
					}}
				>
					<span style={{ color: 'rgba(240,236,228,0.5)' }}>FUNCTIONAL STRENGTH</span>
					<span style={{ color: BRAND.orange, opacity: progressFill > 0.05 ? 1 : 0 }}>
						{pct}%
					</span>
				</div>
				<div
					style={{
						width: '100%',
						height: 28,
						background: 'rgba(240,236,228,0.08)',
						borderRadius: 14,
						overflow: 'hidden',
					}}
				>
					<div
						style={{
							width: `${progressFill * 100}%`,
							height: '100%',
							background: `linear-gradient(90deg, ${BRAND.tealDark}, ${BRAND.orange})`,
							borderRadius: 14,
							boxShadow: `0 0 24px ${BRAND.orange}66`,
						}}
					/>
				</div>
			</div>
		</AbsoluteFill>
	);
};
