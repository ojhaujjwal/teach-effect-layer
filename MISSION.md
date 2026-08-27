# Mission: Teach Effect's type-safe dependency model to LoopBack-trained colleagues

## Why

The team comes from decorator-based DI containers (LoopBack) where dependencies are
resolved by **string keys at runtime**. Mis-configured or missing bindings pass `tsc`
and only blow up in production. We're adopting Effect (v4) and need the team to
internalize that Effect's `R` (requirements) channel makes unmet dependencies a
**compile-time error** — eliminating an entire class of prod incidents.

## Success looks like

- Colleagues can read `Effect<A, E, R>` and explain the `R` channel as a compile-checked dependency set.
- They can define a service with `Context.Service`, access it with `Effect.service`, and see the resulting `R` requirement.
- They instinctively reach for `Effect.provide` / `Layer` and treat "the compiler won't let me run this" as the safety net, not a nuisance.
- They can map a LoopBack `@inject` bug to its Effect equivalent and explain why the Effect version can't ship broken.

## Constraints

- **v4 API only** (`Context.Service`, `Effect.service`, `Layer<ROut, E, RIn>`). The team is on v4 (clone 4.0.0-rc.112). Flag v3 name differences (`Context.Tag`, `Effect.Service`) when older material appears.
- Audience is **TS-generics-comfortable**; they already understand the `E` (error) channel. Lean on the triple-channel mental model.
- Scope is **DI / type-safety**, not the broader Effect ecosystem (streams, scheduling, …).
- Lessons must work **both** as self-reading HTML and as live-presented material.

## Out of scope (for now)

- Streams, Sinks, Schedule, PersistedCache, and other non-DI modules.
- Migrating existing LoopBack services line-by-line (a later, separate effort).
- Effect's testing framework beyond how it benefits from the DI model.
