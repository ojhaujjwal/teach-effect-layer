# Effect DI & Type-Safety — Resources

## Knowledge

- [Effect Docs: The Effect Type](https://effect.website/docs/getting-started/the-effect-type/)
  The `Effect<A, E, R>` signature and what each channel means. Use for: grounding the triple-channel mental model in any lesson.
- [Effect Docs: Managing Services](https://effect.website/docs/requirements-management/services/)
  `Context.Service`, `Effect.service`, `Effect.provideService`, the Requirements channel as type-safe DI. Use for: the core "services are typed dependencies" lesson.
- [Effect Docs: Managing Layers](https://effect.website/docs/requirements-management/layers/)
  `Layer<ROut, E, RIn>`, merge vs provide, building the dependency graph. Use for: composing services — the "this is your DI container" lesson.
- [Effect source (local clone)](/Users/uo/.local/share/effect-solutions/effect/packages/effect/src)
  Authoritative v4 API (`Context.ts`, `Effect.ts`, `Layer.ts`). Use for: verifying any signature before teaching it — never trust memory over this source.
- [LoopBack 4 Dependency Injection](https://loopback.io/doc/en/loopback/4.0/Dependency-injection.html)
  Only to anchor the *before* state the team already knows (string-keyed, runtime resolution). Use for: contrast examples, not as a target.

## Gaps

- A standalone v3→v4 DI migration note (`Context.Tag` → `Context.Service`, `Effect.Service` → `Context.Service` class form). Partially covered inline in Lesson 1; not yet its own doc.

## Wisdom (Communities)

- [Effect Discord](https://discord.gg/effect-ts) — high-signal, maintainers active. Use for: "is this the idiomatic v4 way to wire X?"
- [r/effectts](https://www.reddit.com/r/effectts/) — Use for: war-story threads on DI pitfalls and real-world wiring.
- Note: the team is learning internally first; joining communities is optional and not assumed.
