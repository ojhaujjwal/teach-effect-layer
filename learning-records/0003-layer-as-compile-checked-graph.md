# Lesson 3 built: Layer<ROut, E, RIn> as the compile-checked graph

Lesson 3 teaches `Layer` as the Effect replacement for LoopBack's `@inject` graph.
Verified v4 API: `Layer.succeed(Key, NoInfer<S>): Layer<I>` (leaf),
`Layer.effect(Key, Effect<NoInfer<S>, E, R>): Layer<I, E, Exclude<R, Scope>>`
(depends on `R`), `Layer.provide` (satisfies + hides dep) vs `Layer.merge` /
`provideMerge` (keeps deps reachable). The payoff: a forgotten transitive
dependency leaves `R` non-`never`, so `Effect.runSync` is a **compile error**
— the LoopBack "missing link in the graph → prod bootstrap crash" moved left to `tsc`.

**Design choice**: used a 3-tier `Config → Database → UserService` graph that
mirrors a LoopBack controller → service → datasource → config chain, so the
mapping is concrete for the audience.

**Forward pointer**: Lesson 4 candidate is *swapping implementations in tests
with layers* — since LoopBack's DI made unit tests pull the whole graph, and
Effect lets you provide a mock `Layer` per test. Natural next step; confirm
after the team works through Lesson 3.
