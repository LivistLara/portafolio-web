---
titulo: "From design to production: the project where I stopped delivering screens and started delivering code"
bajada: "For years, my work ended at a handoff. On the redesign of Bilog's corporate website, for the first time, it ended in production. This is the story of my leap into vibe coding: how I designed, built, and shipped to a real site the brand's new face, with AI as my development team."
ficha: [{"etiqueta": "Role", "valor": "Senior UX/UI Designer, with my start as a junior front-end developer. End-to-end design and implementation"}, {"etiqueta": "Scope", "valor": "Visual research, brand direction, design system, tokens, UI library, brandbook, voice and tone, prototyping, code implementation, editorial content, and documentation"}, {"etiqueta": "Product", "valor": "Bilog corporate website, B2B dental software"}, {"etiqueta": "Type", "valor": "Complete redesign, from HTML prototype to production codebase"}, {"etiqueta": "Stack", "valor": "Astro 5, Tailwind v4, shadcn, Aceternity UI, and React components"}, {"etiqueta": "Tools", "valor": "Claude in the terminal with custom agents and skills (including UI UX Pro Max), Higgsfield (via MCP) for AI images, 21st.dev, code commenting tools, Obsidian as a second brain, Playwright, and Git"}, {"etiqueta": "Period", "valor": "Approx. 3 months, between June and September 2026"}, {"etiqueta": "Team", "valor": "Solo work. The page content was provided by the product team"}, {"etiqueta": "Status", "valor": "In production, with active iteration"}]
pendientes: ["Screenshots: moodboard, before and after, styleguide, UI library, brandbook, AI images alongside their reference", "Link to the live site"]
---

## The result, first
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4</p><p class="metrica-texto">audiences with their own brand voice and a dedicated solutions page</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">12</p><p class="metrica-texto">articles written for the resources section</p></div>
</div>

- **A site in production**, not a prototype: home, four solutions pages by audience (dental offices, clinics, universities, and dental auditing), module landing pages, lead capture, demo request, and blog.
- **A design system that actually runs**, with primitive tokens, a UI library built with atomic design, and a living styleguide inside the site itself.
- **A brandbook built to scale** beyond the website, into the product itself.
- **A systematized brand voice** for four different audiences.
- **AI-generated photography** guided by brand criteria.
- **A resources section** with competitor research and original articles, designed to build loyalty.
- **Audited accessibility**, also with custom AI skills.
- **More engagement**, with a notable improvement in access to the blog and to the resources that help users get familiar with the product.

The previous website had no clear measurement, so there's no baseline to compare against in numbers. What we do see since launch is greater user engagement with the site and its content.

## Context: a website that talked about features
Bilog has twenty years of track record and is used by more than 1,500 clinics and dental offices in Argentina. But its website told a different story: a list of features, a legacy-software look, and pages that over time had become outdated or flat-out broken.

The brief proposed a clear shift, summed up in a sentence that guided the whole project: *"We're not designing a website to show features. We're designing a website to build trust, explain value, and turn visits into demos."* Every section had to pose a real problem the dentist faces and show proof that Bilog solves it.

The design challenge was big. But the real leap was elsewhere: this time, the design wasn't going to end up in a file for someone else to build.

## Before designing: looking outward
To build a visual direction of my own, I first put together a **moodboard of references**. From each one I distilled something specific: from OcluCRM, how a vertical product can be minimalist without being boring; from Vercel, structural clarity and typography as the protagonist; from ElevenLabs, information density with elegance; from Runway, a hero with motion and narrative. What I left out mattered as much as what I took: a reference copied whole is a clone, while taking its structure and leaving its palette and tone is a brand decision.

In parallel I researched components on **21st.dev** and in motion libraries, to understand which interaction patterns could add to the site without weighing it down.

## The leap: from delivering screens to delivering code
Until this project, my role ended in Figma: I designed, documented, and handed off. Here I decided to travel the whole path, leaning on AI as my development team.

I took care of the design and implementation of the portal end to end, with all its sections and views. The page content came defined by the product team; everything else, from structure and interface to code, passed through my hands. It was also my start as a junior front-end developer.

**First, validate fast.** I started with a standalone HTML prototype to show the client the visual direction without waiting on development. I also explored a React version, but the priority was to have a file that could keep being edited, so iteration concentrated on the HTML. It served its purpose and, once the direction was validated, it was retired.

**Then, build for real.** I migrated the design into the real Astro codebase, section by section and on separate branches, working with Claude from the terminal. Over time I developed a method of my own:
- **I defined and validated; AI executed.** I ran the site locally and reviewed every change. Before moving on, each edit was checked for errors and, in the final stages, also in the browser with Playwright.
- **Commenting on the live site.** I installed tools inside the code itself that let me point at and comment on elements directly on the running page, to request specific changes without ambiguity. The pricing page, for example, was rebuilt over more than 30 rounds of this kind of feedback.
- **Agents and skills with clear roles.** I delegated the heaviest integrations to a front-end agent and visual exploration to a prototype design agent, and I course-corrected them mid-task when they drifted from the request.
- **Context as infrastructure.** I documented every decision, every component, and every work session in Obsidian, including a technical specification written so that any agent or developer could implement the components without ambiguity.
- **Rules that protect the system.** Always reuse the design system, document every new component in the styleguide, and never install the dependencies of a pasted reference snippet, but adapt the visual pattern using what already exists.

## From proposal to system: tokens, UI library, and styleguide
I didn't stop at a design system proposal: I took it to a structure the code could consume.

**Primitive tokens.** I defined the tokens needed for the UI foundation (color, typography, spacing, radii, shadows, glass effects, motion, gradients, and dark mode), so the whole site shared the same foundations and stayed consistent from page to page. I adopted the naming that shadcn primitives expect, giving up some expressiveness in exchange for everything working without translation layers.

**A UI library with atomic design.** I built the component library in atoms, molecules, and organisms. Small pieces, like buttons, icon boxes, or badges, combine into molecules and those into organisms like the hero, the cards, or the final CTA. That way, a tweak to a base piece propagates to all its uses.

**Libraries brought in with judgment.** I integrated **shadcn** as the base of accessible components and **Aceternity UI** for motion patterns, adapting them to the in-house system instead of adding heavy dependencies.

**A styleguide that runs.** The site's `/styleguide` page is the visual source of truth: every new component is documented there with a live example.

Some decisions that define the system:
- **Glass named for what's behind it.** I found five copies of the same glass effect that had drifted apart without anyone deciding it. The cause was the naming: by calling them after the component, nobody saw they were the same material. I reorganized them into five levels named for what sits behind the surface.
- **Variants that switch on, not duplicated components.** The five audience pages share the same organisms, and each one activates only the variants it needs.
- **A single source for all shared data.** Contact info, app links, public figures, icons, and logos live in one place.
- **Three-state theme** (system, light, or dark) that reacts live to the device's preference.

## A brand you see and a brand that speaks
**The visual side.** The direction rested on four attributes: friendly, minimalist, innovative, and problem-focused, with trust as the main emotion. A few decisions set the character: the orange from the references was replaced with a violet as the innovative accent, alongside the brand's historic blue; the hero was first built dark and, after the client rejected it, returned to light tones while keeping an animated aurora; and the buttons went from a pill shape to a more sober, product-like radius.

**The verbal side.** The content came from the product team, and my job was to systematize their voice and tone for four audiences (dental offices, clinics, universities, and dental auditing), so any new copy gets written in the right register. The common base is Rioplatense voseo (informal Argentine Spanish), the product always in relation to what belongs to the reader ("your practice," "your patients"), and the problem named before the solution. The verb of the promise is almost always **organize**, not optimize or empower.

## A brandbook built to scale
So the work wouldn't stay tied to the website, I put together a **brandbook** that brings together the brand's purpose, voice and tone, photographic style, and the system's primary tokens. It documents not just the values but the reasoning behind each one and what was discarded, which is what lets the decisions hold up over time.

Its goal is scalability: that the same identity can be replicated across other applications and, above all, in the very product app the website aims to sell, so the experience is a single one from the landing page to daily use.

## AI images, with brand criteria
I replaced the placeholder images with AI-generated photography through Higgsfield, connected via MCP. I started from dental clinical photography references that defined focus, palette, and lighting treatment, and used them as a style guide, not as something to copy.

The key decision was that **the brand accent wins over the reference**. Three references had warm focal points (a red tie, a purple one, an orange blouse) and in all three cases I replaced them with cobalt blue. A photo's color focal point is a brand decision: with three different accents on one page, they would have looked like stock photos with no criteria behind them.

## Content that builds loyalty: the resources section
The website didn't just have to convert: it also had to build a relationship with the dentist. For that I designed an editorial resources section.

I started with **research benchmarking the blogs of three competitors**, compared across fifteen criteria, from the blog model and number of categories to the actual length of articles and the ratio of valuable to commercial content. With those conclusions I defined the categories and an article template, and wrote **12 articles** on real management problems: the most common mistakes, which indicators to watch, how to reduce no-shows, how to build patient loyalty, or how to organize collections, among others. The goal is for the dentist to find value before thinking about the product, and for that trust to strengthen their loyalty to the brand.

## Accessibility from the ground up
The site was audited for universal visible focus, named sections, and a single main heading per page, and it respects the reduced-motion preference without exception. To get there, I set a rule that no animation carries information: that way all motion can be turned off without losing content. Beyond manual review, I added accessibility checks with **custom AI skills**, like UI UX Pro Max.

## What I take away
This project tested what I knew and forced me to learn something new. I learned to work with **Git Flow**: branches per feature, changes integrated in an orderly way, and a history that tells how the product grew. And, above all, I understood the perspective of the people who code much better: how code is organized, how it fits into the branching flow, and why a well-structured design decision makes everything that follows easier.

Vibe coding didn't replace my design judgment: it carried it all the way to production.
