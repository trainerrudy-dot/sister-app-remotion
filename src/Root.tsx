import React from 'react';
import { Composition } from 'remotion';
import { z } from 'zod';
import { SisterIntro } from './scenes/SisterIntro';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';

// ─── Format toggle ────────────────────────────────────────────────────────────
// Two formats registered for every scene. Pick the one you want in the sidebar.
//   Landscape  → YouTube / horizontal (1920 × 1080)
//   Portrait   → Instagram 4:5 feed  (1080 × 1350)
// ─────────────────────────────────────────────────────────────────────────────

const FORMATS = [
	{ label: 'Landscape',        width: 1920, height: 1080 },
	{ label: 'Portrait-Instagram', width: 1080, height: 1350 },
] as const;

const SCENES = [
	{ id: 'Scene1-WallOfAdvice',        component: Scene1 },
	{ id: 'Scene2-AgingVsDisuse',       component: Scene2 },
	{ id: 'Scene3-Reason1-Reversal',    component: Scene3 },
	{ id: 'Scene4-Reason2-Independence', component: Scene4 },
	{ id: 'Scene5-Reason3-Identity',    component: Scene5 },
	{ id: 'Scene6-TheClose',            component: Scene6 },
] as const;

// ── Sister composition props — editable in the Studio right-sidebar ─────────
const sisterSchema = z.object({
	showIgOverlay: z.boolean(),
	caption: z.string(),
});

export const RemotionRoot: React.FC = () => {
	return (
		<>
			{/* ── Sister App Demo — Instagram portrait only ── */}
			<Composition
				id="Sister-AppIntro"
				component={SisterIntro}
				durationInFrames={900}
				fps={30}
				width={1080}
				height={1920}
				schema={sisterSchema}
				defaultProps={{
				  showIgOverlay: true,
				  caption:
				    "Your fitness app should know you're over 50. 🔥\n\nMy knee injury was acting up — so SISTER built me a full rehab circuit on the spot.\nNo generic plans. No ignoring your history.\nJust smart, personalized coaching that actually knows YOU.\n\nThat's SISTER. The AI fitness coach built for women who've been told to \"take it easy\" their whole lives.\n\nTrain smarter. Recover faster. Build strength that lasts.\n\n👉 strong50.fit\n\n— — —\n\n#Over50Fitness #WomenOver50 #FitnessOver50 #StrongerWoman\n#AIFitness #PersonalizedWorkout #SmartTraining #FitnessApp\n#WomenWhoLift #StrengthTraining #FunctionalFitness #WorkoutMotivation\n#HealthyAging #ActiveAging #FitOver50 #Over50AndThriving\n#WomensHealth #KneeRehab #InjuryRecovery #TrainSmart #SisterApp",
				}}
			/>

			{/* ── Stronger Woman scenes — landscape + portrait ── */}
			{SCENES.map(({ id, component: Component }) =>
				FORMATS.map(({ label, width, height }) => (
					<Composition
						key={`${id}-${label}`}
						id={`${id}-${label}`}
						component={Component}
						durationInFrames={450}
						fps={30}
						width={width}
						height={height}
					/>
				))
			)}
		</>
	);
};
