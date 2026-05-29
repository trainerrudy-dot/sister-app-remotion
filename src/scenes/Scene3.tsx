import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../brand';
import { poppins } from '../shared';

const TAGS = ['DEADLIFT', 'SQUAT', 'MOVE BETTER'];

export const Scene3: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Label: frame 10
	// Headline: frame 35
	// Bar drain: 90–210
	// Bar reversal: 210–340
	// Reversal label: 205–360
	// Tags: 340, 375, 410
	// Hold: 430–450

	const labelIn = spring({ frame: frame - 10, fps, config: { damping: 200, stiffness: 70 } });
	const headlineIn = spring({ frame: frame - 35, fps, config: { damping: 160, stiffness: 60 } });

	const drain = interpolate(frame, [90, 210], [1, 0.1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const fill = interpolate(frame, [210, 340], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const reversed = frame >= 210;
	const barWidth = reversed ? 0.1 + fill * 0.9 : drain;

	const reversalIn = interpolate(frame, [205, 240], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const reversalOut = interpolate(frame, [340, 375], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: BRAND.bgOrange,
				display: 'flex',
				flexDirection: 'column',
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
						'linear-gradient(rgba(248,99,0,0.09) 1px, transparent 1px)',
						'linear-gradient(90deg, rgba(248,99,0,0.09) 1px, transparent 1px)',
					].join(','),
					backgroundSize: '80px 80px',
					pointerEvents: 'none',
				}}
			/>

			{/* Orange left band */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					bottom: 0,
					width: 16,
					background: BRAND.orange,
					boxShadow: `0 0 48px ${BRAND.orange}`,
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
				REASON 01
			</div>

			{/* Headline */}
			<div
				style={{
					opacity: interpolate(headlineIn, [0, 1], [0, 1]),
					transform: `translateY(${interpolate(headlineIn, [0, 1], [60, 0])}px)`,
					fontFamily: poppins,
					fontWeight: 800,
					fontSize: 110,
					letterSpacing: '-0.04em',
					color: BRAND.text,
					textAlign: 'center',
					marginBottom: 80,
					lineHeight: 1.0,
				}}
			>
				REBUILDS WHAT
				<br />
				SITTING STOLE
			</div>

			{/* Stat bar */}
			<div style={{ width: 1300, position: 'relative' }}>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						marginBottom: 20,
						fontFamily: poppins,
						fontWeight: 800,
						fontSize: 52,
						letterSpacing: '-0.01em',
					}}
				>
					<span style={{ color: 'rgba(240,236,228,0.5)' }}>MUSCLE STRENGTH</span>
					<span style={{ color: reversed ? BRAND.orange : 'rgba(240,236,228,0.5)' }}>
						{reversed ? '↑ REVERSING' : '↓ DECLINING'}
					</span>
				</div>

				<div
					style={{
						width: '100%',
						height: 32,
						background: 'rgba(240,236,228,0.1)',
						borderRadius: 16,
						overflow: 'hidden',
					}}
				>
					<div
						style={{
							width: `${barWidth * 100}%`,
							height: '100%',
							background: reversed
								? `linear-gradient(90deg, ${BRAND.tealDark}, ${BRAND.orange})`
								: 'rgba(240,236,228,0.25)',
							borderRadius: 16,
							boxShadow: reversed ? `0 0 28px ${BRAND.orange}88` : 'none',
						}}
					/>
				</div>

				{reversalIn > 0 && (
					<div
						style={{
							position: 'absolute',
							right: 0,
							top: -76,
							opacity: reversalIn * reversalOut,
							fontFamily: poppins,
							fontWeight: 800,
							fontSize: 52,
							letterSpacing: '-0.02em',
							color: BRAND.orange,
						}}
					>
						NOT SLOWED. REVERSED.
					</div>
				)}
			</div>

			{/* Tags */}
			<div style={{ display: 'flex', gap: 32, marginTop: 68 }}>
				{TAGS.map((tag, i) => {
					const tagIn = spring({
						frame: frame - (340 + i * 35),
						fps,
						config: { damping: 180, stiffness: 80 },
					});
					return (
						<div
							key={tag}
							style={{
								opacity: interpolate(tagIn, [0, 1], [0, 1]),
								transform: `translateY(${interpolate(tagIn, [0, 1], [32, 0])}px)`,
								background: 'rgba(248,99,0,0.15)',
								border: `3px solid rgba(248,99,0,0.55)`,
								borderRadius: 14,
								padding: '20px 44px',
								fontFamily: poppins,
								fontWeight: 800,
								fontSize: 52,
								letterSpacing: '0.06em',
								color: BRAND.orange,
							}}
						>
							{tag}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
