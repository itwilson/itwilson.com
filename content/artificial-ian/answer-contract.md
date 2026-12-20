# Answer contract

```ts
type Answer = {
  text: string;                                        // the reply
  cta?: boolean;                                       // show "Say hello" (links to /contact)
  link?: "resume" | "work" | { href: string; label: string };
  sources?: string[];                                  // project slugs used; logged, not shown
};
```

Rules
- The route also sets cta: true when the reply names no source, and for set topics such as hiring and Thrivent, whatever the model returns. See `lib/artificial-ian/rules.ts`.
- Stream text to the UI; send cta, link and sources once the answer is complete.

Test cases (from the prototype's scripted answers)
| Question | Expect |
|---|---|
| What does Ian do? | UX and service designer, product expert and engineer; works the whole loop |
| How does he work? | the eight steps; link: "resume" |
| What is he building now? | skunkworks innovation at Thrivent; EnContext and Arcs |
| Is he open to new work? | a few side projects a year; roles where design and engineering meet; cta |
| Tell me about Ian's time at dscout | lead software developer, 2022 to 2023, feature launches, AI-enabled analysis product |
| Tell me about Fjord | 2015 to 2021, client design work, Makeshop prototyping lead |
| What's his email? | won't share; cta to the contact form |
| Anything not in the notes | "I don't know that one, and I'd rather not guess." + cta |
