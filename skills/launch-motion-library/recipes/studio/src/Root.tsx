import React from 'react';
import {Composition} from 'remotion';
import * as R from './Recipes';
import {CursorSmoothDemo} from '../../../references/cursor-smooth/src/Root';
import {LogoPartDockScene} from '../../../references/logo-lockup-split/src/Root';

export const RECIPE_LIST: Array<{id: string; comp: React.FC; dur: number; stillFrame: number}> = [
  {id: 'ending-logo-part-dock', comp: R.RecipeEndingLogoPartDock, dur: 2.4, stillFrame: 56},
  {id: 'ending-mark-dock-left', comp: R.RecipeEndingMarkDockLeft, dur: 2.0, stillFrame: 48},
  {id: 'ending-dot-first-lockup', comp: R.RecipeEndingDotFirstLockup, dur: 2.0, stillFrame: 48},
  {id: 'ending-letters-assemble', comp: R.RecipeEndingLettersAssemble, dur: 2.0, stillFrame: 46},
  {id: 'hook-with-metric', comp: R.RecipeHookWithMetric, dur: 2.0, stillFrame: 42},
  {id: 'list-stagger', comp: R.RecipeListStagger, dur: 2.0, stillFrame: 45},
  {id: 'screen-with-cursor-tour', comp: R.RecipeScreenWithCursorTour, dur: 2.0, stillFrame: 38},
  {id: 'tilt-reveal', comp: R.RecipeTiltReveal, dur: 2.0, stillFrame: 16},
  {id: 'counter-and-chart', comp: R.RecipeCounterAndChart, dur: 2.0, stillFrame: 44},
  {id: 'testimonial-card', comp: R.RecipeTestimonialCard, dur: 2.0, stillFrame: 36},
  {id: 'logo-lockup', comp: R.RecipeLogoLockup, dur: 2.0, stillFrame: 44},
  {id: 'speaker-portrait-row', comp: R.RecipeSpeakerPortraitRow, dur: 2.0, stillFrame: 42},
  {id: 'expert-card-trio', comp: R.RecipeExpertCardTrio, dur: 2.0, stillFrame: 42},
  {id: 'case-study-showcase', comp: R.RecipeCaseStudyShowcase, dur: 2.0, stillFrame: 44},
  {id: 'before-after-split', comp: R.RecipeBeforeAfterSplit, dur: 2.0, stillFrame: 42},
  {id: 'node-flow-diagram', comp: R.RecipeNodeFlowDiagram, dur: 2.0, stillFrame: 42},
  {id: 'command-bar-search', comp: R.RecipeCommandBarSearch, dur: 2.0, stillFrame: 42},
  {id: 'notification-stack', comp: R.RecipeNotificationStack, dur: 2.0, stillFrame: 42},
  {id: 'code-diff-reveal', comp: R.RecipeCodeDiffReveal, dur: 2.0, stillFrame: 36},
  {id: 'mobile-device-unfold', comp: R.RecipeMobileDeviceUnfold, dur: 2.0, stillFrame: 18},
  {id: 'kinetic-statement', comp: R.RecipeKineticStatement, dur: 2.0, stillFrame: 36},
  {id: 'feature-bento-grid', comp: R.RecipeFeatureBentoGrid, dur: 2.0, stillFrame: 38},
  {id: 'timeline-milestone', comp: R.RecipeTimelineMilestone, dur: 2.0, stillFrame: 42},
  {id: 'voice-waveform-prompt', comp: R.RecipeVoiceWaveformPrompt, dur: 2.0, stillFrame: 30},
  {id: 'ref-cursor-smooth', comp: CursorSmoothDemo, dur: 2.4, stillFrame: 40},
  {id: 'ref-logo-lockup-split', comp: LogoPartDockScene, dur: 3.0, stillFrame: 60},
];

export const RemotionRoot: React.FC = () => (
  <>
    {RECIPE_LIST.map((r) => (
      <Composition key={r.id} id={r.id} component={r.comp} width={1920} height={1080} fps={30} durationInFrames={Math.round(r.dur * 30)} />
    ))}
  </>
);
