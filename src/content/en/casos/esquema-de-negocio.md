---
titulo: "From 2 plans to 3: the persona-based segmentation that moved 20% of Premium users to a new tier"
bajada: "Some users were paying for a product that was too big for them, and others were starting to leave for the competition. This is the story of the missing plan, and why a downgrade turned out to be good news."
ficha: [{"etiqueta": "Role", "valor": "Semi-senior UX/UI Designer, responsible for the mobile format within a collaborative product and business initiative"}, {"etiqueta": "Scope", "valor": "User profiling, plan structure, mobile design, check-in and copy"}, {"etiqueta": "Product", "valor": "Bilog, B2B dental software"}, {"etiqueta": "Tools", "valor": "Figma, Excel (feature matrix), Google Stitch for ideation and ChatGPT with a brand voice and tone project"}, {"etiqueta": "Data sources", "valor": "stakeholders and the support team"}, {"etiqueta": "Period", "valor": "February to mid-April 2026 (about 2.5 months)"}, {"etiqueta": "Team", "valor": "2 designers (me on mobile and a semi-senior colleague on desktop), 1 backend developer, 2 developers and 2 stakeholders"}]
pendientes: ["Cover image", "Screenshot of the plan matrix (Free, Lite and Premium)", "Mobile screenshots of access by plan and check-in"]
---

## The result, first
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">20<span class="metrica-signo">%</span></p><p class="metrica-texto">of Premium users migrated to the new Lite plan</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">−</span>10<span class="metrica-signo">%</span></p><p class="metrica-texto">in churn rate</p></div>
</div>

Why celebrate users moving down a plan? Because the goal was never to sell them more, but to segment better and offer them a simpler interface that matches their real usage. Every user who moved to Lite is someone who, without that option, would probably have left the product.

## Context: neither small nor large
A practice that started with one independent professional has grown. It has more patients, a bigger schedule and more needs. The Free plan is now too small for it. Premium, designed for large clinics, is far too big.

Bilog had only those two options, and the gap between them clashed with its own promise: supporting dentists at every stage of their growth. Many users were stuck in the middle. Those who moved to Premium found an excess of features they didn't use, which complicated their experience and left them feeling they were paying for something they weren't taking advantage of. And some ended up leaving for the competition, which fit their reality better.

It wasn't a lack of interest in the product. It was the lack of a plan designed for the moment they were in.

## Two designers, one shared strategy
I was one of the two designers on the initiative: I took the mobile format from start to finish and my colleague took desktop. But my work didn't start or end with the UI. I took part in the strategic definition of the new plan structure, which included user profiling, the feature matrix and the logic of limits by growth stage, together with stakeholders, support, sales and the development team.

The data came firsthand: from the stakeholders and the support team, who knew the real complaints better than anyone. My job was to turn it into product decisions and bring them down to the mobile flow: how access and features behave in each plan, how check-in adapts to this new scenario and how we talk about the plans at each point in the product. With my desktop colleague, we aligned criteria so the experience would be the same on both platforms, and I validated every decision against what the API and the product allowed.

## The decisions that shaped the Lite plan

### Designing from how each user works
- **Three real profiles.** We started with an in-depth profiling of a user base we already knew, organized into three user personas.
- **A matrix to see everything.** We built an extended, descriptive Excel with every feature broken down and the experience it offered each profile.
- **Neither more nor less.** Some features were limited based on real usage and others were left complete, so that Free, Lite and Premium each showed the bare minimum each user needs.
- **Limits that grow with you.** We defined limits for medical records, professionals and locations, with access matched to each practice's stage.
- **Named with sales.** We defined the term "Lite" together with the sales team.

### My mobile execution
- **Access by plan.** I documented in Figma how multiple access points and features behave depending on each user's plan.
- **Extended check-in.** I expanded and refined the check-in view for this new case, without touching the service defined in earlier initiatives.
- **One voice.** I unified the plan copy across every point in the product where it appears.
- **Promotional images.** I designed the visual pieces that communicate the plans and their features inside the product.
- **Fewer clicks to conversion**, always within the style guide's styles and components.
- **Premium as recommended.** For a Free user, we always show Premium as the recommended plan, since it has the broadest scope.
- **Cards with disabled states.** Today, changing or downgrading a plan can't be done from the interface, because data migration and concurrency errors across locations and professionals are frequent. In those cases, users contact support.
- **AI in the process.** I explored alternatives for the check-in view with Google Stitch and worked on the copy with ChatGPT, using a project specialized in the brand's voice and tone.

### What was left for later, and why
- I wanted to add limited quantities of gallery packs, mass reminders and prescriptions to the plans, but they depend on third-party APIs and were left for a later stage.
- I also wanted to offer plans with a predefined number of users, but quoting and purchasing had always been handled per user, and changing that in the API was complex.
- **A trade-off I chose:** there's no direct link to support for people who want to downgrade. We left it out so as not to add more scrolling to a view that was already long.

## What I take away
Designing with sales, support and development at the same table taught me that the best definitions come out of that conversation. And it confirmed something I now apply on every project: a well-segmented application is not a stripped-down application, but a more efficient and effective one, for the user and for the business.
