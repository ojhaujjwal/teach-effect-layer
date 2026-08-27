# Established floor: LoopBack DI background, v4, E-channel known

The colleagues this course targets come from LoopBack-style decorator DI
(`@inject` by string key, runtime resolution) and have been bitten by prod
incidents from mis-configured bindings. They are on Effect **v4**
(clone 4.0.0-rc.112) and already understand the `E` (error) channel of
`Effect<A, E, R>`. They are TS-generics-comfortable. Scope is deliberately
narrow: the type-safe DI / service+layer model only — not the broader Effect
ecosystem.

**Implications**: Lesson 1 should anchor on the `E`→`R` symmetry and the
compile-time-vs-runtime DI contrast. Use v4 API (`Context.Service`,
`Effect.service`) and flag v3 names when older material appears. Do not spend
time on streams/scheduling. The recurring contrast anchor is the LoopBack prod
pain they already feel.
