# Two structural flaws of decorator / mutable-container DI

The teacher wants Lesson 2 (and the course) to stress that decorator & mutable-container
DI are type-unsafe for **two independent, structural** reasons — not just "be careful":

1. **The container is a `Map<string, any>`.** `set(name, any)` and `get<T>(name)` are
   unconnected in the type system; the value is `any` and `T` is caller-asserted. Even
   `setProvider(name, () => Promise<any>)` hides availability *timing*. A skipped/misnamed
   set compiles and throws at runtime.
2. **Decorators are runtime metadata TS can't see.** `@injectable()` / `bind` registration
   is invisible to the type checker; forgetting it compiles fine and fails at bootstrap.

Effect removes **both** by construction (verified in v4 clone):
- `Context.Service<Shape>("Id")` → a key whose type *is* its shape; `Context.make`/`provideService`
  require the value to match `Shape` via `Types.NoInfer<S>` (no `any`).
- `Context<Services>` encodes its contents in the type param; `Context.add` returns
  `Context<Services | I>`.
- The requirement is declared on the effect's `R` channel (using the key in `Effect.service`),
  enforced at `runSync` (`R` must be `never`). No separate, TS-invisible registration step.

**Implications**: Lesson 2 should present these as the explicit "why," then show the two
corresponding *unexpressible* compile errors in Effect. The teacher also noted Effect's
`Context` is assembled at runtime but safety comes from typed keys + `R`, not container
completeness — pre-empt that "but it's mutable?" objection in-lesson. This frames the
motivation for Lesson 3 (Layer<ROut,E,RIn> as the compile-checked dependency graph).
