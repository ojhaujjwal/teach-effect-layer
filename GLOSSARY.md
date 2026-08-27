# Effect DI & Type-Safety Glossary

Canonical vocabulary for the course. Adhere to these terms in every lesson.

## Core channels

**Effect type `Effect<A, E, R>`**: A lazy description of a workflow that succeeds with `A`, fails with `E`, and requires dependencies `R` to run.
_Avoid_: "the effect signature", "the requirements param" — be precise: `R` is the Requirements channel.

**`R` channel (Requirements)**: The set of services an effect must be provided before it can run, tracked in the type. When `R` is `never`, the effect has no unmet dependencies.
_Avoid_: "context", "env" — ambiguous; `R` is specifically the requirement set.

**`E` channel (Error)**: The set of expected failures an effect may produce. The team already knows this channel; `R` is its symmetric counterpart for dependencies.
_Avoid_: using `E` to also mean dependencies.

## Services & context

**Service**: A reusable capability (DB access, logging, config) an effect depends on. In Effect it is a plain interface; the implementation is supplied separately via a `Layer`.
_Avoid_: "bean", "component" (LoopBack/Spring terms; keep Effect's "service").

**`Context.Service`**: The v4 way to declare a service key: `Context.Service<Shape>("Id")` (function form) or `class X extends Context.Service<X, Shape>()("X") {}` (class form). The key carries both the identifier and the `Shape` (interface) in the type.
_Avoid_: `Context.Tag` (that's the v3 name for the same concept).

**`Effect.service`**: The accessor that pulls a service out of the context inside a generator: `const db = yield* Effect.service(Database)`. Adds the service to the requiring effect's `R` channel.
_Avoid_: `yield* Database` alone — you access via `Effect.service` in v4.

## Layers (the DI wiring)

**`Layer<ROut, E, RIn>`**: A blueprint that *provides* services `ROut`, may *fail* with `E` while building, and *requires* services `RIn` as its own dependencies. This is Effect's DI container.
_Avoid_: thinking of a Layer as "a service" — it's the recipe/constructor for one or more services.

**`Effect.provide`**: Wires a `Layer` (or `Context`) into an effect, subtracting the provided services from the effect's `R` channel. The result's `R` shows what's still missing.
_Avoid_: "inject" (the LoopBack verb; in Effect you *provide* to an effect).

**Provide vs merge**: `Layer.provide` keeps the dependency private (output = inner service only); `Layer.merge` / `provideMerge` keeps both the service and its dependencies available.

## Anti-patterns (what we replace)

**String-keyed DI container**: A container that stores services under runtime string keys (e.g. `container.set("userService", x)` / `container.get<UserService>("userService")`). The value type is `any` and the `get<T>` type is caller-asserted, so there is no type-level link between registration and lookup. This is the structural source of the team's prod DI bugs.
_Avoid_: assuming such a container can be made "type-safe" without typed keys — it cannot.

**Decorator registration blindness**: The fact that `@injectable()` / `bind` registration is runtime metadata invisible to the TypeScript compiler, so a missing registration compiles and fails only at bootstrap. Contrast with Effect, which has no separate registration step.
_Avoid_: "decorators are typesafe if you remember them" — they are never checked by `tsc`.

**Typed key (`Context.Key<I, S>`)**: A service key whose type carries both its identifier `I` and its interface `Shape` `S`, so `Context.make`/`provideService` accept only a value matching `S`. This is what a string key lacks.
_Avoid_: "service name" (that's the untyped string-key notion).
