// ─────────────────────────────────────────────────────────────────────────────
// Instagram captions — one entry per composition ID.
//
// Copy the caption for the composition you just rendered and paste it directly
// into Instagram before posting.  Hashtags are grouped by theme so you can
// trim the list if you prefer a cleaner look.
// ─────────────────────────────────────────────────────────────────────────────

export const CAPTIONS: Record<string, string> = {

	// ── Sister App Demo ──────────────────────────────────────────────────────
	'Sister-AppIntro': `
Your fitness app should know you're over 50. 🔥

My knee injury was acting up — so SISTER built me a full rehab circuit on the spot.
No generic plans. No ignoring your history.
Just smart, personalized coaching that actually knows YOU.

That's SISTER. The AI fitness coach built for women who've been told to "take it easy" their whole lives.

Train smarter. Recover faster. Build strength that lasts.

👉 strong50.fit

— — —

#Over50Fitness #WomenOver50 #FitnessOver50 #StrongerWoman
#AIFitness #PersonalizedWorkout #SmartTraining #FitnessApp
#WomenWhoLift #StrengthTraining #FunctionalFitness #WorkoutMotivation
#HealthyAging #ActiveAging #FitOver50 #Over50AndThriving
#WomensHealth #KneeRehab #InjuryRecovery #TrainSmart #SisterApp
`.trim(),

	// ── Scene 1 — Wall of Advice ─────────────────────────────────────────────
	'Scene1-WallOfAdvice-Landscape': `
Everyone has advice for women over 50.
"Take it easy." "Don't push too hard." "Be careful."

What if the advice was wrong? 💪

Strength training after 50 isn't dangerous — avoiding it is.
Here's why everything you've been told needs a second look.

👉 strong50.fit

#StrengthTraining #Over50Fitness #WomenOver50 #FitnessMyths
#StrongerWoman #WomenWhoLift #FitOver50 #HealthyAging
#WorkoutMotivation #Over50AndThriving #WomensHealth #TrainSmart
`.trim(),

	// ── Scene 2 — Aging vs Disuse ────────────────────────────────────────────
	'Scene2-AgingVsDisuse-Landscape': `
Here's the truth nobody told you:

The weakness you feel isn't aging. It's DISUSE. 🔑

Muscle loss after 50 is not inevitable — it's reversible.
The women who stay strong are the ones who keep moving.

It's not too late. It's never too late.

👉 strong50.fit

#MuscleAfter50 #AgingWell #StrengthTraining #WomenOver50
#DisuseatroVsAging #FitOver50 #StrongerWoman #HealthyAging
#FitnessOver50 #ActiveAging #WorkoutMotivation #Over50AndThriving
`.trim(),

	// ── Scene 3 — Reason 1: Reversal ─────────────────────────────────────────
	'Scene3-Reason1-Reversal-Landscape': `
Reason #1 strength training changes everything after 50:

It REVERSES what you thought was permanent. 🔄

Bone density. Muscle mass. Metabolism. Balance.
All of it responds to resistance training — at any age.

Your body is still listening. Start the conversation.

👉 strong50.fit

#StrengthTraining #BoneDensity #MuscleGrowth #WomenOver50
#FitnessOver50 #Reversible #StrongerWoman #HealthyAging
#WorkoutMotivation #FitOver50 #Over50AndThriving #ActiveAging
`.trim(),

	// ── Scene 4 — Reason 2: Independence ─────────────────────────────────────
	'Scene4-Reason2-Independence-Landscape': `
Reason #2 strength training changes everything after 50:

It protects your INDEPENDENCE. 🏠

Getting up from the floor. Carrying the load. Climbing without holding on.
These aren't gym goals — they're life goals.

Functional strength IS freedom.

👉 strong50.fit

#FunctionalStrength #Independence #WomenOver50 #FitnessOver50
#StrongerWoman #HealthyAging #ActiveAging #FitOver50
#StrengthTraining #WorkoutMotivation #Over50AndThriving #WomensHealth
`.trim(),

	// ── Scene 5 — Reason 3: Identity ─────────────────────────────────────────
	'Scene5-Reason3-Identity-Landscape': `
Reason #3 strength training changes everything after 50:

It rebuilds your CONFIDENCE. 💪

She was told to be careful.
She lifted it anyway.

Confidence isn't something you think your way into.
It's something you BUILD — one rep at a time.

👉 strong50.fit

#ConfidenceBuilt #WomenWhoLift #WomenOver50 #FitnessOver50
#StrongerWoman #MindsetShift #StrengthTraining #HealthyAging
#FitOver50 #WorkoutMotivation #Over50AndThriving #BelieveInYourself
`.trim(),

	// ── Scene 6 — The Close ──────────────────────────────────────────────────
	'Scene6-TheClose-Landscape': `
Strength isn't what you had.

It's what you build NOW. 🔥

Every rep. Every set. Every decision to show up.
That's the Stronger Woman.

Are you in?

👉 strong50.fit

#StrongerWoman #StrengthTraining #WomenOver50 #FitnessOver50
#NeverTooLate #FitOver50 #BuildStrength #HealthyAging
#WorkoutMotivation #ActiveAging #Over50AndThriving #WomensHealth
`.trim(),

};

// ── Helper — print caption to browser console for easy copy ─────────────────
// Call printCaption('Sister-AppIntro') in the Remotion Studio browser console.
export function printCaption(compositionId: string): void {
	const caption = CAPTIONS[compositionId];
	if (caption) {
		console.log(`\n── Caption for ${compositionId} ──\n\n${caption}\n`);
	} else {
		console.warn(`No caption found for composition: ${compositionId}`);
	}
}
