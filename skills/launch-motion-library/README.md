> By [Dora Akulshina](https://github.com/acooldora). Original repo: [acooldora/launch-video-skills](https://github.com/acooldora/launch-video-skills).

# Launch Motion Library

A skill for agents that build product launch films as Remotion code.

It provides a build workflow, 24 phone-first shot recipes, motion and typography rules, quality thresholds, audio mastering, and automated checks.

The skill also includes two MIT-licensed layers: `taste/` for visual rules (`taste/FOR-FILM.md`) and `copy/` for on-screen text editing. Each layer keeps its license file inside its folder.

## Who does what

Roles and the current model for each role live in `models.json`.
- **Script author** writes `script.md` for the viewer and maintains this skill.
- **Film builder** builds the film from `script.md`, runs every check, and scores the film against the quality thresholds.
- **Reviewer** approves.

## Where to look

- Start: `SKILL.md`
- Reference material: `originals/INDEX.md`
- Motion catalog: `motion-catalog.md`
- Quality thresholds: `quality-bar.md`
- Hard bans: `banned.md`, `banned.json`
- Runnable components: `REFERENCES.md`
- Shot recipes: `recipes/README.md`
- Templates: `templates/`
- Checks: `checks/`
- Regression suite and model registry: `models.json`, `regression/run-regression.py`
