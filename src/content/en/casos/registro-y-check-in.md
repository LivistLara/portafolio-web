---
titulo: "Two broken flows, one experience: how I redesigned sign-up and check-in"
bajada: "A dentist's first contact with Bilog too often ended in a support request. This is the story of how I redesigned that first step on web and mobile, and what happened once users started getting in on their own."
ficha: [{"etiqueta": "Role", "valor": "Semi-senior UX/UI Designer, sole designer on the project"}, {"etiqueta": "Scope", "valor": "Research, UI and handoff"}, {"etiqueta": "Product", "valor": "Bilog, B2B dental software"}, {"etiqueta": "Type", "valor": "Cross-platform redesign (responsive web app and mobile app)"}, {"etiqueta": "Tools", "valor": "Figma, FigJam, Granola and ChatGPT"}, {"etiqueta": "Period", "valor": "October to December 2025 (about 2 months)"}, {"etiqueta": "Team", "valor": "3 developers and 2 stakeholders"}]
pendientes: ["Cover image", "Screenshots of the key decisions, one screen per decision with annotations"]
---

## The result, first
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">+</span>60<span class="metrica-signo">%</span></p><p class="metrica-texto">sign-up conversion</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">+</span>30<span class="metrica-signo">%</span></p><p class="metrica-texto">check-in conversion</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">−</span>80<span class="metrica-signo">%</span></p><p class="metrica-texto">support tickets</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4:02</p><p class="metrica-texto">minutes to sign up in testing, down from 8:31 (52.7% faster)</p></div>
</div>

## Context: a first step that ended in support
A dentist decides to try Bilog. They create an account and land on a screen that doesn't adapt to their phone, doesn't explain which password they need and, once they finish, assigns them a username without telling them what it is. They have to enter an OTP code, but the instructions aren't clear. They reach the end of the process with no idea how to get into the product they just signed up for.

Neither sign-up nor check-in (the flow where users choose their plan and activate it) existed natively, on web or on mobile. Instead, users were redirected to an application with outdated styles, no responsive design and obsolete product information. Check-in had a similar problem: the data was out of date, and users didn't understand what benefits they were getting or what would happen to their information. On top of that, because of a technical limitation, the system generates the login username automatically, and many people didn't know which credentials to use.

The outcome was always the same: a support request that the product itself should have resolved.

## Listening before redesigning
I was the only designer on the project and handled both flows end to end, working with three developers and two stakeholders.

For sign-up, I wanted to understand the problem before proposing solutions. I ran a survey of the current flow and a technical analysis with the development team, wrote the interview script and synthesized the results in affinity diagrams. In parallel, I benchmarked reference products and noted what was applicable given the product's technical constraints. For check-in, the process was leaner: survey, benchmarking and analysis of references.

To avoid deciding blind, I designed moderated tests in two rounds: the first with the current flow as the control, the second with an interactive prototype of my proposal as the test variable. That way I could compare with numbers, not just impressions.

With those inputs I moved on to low-, mid- and high-fidelity wireframes, with web and mobile versions, and prepared the handoff in Figma. Granola helped me transcribe the interviews and ChatGPT helped me iterate on the copy.

## What the tests revealed
The moderated tests, with two participants before and after the redesign, confirmed we were on the right track.

### The finding that changed everything
- **Sign-up went from 8:31 to 4:02 minutes**, a 52.7% improvement in speed. The redesign improved navigation and comprehension of the steps, and reduced cognitive friction.
- **From doubt to ease.** In the first test, the participants were unsure how to proceed. With the new proposal, the interaction flowed.

### What we learned from users
- **The architecture worked.** The gains in efficiency and comprehension validated splitting the flow into steps.
- **Feedback builds trust.** Users trust the product more when they understand every system response, whether it's a confirmation, an error or a verification.
- **Feeling supported matters.** Both participants said they felt guided, without losing context or getting frustrated: the flow was cognitively accessible.

### What could still be improved
- **The password field** needed more standard wording, based on familiar patterns and without messages that contradict common conventions.
- **Verification.** The 4:02 minutes are within the norm for forms split into steps, but optimizing that stage would bring the time down even further.

## The decisions that made the difference

### Sign-up
- **Tabs of equal hierarchy.** Sign-up and login now live side by side in two tabs with the same visual weight, so neither path is hidden.
- **Always know where you are.** I added a progress bar on web and, on mobile, the steps component already defined in the style guide, plus empty states and input states that validate information before moving forward.
- **A code that doesn't get lost.** Users can request a new OTP code, and the interface tells them which email it was sent to and where to look for it.
- **The key moment, solved.** When sign-up is complete, a success view highlights the generated username and takes users to login with their details already filled in. This was exactly the point where people used to get lost.
- **Carousel of add-on packages.** As a business decision, I added a carousel of relevant packages and features to the login.
- **Cross-platform.** The web app became responsive, and I designed the experience for the mobile app.

### Check-in
- **Multiple entry points.** The flow appears at different points in the product, as a view or a modal depending on the format.
- **The benefit at a glance.** A context image shows what changes from one plan to another.
- **No surprises at payment.** Before confirming, users see how many users they're adding and how much they'll pay. Billing and a success view follow.

### What was left out, and why
Due to technical limitations and reliance on a third-party service, we left out automatic sign-in with Google, the option for users to choose their own username, and updating the styles of the access emails.

What I would have liked to add most is segmenting sign-up by user type, number of professionals and locations, to personalize onboarding from the very first minute. But it meant changing the product's logic, and one of the requirements was not to significantly alter the existing API. In check-in, I also worked within the existing design system.

## What I take away
You don't always need to rebuild a product to transform the experience. Targeted improvements, grounded in research and validated with testing, can completely change the user's relationship with the product. An 80% drop in support tickets says it better than I can.
