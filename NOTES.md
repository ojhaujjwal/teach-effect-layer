# Notes

- Decisions (2026-08-27): v4 API only; lessons consumed **both** by self-reading
  and live presentation; scope = DI / type-safety only; audience comfortable with
  TS generics. See `MISSION.md`.
- Teaching-style preference observed: tie every lesson to the mission (kill prod
  DI bugs); use the LoopBack pain as the recurring contrast anchor.
- This workspace is for the *teacher* (you) to author lessons that you deliver to
  colleagues. The "learner" persona addressed in lessons is the colleague.
- Verified API truth from the clone: v4 uses `Context.Service` + `Effect.service`.
  `Context.Tag` / `Effect.Service` (seen in older docs) are v3 names.
- Teaching-style note (2026-08-27): prefer concrete, multi-service examples over
  single-service abstractions — "just 1 context doesn't make sense." When showing
  `Context`, demonstrate `make` + `add` (≥2 services) + `get`, not a lone service.
- Teaching-style note (2026-08-28): the pipe (`x.pipe(f(y))`) syntax is hard to
  explain to this audience. Prefer the **data-first** (non-pipe) API for
  `Layer.provide` / `Layer.provideMerge` / `Layer.mergeAll` and `Effect.provide`
  (e.g. `Layer.provide(dependent, dependency)`, `Layer.mergeAll(a, b, c)`,
  `Effect.provide(program, layer)`). Note: in `Layer.provide(self, that)` the
  dependency is the *second* argument — easy to flip, call it out.
