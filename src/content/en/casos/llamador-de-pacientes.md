---
titulo: "From the waiting room to code: research, AI, and working prototypes for a brand-new module"
bajada: "In a clinic that sees hundreds of patients a day, calling someone meant jumping between two systems. This is the story of how I designed, from scratch, the module that unified them, with AI as a work partner, my medical training as a compass, and the clients themselves as the first testers."
ficha: [{"etiqueta": "Role", "valor": "Senior UX/UI Designer, sole designer on the initiative"}, {"etiqueta": "Scope", "valor": "Research, MVP definition, information architecture, functional prototyping, in-person usability testing, iteration, and technical documentation for development"}, {"etiqueta": "Product", "valor": "Bilog, B2B dental software (web app)"}, {"etiqueta": "Type", "valor": "New feature, built from scratch within the product ecosystem"}, {"etiqueta": "Tools", "valor": "Claude in the terminal with custom agents, high-fidelity HTML prototypes, Obsidian as a local second brain, Granola, Figma (via MCP), FigJam, and Mermaid"}, {"etiqueta": "Period", "valor": "May to August 2026 (approx. 3.5 months)"}, {"etiqueta": "Team", "valor": "1 stakeholder, 1 back-end developer, and 1 web front-end developer, plus the clients who took part in interviews and testing"}, {"etiqueta": "Status", "valor": "Design validated and documented for development; pending implementation"}]
pendientes: ["Cover image", "Screenshots: MVP outline, card sorting, contexts table, prototype (kiosk, TV, operator, setup) with annotations", "Photo or record of the in-person testing session (if it can be shown)"]
---

## Three pillars of this case

**AI as a real part of the process.** This was my first project with high-fidelity HTML prototypes built alongside Claude from the terminal, with custom agents for research, synthesis, and UI. I didn't use it as a one-off shortcut: it worked with me from benchmarking all the way to the technical handoff.

**Medical knowledge as a design criterion.** Seven years of medical training let me read the dynamics of a health center from the inside, choose words that clinical staff recognize as their own, and anticipate high-volume scenarios.

**Face-to-face validation with the people who asked for the product.** The feature came out of demand from several clients, and they, together with their team, were the ones who tested the prototypes in their own clinic.

## The result, first
The feature isn't implemented yet, so its value today is measured in validation and in how solid the material handed to development is:

<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4</p><p class="metrica-texto">profiles validated the prototype in person, with no prior explanation</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4<span class="metrica-signo">+</span></p><p class="metrica-texto">iterations based on feedback from testing and stakeholders</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">12</p><p class="metrica-texto">sequence diagrams derived from the prototype's logic</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">2</p><p class="metrica-texto">state machines for development: ticket and attendance</p></div>
</div>

The setup (sector, service, and station) was understood without any help. The feedback was direct: "Super clear. 10 out of 10."

**What the feature sets out to solve:** eliminate double data entry, end the constant switching between interfaces, and enable real metrics on waiting and service times, something no regional competitor offers today.

## Context: two screens for one patient
It's nine in the morning at a clinic that sees hundreds of patients a day. The receptionist registers a patient in Bilog, opens another app to call them, and enters the same data again. With the next patient, she repeats the process. And with the next one, too.

That's how many of our higher-volume clients worked: an outsourced caller to summon the patient and Bilog for everything else. The result was double data entry, constant jumping between interfaces, and no reliable metrics on how long each patient waited or how long each visit lasted. On top of that, the available callers tended to be outdated desktop apps, hard to install and dependent on the vendor for any configuration change.

The request came from several clients, and the underlying question wasn't how to make yet another caller. It was how to make calling stop being a separate system. The answer was to build it **inside the Bilog ecosystem**, as a native feature whose configuration connects to the Schedule, users, professionals' working hours, and reports.

## One initiative, one designer
I led the project end to end and on my own, from research to technical documentation, alongside a stakeholder, a back-end developer, a web front-end developer, and the clients who were asking for the feature. It was the project that marked my jump in seniority: I defined the MVP scope, ran the research, built the prototypes, moderated the tests, and turned everything into documentation the technical team could implement.

To do all of that alone, with the depth the problem demanded, I had a clear ally.

## AI: working alone with the depth of a team
AI was present at every stage, but its value didn't come from producing isolated outputs. It came from something less visible: holding a well-built context that let me move fast without losing coherence.

| Stage | How AI came in |
|---|---|
| **Context** | Obsidian as a local second brain, with markdown files per stage that kept the project alive from one session to the next. |
| **Research** | A custom **research agent** ran the desk research and the benchmarking of 7 references from a brief I designed with the input, control, and output framework. |
| **Synthesis** | A **synthesis agent** processed the interview and observation data and built the affinity diagrams. |
| **Definition** | Assisted brainstorming to resolve the terminology that testing put in doubt. |
| **Prototyping** | **High-fidelity HTML prototypes with real logic**, built through back-and-forth with Claude in the terminal and with a custom **UI agent**, across several versions and from low to high fidelity. |
| **Iteration** | Feedback from testing and stakeholders, recorded with **Granola**, turned into concrete adjustments across more than four rounds. |
| **Handoff** | The Mermaid sequence diagrams were derived from the logic implemented in the prototype, and the final designs moved into Figma through the **MCP**. |

The agents handled the repetitive work. The design decisions stayed mine.

## Leaving the desk: the research
Before drawing a single screen, I needed to understand what a waiting room feels like from the inside.

- **Research strategy** planned over two weeks, with a framework of my own based on the three components of any calling system: input (how the patient checks in), control (who triggers the call), and output (how they're notified).
- **Benchmarking of 7 references**, spanning direct queue-management competitors, medical practice management software, digital signage solutions, and a mental model Argentine patients already know: Turnos.gob.
- **4 client interviews**, which shaped profiles and journeys for reception and administration, and revealed a profile we hadn't expected: the clinical owner who sees patients and runs the business at the same time.
- **Ethnographic study** at a dental clinic, where I observed the current software in real use, with the synthesis captured in an affinity diagram.
- **Hybrid card sorting** with health staff, dentists or not. The setup brought together many new concepts and had to be organizable in a simple way. The strongest agreement (60%) grouped the concepts around care spaces, routing, areas, and services, and set devices apart as their own category.
- **Flowcharts** of clinical and academic use cases, and **navigation matrices** to ground the module's logic.
- **MVP outline** that placed the caller as a new section of the product, with its own setup (stations, categories, and devices with a kiosk and TV preview) and connections to Schedule, working hours, users, and reports, prioritized across two versions.

## What we found in the waiting room
The first finding changed the scope of the project: there wasn't one type of client, there were two very different realities.

| Dimension | Private clinic | Academic institution |
|---|---|---|
| Patient flow | Up to more than 500 a day | Up to 200 a day, depending on the active sectors |
| Professionals and practices | Each professional with a fixed box | Dynamic: students and professionals rotate by shift |
| Payments | At reception, during the visit, or through the professional | At reception only, as an entry gate |
| Existing patients | Expected to be sent straight to the box | Always go through a single reception desk |
| Arrival notice | The professional needs to know their patient has arrived | Notification to the professional or student without reception as intermediary |
| Waiting times | Measurable per practice | Not measurable, because of group care in boxes |

And beneath those differences, patterns kept repeating:
- **The line starts before the call.** Manually entering the patient's record is the real bottleneck.
- **Patients identify themselves with their national ID (DNI)**, not an anonymous ticket number. Connecting the ID to the medical record is the baseline expectation.
- **The professional wants to know their patient has arrived** without depending on the receptionist.
- **The more complex the setting, the more parallel queues**, organized by category.
- **If the wifi goes down, the waiting room grinds to a halt:** connectivity is critical.
- **No one in Argentina solves the full cycle** of input, control, and output, or measures real waiting times. That's where the opportunity was.

## The day the clients tested the prototype
They were the ones who had asked for the feature, so the acid test had to go through them too. I took the prototype to their own clinic and put it in the hands of the team who would use it every day: management, administration, reception, and a dentist.

There was no prior explanation. I wanted to see what they understood on their own. And because the prototype was high-fidelity HTML, with interaction and logic very close to the final product, the reactions were about something real, not a mockup. The prototype covered the setup, the kiosk, the TV screen, the operator view, and the professional view inside the Schedule.

The first reaction came as soon as a patient entered their ID and the kiosk greeted them by name:

> "I love that, it's a beautiful detail. People are so cold, things are so harsh. And I like the graphics too."
>
> Clinic management

**What worked:** the personalized greeting, the short descriptions under each kiosk option, the full system setup, hiding irrelevant sectors, the sign-up QR built into the kiosk, and the station setup, which was understood without any help.

**What had to change:** words the team didn't recognize as their own, an operator table that overwhelmed under pressure, actions whose logic wasn't clear, a TV screen that split a single message into two blocks, and a professional view with more information than needed. Each of those points became an iteration.

## The decisions that shaped the module

### Product strategy
- **Native module, not an integration.** The caller lives inside Bilog: no second login, no second patient database, and no double data entry. It reuses the patient database, the medical record, the Schedule, and the existing check-in, and builds only what's new: the queue engine, the display layer, the professional notification, and the setup.
- **Same primitives, different configuration.** Instead of three products, one configurable core that adapts to the small clinic, the multi-site clinic, and the academic institution.
- **The screen as a URL.** The value is in the software, not the hardware: each kiosk and each TV works as a unique link that opens in any browser.

### Setup
- **Sectors, services, and stations.** Sectors are the physical spaces; services are the options the patient sees on the kiosk; and stations are the specific places of care, assignable to fixed users or to professionals' rotating shifts.
- **Pre-built initial setup**, designed for a small clinic: as the safest starting point, all patients go through reception.
- **Configurable wait limit per sector**, which tints the counter when the wait runs long and makes it possible to measure average times.

### Daily operation
- **Operator view by queues.** The unified table overwhelmed under pressure, so it was reorganized into queues by service with visible counters.
- **Action hierarchy based on frequency of use.** Referring is the primary action; calling again, the secondary one; and finishing appears only where the patient's path truly ends, such as the cashier or the emergency room. "Next" disappeared, because the operator decides the order.
- **New patient with a temporary code**, with referral blocked until they're linked to their real record.
- **Automatic attendance by service**, because two services can refer to the same sector with different criteria.

### Waiting room screen
- **One card, one directive.** The patient's name and destination in a single block, with the freed-up space going to institutional videos and banners.

## What I take away
I dared to use AI as a real part of the process, and I learned that its value depends on building good context and applying it with judgment. I confirmed that my medical training is a concrete advantage for designing in healthcare, because it lets me speak the language of the people who use the product. And I discovered that a faithful prototype, put in the hands of the clients who asked for it, turns every test into a conversation about the real product.
