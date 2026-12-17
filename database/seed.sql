-- Doomsday knowledge hub — sample content.
-- Run after schema.sql. Article bodies use a tiny subset of Markdown:
--   "## Heading", "- list item" and blank-line separated paragraphs.
-- Every factual article lists sources; none of the content predicts a date for any catastrophe.

TRUNCATE sources, articles, categories RESTART IDENTITY CASCADE;

INSERT INTO categories (name, slug, description) VALUES
  ('What Is Doomsday?', 'what-is-doomsday', 'The meaning and origin of the word, how religions and cultures use it, and the difference between a global catastrophe and extinction.'),
  ('Possible Scenarios', 'scenarios', 'Scenarios that scientists and researchers discuss as global catastrophic risks, each labelled by how well supported it is.'),
  ('History and Predictions', 'history', 'Notable predictions about the end of the world: what was claimed, what happened, and what did not.'),
  ('Science and Research', 'science', 'How researchers study global catastrophic risks, and how to read probability, uncertainty and impact.'),
  ('Survival and Preparedness', 'preparedness', 'Calm, general guidance for emergencies of every size. Not tied to any single scenario.');

-- =========================================================
-- WHAT IS DOOMSDAY?
-- =========================================================

INSERT INTO articles (category_id, title, slug, summary, content, evidence_level) VALUES
((SELECT id FROM categories WHERE slug = 'what-is-doomsday'),
 'Meaning and Origin of the Word "Doomsday"',
 'meaning-and-origin-of-doomsday',
 'Where the word comes from, what it originally meant, and how its use changed in the nuclear age.',
 $c$## Overview

"Doomsday" is an English word for a day of final judgment or the end of the world. In everyday speech it now covers any imagined catastrophe on a global scale.

## Origin of the word

The word comes from Old English "domes dæg", meaning "day of judgment". In that older sense, "dom" meant a judgment, law or decision, not the modern idea of a grim fate. "Doomsday" therefore began as a religious term for the day on which people are judged.

The same root gives us the "Domesday Book", the survey of England ordered in 1086. Medieval writers compared its authority to the Last Judgment, because its entries could not be appealed.

## How the meaning changed

- Medieval and early modern use: mostly religious, referring to a final judgment.
- Nineteenth and early twentieth centuries: also used for any dramatic ending or for fears of disaster.
- Nuclear age (from 1945): "doomsday" became tied to the possibility that human technology could cause a global catastrophe. The Doomsday Clock, created in 1947, is one example.
- Today: used in news, fiction, games and politics, often loosely or for effect.

## A word of caution

The word is dramatic by design. Careful writing about global risks usually prefers more precise terms such as "global catastrophic risk" or "existential risk". These are explained in the article on catastrophe versus extinction.$c$,
 'historical'),

((SELECT id FROM categories WHERE slug = 'what-is-doomsday'),
 'Doomsday in Religion, Culture and Modern Discussion',
 'doomsday-in-religion-culture-and-modern-discussion',
 'How different traditions describe the end of the world, and how the idea appears in culture and in secular risk research.',
 $c$## Overview

Almost every culture has stories about endings. They differ widely. Some describe a single final event, some a repeating cycle, and some a renewal. This article describes beliefs as beliefs and makes no claim about whether any of them will occur.

## Religious and philosophical traditions

- Christianity: the Last Judgment and the Second Coming, with imagery drawn from the Book of Revelation. Christians interpret these texts in many different ways.
- Islam: Yawm al-Qiyamah, the Day of Resurrection or Judgment, described in the Quran and in traditions.
- Judaism: the idea of an "end of days" and a messianic age, with a range of views across communities.
- Zoroastrianism: Frashokereti, a final renewal of the world.
- Norse tradition: Ragnarok, a great battle followed in some accounts by a renewed world.
- Hindu and Buddhist traditions: very long cycles of ages in which the world is created, declines and is renewed, rather than a single final end.

The word "apocalypse" comes from a Greek word meaning "unveiling" or "revelation". It originally referred to a revealed vision, not to destruction.

## Culture and history

Fear and fascination with endings appear in art, literature and film. Fiction uses the theme for warning, comfort or entertainment. Fictional disasters such as zombie outbreaks or alien invasions are not scientific predictions, and this site treats them as fiction.

## Modern secular discussion

Since the twentieth century, researchers have studied how human activity and natural events could cause large-scale harm. This work uses evidence, models and stated uncertainty rather than prophecy. The "Science and Research" section explains how.$c$,
 'historical'),

((SELECT id FROM categories WHERE slug = 'what-is-doomsday'),
 'Global Catastrophe vs. Extinction: What Is the Difference?',
 'global-catastrophe-vs-extinction',
 'A literal end of the world, a human extinction event and a severe global catastrophe are very different things.',
 $c$## Overview

News headlines often use "end of the world" for events that would be terrible but survivable. Researchers separate several levels of harm.

## Useful distinctions

- Local or regional disaster: an earthquake, flood or industrial accident. Severe, but limited in area.
- Global catastrophe: harm on a worldwide scale, such as a pandemic or a major disruption of food supply. Many people could die and societies could be badly damaged, but civilization and humanity would continue.
- Existential catastrophe: an event that would cause human extinction or permanently and drastically reduce humanity's long-term potential. The term "existential risk" was introduced in academic literature by the philosopher Nick Bostrom in 2002.
- End of the planet: a literal destruction of Earth. This is not on any scientific list of near-term risks.

## The Sun and the long term

Astronomers expect the Sun to remain stable for several billion years. Over roughly the next billion years it will slowly brighten, which will eventually make Earth much less habitable. This is a very distant, slow change and not a "doomsday date".

## Why the difference matters

Extinction is far harder to cause than a catastrophe. Most scenarios researchers study would be catastrophic without necessarily being extinction-level. Treating them as the same can cause needless fear, or can hide the fact that serious, survivable disasters still deserve preparation.$c$,
 'well-supported');

-- =========================================================
-- POSSIBLE SCENARIOS
-- =========================================================

INSERT INTO articles (category_id, title, slug, summary, content, evidence_level) VALUES
((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Asteroid or Comet Impact',
 'asteroid-or-comet-impact',
 'Large impacts have happened in Earth''s past. Today astronomers track nearby objects and have tested a way to deflect one.',
 $c$## Overview

Earth is hit by space rock constantly, almost all of it tiny. Rare large impacts can cause regional or global damage. This is one of the few catastrophic risks that has a tested technical response.

## How it could happen

An asteroid or comet on a path that crosses Earth's orbit could collide with the planet. The effects depend mainly on size and speed. Small objects burn up or explode in the atmosphere. Larger ones can reach the ground.

## What science currently says

- About 66 million years ago a roughly 10 km wide object struck what is now Mexico (the Chicxulub impact). It is widely linked to the extinction of the non-avian dinosaurs.
- In 1908 an object of a few tens of metres exploded over Tunguska in Siberia and flattened forest across a very large area. In 2013 a much smaller object, about 20 m across, exploded over Chelyabinsk, Russia. Most of the injuries came from shattered windows.
- NASA and partner observatories have found the large majority of near-Earth objects around 1 km or larger. None of the known ones is predicted to hit Earth in the coming century.
- Smaller objects, which could still cause local damage, are less completely catalogued, and surveys are continuing.
- In 2022, NASA's DART spacecraft deliberately struck the small asteroid moon Dimorphos and shortened its orbit around its companion, showing that a deflection is possible in principle.

Evidence level: well supported. The physics is well understood and the historical record is clear. The long-term probability of a civilization-threatening impact is very low.

## Potential effects

- Small objects: airburst, broken windows, local damage.
- City-sized or regional objects: severe damage to an area, possible tsunami for ocean impacts.
- Very large objects (kilometre scale): dust and soot in the atmosphere, climate cooling and widespread ecological disruption.

## Prevention, mitigation and preparedness

- Detection is the most important step. Early warning of years or decades makes deflection possible.
- Deflection methods under study include kinetic impactors (as tested by DART) and other techniques.
- For a small, late-detected object, evacuation and shelter guidance from emergency agencies would be the response.
- Ordinary emergency preparedness (see the Preparedness section) applies.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Nuclear Conflict',
 'nuclear-conflict',
 'A large nuclear war is a risk that depends on human decisions, and one that arms control and diplomacy aim to prevent.',
 $c$## Overview

Nuclear weapons exist today in the arsenals of several states. Unlike natural hazards, the risk comes entirely from human choices, accidents and misjudgments.

## How it could happen

Pathways commonly discussed by analysts include escalation of a regional conflict, a misread warning or technical failure, or a deliberate decision. How likely any of these is, is debated and cannot be reduced to a single reliable number.

## What science currently says

- The world's nuclear arsenals total roughly 12,000 warheads, with most held by two countries. Exact numbers change and are estimated by independent groups such as the Federation of American Scientists.
- The direct effects of nuclear detonations (blast, heat, radiation) are well documented from testing and from the 1945 bombings of Hiroshima and Nagasaki.
- Climate and food effects of a large exchange are modelled rather than observed. Studies suggest that smoke from burning cities could reach the upper atmosphere, cool the surface and reduce harvests. Published estimates vary widely with the assumed number of weapons, targets and smoke, so they should be read as scenario ranges, not forecasts.

Evidence level: the physics of the weapons is well supported. The likelihood of use and the global climate effects involve substantial uncertainty.

## Potential effects

- Immediate: very large loss of life and destruction in targeted areas.
- Longer-term: radioactive contamination, disruption of infrastructure, health and trade, and possible global food shortages under the larger modelled scenarios.

## Prevention, mitigation and preparedness

- Diplomacy, arms-control agreements and verification, and communication channels between governments.
- The Treaty on the Non-Proliferation of Nuclear Weapons, in force since 1970, is a central framework for limiting spread.
- Individuals cannot lower the chance of war on their own, but they can learn the official shelter and alert guidance for their area and follow general emergency preparation.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Global Pandemic',
 'global-pandemic',
 'Pandemics have happened repeatedly in history. Surveillance, vaccines and public health measures reduce, but do not remove, the risk.',
 $c$## Overview

A pandemic is an epidemic of an infectious disease that spreads across many countries. Pandemics are among the best documented large-scale threats to human life, because they have happened many times.

## How it could happen

A pathogen, often one that crosses from animals to people, becomes able to spread efficiently between humans and travels along trade and travel routes. Laboratory accidents and deliberate misuse are also discussed as possible, lower-probability pathways.

## What science currently says

- The Black Death in the fourteenth century killed a very large share of the population of Europe and neighbouring regions.
- The 1918 influenza pandemic is estimated to have killed at least 50 million people worldwide.
- The World Health Organization characterized COVID-19 as a pandemic in March 2020 and ended its global public health emergency designation in May 2023.
- Experts consider another pandemic with a major impact likely at some point, though when and how severe cannot be predicted. Scientists do not generally expect any natural pandemic to cause human extinction.

Evidence level: well supported that pandemics recur. Timing and severity are uncertain.

## Potential effects

Illness and deaths, strain on health systems, disruption to work, schools, travel and supply chains, and wider economic and social effects.

## Prevention, mitigation and preparedness

- Disease surveillance and early reporting, laboratory capacity and data sharing between countries.
- Vaccines, treatments and well-run health systems.
- International coordination. In 2025 WHO member states adopted a pandemic agreement aimed at improving prevention, preparedness and response.
- Personal steps: keep routine vaccinations current, follow public health advice during outbreaks, keep a basic supply of medicines and household essentials (see the Preparedness section).$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Climate-Related Global Risks',
 'climate-related-global-risks',
 'Human-driven climate change is a documented, ongoing risk. The question is how severe it becomes, which depends largely on choices made now.',
 $c$## Overview

Climate change is already happening. It is a different kind of risk from a sudden event: a gradual, uneven change that raises the chance of serious harm over decades.

## How it could happen

Greenhouse gases from burning fossil fuels, land-use change and other human activities trap additional heat in the atmosphere. Higher temperatures lead to sea-level rise, more frequent and intense heat waves, changes in rainfall and stress on ecosystems and farming.

## What science currently says

- The Intergovernmental Panel on Climate Change (IPCC) concludes in its Sixth Assessment Report that human influence has warmed the climate, and that risks increase with each additional increment of warming.
- The IPCC assessments describe serious risks to food and water security, health, coastal areas and ecosystems.
- Mainstream assessments do not project the extinction of humanity from climate change. They do describe potential for severe, unequal harm, especially for vulnerable people.
- Some parts of the climate system may have "tipping points", thresholds beyond which change becomes hard to reverse. The timing and location of these thresholds are uncertain and actively researched.

Evidence level: the basic warming trend and its human cause are well supported. Specific long-term outcomes, tipping-point timing and the pace of emissions cuts are uncertain.

## Potential effects

Heat and extreme weather, coastal flooding, pressure on crops and water, loss of ecosystems, health impacts and displacement of people.

## Prevention, mitigation and preparedness

- Mitigation: reducing greenhouse gas emissions, for example through cleaner energy and efficiency. The 2015 Paris Agreement aims to hold warming well below 2 degrees C above pre-industrial levels.
- Adaptation: heat plans, flood defences, resilient crops and early-warning systems.
- Personal preparedness for floods, storms, heat and wildfire follows the general guidance in the Preparedness section.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Supervolcanic Eruption',
 'supervolcanic-eruption',
 'A supervolcano can produce a supereruption, but these are extremely rare. Far more likely are smaller volcanic eruptions with regional or short-term global effects.',
 $c$## Overview

A "supervolcano" is a volcano that has had a "supereruption", the highest category (VEI 8) on the Volcanic Explosivity Index, with more than 1,000 cubic kilometres of material erupted. These events are very rare.

## How it could happen

A very large body of magma builds up in the crust over a long time and eventually erupts explosively, throwing ash and gas high into the atmosphere.

## What science currently says

- The Toba eruption in Indonesia about 74,000 years ago is among the largest known. How strongly it affected humans and the global climate is debated.
- Yellowstone, in the United States, has had large eruptions, the most recent supereruption about 640,000 years ago. The US Geological Survey monitors it and reports no sign that an eruption is imminent. If Yellowstone erupts again, a lava flow or a smaller hydrothermal explosion is much more likely than a supereruption.
- Smaller but still very large eruptions are much more common. The 1815 eruption of Tambora in Indonesia was followed by the cool, crop-damaging "year without a summer" in 1816. In 1991 Mount Pinatubo cooled the global climate by roughly half a degree Celsius for a short time.

Evidence level: well supported that supereruptions have occurred. Precise forecasting of when one might occur is not currently possible, but the probability in any given year is very low.

## Potential effects

Ash fall over wide areas, disruption to air travel, damage to crops and water, and a temporary global cooling from sulfur particles in the upper atmosphere. A supereruption could cause serious food-supply problems, but would not be expected to end human life.

## Prevention, mitigation and preparedness

- Volcanoes cannot be prevented from erupting. Monitoring of ground movement, gas and seismic activity helps detect unrest.
- Authorities plan for ash, evacuation and food-security impacts.
- Individuals near active volcanoes should follow local hazard guidance. Keeping masks, water and a basic kit helps in ash events.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Solar Storms and Space Weather',
 'solar-storms-and-space-weather',
 'Powerful solar storms can disrupt power grids, satellites and communications. They are a serious technological risk, not an extinction risk.',
 $c$## Overview

The Sun regularly releases bursts of energy and charged particles. When a strong burst reaches Earth, it can disturb the magnetic field, which affects electrical and electronic systems.

## How it could happen

A coronal mass ejection (CME) from the Sun travels to Earth and interacts with its magnetic field, causing a geomagnetic storm. Strong storms can induce currents in long conductors such as power lines and pipelines, and damage or disrupt satellites.

## What science currently says

- The 1859 Carrington Event was an extremely strong storm that caused telegraph failures and auroras seen at low latitudes.
- In March 1989, a geomagnetic storm caused a blackout of several hours in Quebec, Canada.
- In May 2024 a severe (G5) storm produced auroras far from the poles. Power grids and satellites generally coped, with only minor reported problems.
- NOAA's Space Weather Prediction Center monitors the Sun and issues alerts using a scale from G1 (minor) to G5 (extreme).
- A direct hit by a Carrington-class storm today could be damaging to modern infrastructure. How likely one is, and how bad the effects would be, remains uncertain.

Evidence level: well supported that damaging storms occur. The worst-case impact is uncertain.

## Potential effects

Power outages, GPS and radio disruption, satellite damage, and more intense auroras. Radiation at ground level is not a danger to people, because the atmosphere and magnetic field shield us. Aircrew and astronauts face higher exposure.

## Prevention, mitigation and preparedness

- Forecasting and alerts, so that grid operators and satellite operators can take protective steps.
- Hardening equipment and improving grid operating procedures.
- Households can prepare for a multi-day power outage with the general kit and plans described in the Preparedness section.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Artificial Intelligence Risks',
 'artificial-intelligence-risks',
 'Experts disagree about how large long-term AI risks are. Nearer-term harms are already observed and being addressed.',
 $c$## Overview

Artificial intelligence systems are becoming more capable. Researchers discuss two groups of risk: harms that are already visible, and more speculative risks from much more advanced systems.

## How it could happen

- Misuse: using AI to produce disinformation, assist cyber attacks or help with other harmful activities.
- Accidents and errors: AI systems used in important decisions may fail in unexpected ways.
- Loss of control: a debated concern that future systems with goals that differ from human intentions could be difficult to oversee. Whether, when, or in what form this might arise is not known.

## What science currently says

- There is broad agreement that current AI systems cause real problems, including bias, misinformation and security risks.
- Whether advanced AI could pose an existential-scale risk is a contested question. In 2023 many researchers and industry leaders signed a statement from the Center for AI Safety saying that reducing the risk of extinction from AI should be a global priority. Other researchers argue that this focus is speculative and distracts from present harms.
- No one can currently give a reliable probability for existential-scale AI risk. Published estimates are subjective judgments and differ greatly.

Evidence level: uncertain and debated. Near-term harms are documented. Long-term catastrophic risk is a hypothesis without agreed evidence.

## Potential effects

Near term: unfair or inaccurate decisions, fraud, loss of trust in information, security vulnerabilities. Long term (speculative): serious loss of human control over important systems.

## Prevention, mitigation and preparedness

- Safety research, testing and independent evaluation of AI systems.
- Standards and risk frameworks, such as the NIST AI Risk Management Framework, and laws such as the European Union's AI Act.
- International coordination.
- Individuals can build media literacy, protect accounts with strong authentication, and check important claims against reliable sources.$c$,
 'uncertain'),

((SELECT id FROM categories WHERE slug = 'scenarios'),
 'Other Global Catastrophic Risks',
 'other-global-catastrophic-risks',
 'Engineered pathogens, distant astronomical events and fictional scenarios: where the evidence is strong, weak or absent.',
 $c$## Overview

Researchers sometimes discuss other risks that are less likely, less understood, or both. This article separates them by how much evidence supports them.

## Scientifically discussed, with limited evidence

- Engineered pathogens: advances in biotechnology could, in principle, make it easier to create dangerous organisms by accident or deliberately. Biosecurity researchers take this seriously, but there are no agreed probability estimates. Measures include laboratory safety rules, screening of synthetic DNA orders and international agreements such as the Biological Weapons Convention.
- Nearby astronomical events: a supernova or gamma-ray burst close enough to damage Earth's atmosphere is possible in principle, but astronomers consider the chance in any given century extremely small.
- Compound or cascading failures: several smaller crises happening together or triggering each other, such as a conflict, a harvest failure and an economic shock. Researchers study how interconnected systems can make a shock larger.

## Speculative physics

Ideas such as "vacuum decay" or particle-collider accidents appear in popular discussions. Physicists note that cosmic rays have been colliding with Earth at energies greater than those of human-built colliders for billions of years without harm, and that these scenarios are theoretical curiosities, not practical risks.

## Fictional scenarios

Zombie outbreaks, alien invasions and many film or game scenarios are fiction. They are not supported by scientific evidence and are not treated as risks here.

## What this means

How well supported a risk is differs from how dramatic it sounds. Dramatic, fictional scenarios often get more attention than documented hazards such as pandemics, earthquakes, floods and storms, where preparation has a clear benefit.$c$,
 'speculative');

-- =========================================================
-- HISTORY AND PREDICTIONS
-- =========================================================

INSERT INTO articles (category_id, title, slug, summary, content, evidence_level) VALUES
((SELECT id FROM categories WHERE slug = 'history'),
 'The Great Disappointment of 1844',
 'the-great-disappointment-of-1844',
 'A religious movement expected the return of Christ on a specific date. When the day passed, believers faced a deep crisis of faith.',
 $c$## What was predicted

William Miller, a farmer and Baptist preacher in New York State, studied biblical prophecy and concluded that Christ would return around 1843 to 1844. His followers, called Millerites, numbered in the tens of thousands. In 1844 one of his associates, Samuel Snow, refined the date to 22 October 1844.

## What happened

Many Millerites prepared sincerely, in some cases leaving their work and settling their affairs. The day passed without the expected event. This became known as the "Great Disappointment".

## What did not happen

The predicted return did not occur on that date. Miller acknowledged the disappointment but some followers continued to believe he had been close.

## Aftermath

The movement splintered. Some people left religion altogether. Others reinterpreted the prophecy, for example as the start of a heavenly event rather than an earthly one. Groups that grew out of this tradition, including the Seventh-day Adventist Church, formally organized in 1863.

## Why it matters

The episode is widely studied as an example of how sincere belief, group commitment and a fixed date can interact. It is described here with respect for the believers: they acted on what they sincerely understood, and their experience was one of real loss.$c$,
 'historical'),

((SELECT id FROM categories WHERE slug = 'history'),
 'Y2K: The Year 2000 Computer Problem',
 'y2k-the-year-2000-problem',
 'A real software limitation, widely feared in 1999, that was largely fixed by a very large amount of work.',
 $c$## What was predicted

Many older computer systems stored years with two digits, such as "99". It was feared that "00" could be read as 1900, causing failures in banking, power, transport and other systems at midnight on 1 January 2000.

## What happened

Governments and companies spent years and large sums finding and correcting affected software and hardware. When the date arrived, there were some minor faults around the world, but no widespread collapse.

## What did not happen

Predictions of large-scale failures of power grids, aircraft and financial systems, which some media and commentators suggested, did not occur.

## How to read the outcome

The problem was real, which is why it was fixed. Whether the absence of serious failures shows the fix was effective, or that the danger was overstated, is still discussed. Many engineers argue that the preparation was the reason things went smoothly. Some countries that did less preparation also reported few problems, which supports the argument that the worst fears were overstated.

## Why it matters

Y2K is a useful case study in how to respond to a clearly defined technical risk: identify it, set a deadline, test and fix. It also shows how a real engineering problem can be amplified into a doomsday story in the media.$c$,
 'historical'),

((SELECT id FROM categories WHERE slug = 'history'),
 'The 2012 Maya Calendar Prediction',
 'the-2012-maya-calendar-prediction',
 'The end of a calendar cycle in December 2012 was widely, but incorrectly, described as a Maya prophecy of the end of the world.',
 $c$## What was predicted

The Maya Long Count calendar counts days in large cycles. One cycle, the 13th b'ak'tun, ended on 21 December 2012 according to the most widely used correlation with our calendar. Popular books, websites and films claimed that this date marked the end of the world.

## What happened

21 December 2012 passed with no unusual events. Some people took part in celebrations, and some Maya communities held ceremonies to mark the end of a cycle and the start of a new one.

## What did not happen

Scholars of Maya writing have said that no known Maya text predicts a world-ending event for that date. A cycle ending is comparable to an odometer rolling over, not to the stopping of the car. Claims about a hidden planet ("Nibiru") on a collision course were also not supported. Astronomers stated that no such object exists, and NASA published public explanations of this.

## Why it matters

The episode shows how a real cultural artefact can be reinterpreted by outsiders. It also shows that dramatic claims spread easily online. Maya people and their calendar traditions continue today.$c$,
 'historical'),

((SELECT id FROM categories WHERE slug = 'history'),
 'Harold Camping''s 2011 Predictions',
 'harold-campings-2011-predictions',
 'A radio broadcaster predicted a specific date for the Rapture in 2011. It passed without the predicted event.',
 $c$## What was predicted

Harold Camping, a Christian radio broadcaster who led the Family Radio network in the United States, used his reading of the Bible to predict that the Rapture would happen on 21 May 2011, and the end of the world five months later. He had earlier named 1994 as a possible date.

## What happened

Camping's followers spent money on billboards and advertisements to publicize the date. When 21 May 2011 passed without the event, he said he had been mistaken about the timing and revised it to 21 October 2011. That date also passed.

## What did not happen

Neither the Rapture nor the end of the world occurred on either date. Camping later acknowledged that his predictions had been wrong.

## Why it matters

Many mainstream Christian traditions teach that the timing of the end is unknowable and caution against date-setting, citing a New Testament verse that says "no one knows the day or hour". This case shows the human cost that date-setting can have on sincere believers, some of whom gave away savings.$c$,
 'historical');

-- =========================================================
-- SCIENCE AND RESEARCH
-- =========================================================

INSERT INTO articles (category_id, title, slug, summary, content, evidence_level) VALUES
((SELECT id FROM categories WHERE slug = 'science'),
 'How Scientists Study Global Catastrophic Risks',
 'how-scientists-study-global-catastrophic-risks',
 'Evidence from the past, physical models, probability and expert judgment, and why uncertainty is part of the answer.',
 $c$## Overview

No one can run an experiment on the end of the world. Researchers instead combine several kinds of evidence and are explicit about what they do not know.

## Main methods

- Geological and historical records: impact craters, ice cores, tree rings and written histories show how often large events have happened.
- Physical and computer models: used for climate, asteroid trajectories, volcanic ash, and the spread of diseases.
- Monitoring: telescopes, seismometers, satellites and disease surveillance detect hazards early.
- Expert judgment: for risks with little data, such as new technologies, researchers collect structured estimates from specialists. These are opinions, not measurements.
- Scenario analysis: asking "what would happen if" without claiming the scenario will occur.

## Key ideas

- Probability: how likely something is in a given period.
- Impact: how bad it would be, and for whom.
- Risk: the combination of the two. A very unlikely event with huge impact can matter as much as a likely one with modest impact. Risk is often simplified as probability multiplied by impact, though real analyses are more detailed.
- Uncertainty: researchers distinguish randomness (we cannot know when a volcano will erupt) from lack of knowledge (we do not know how a technology will develop). Honest estimates give ranges, not a single number.

## Limits and cautions

- Rare events have little data, so estimates for them are wide.
- We only observe a world that survived previous events, which can bias our sense of how safe it is.
- Combined figures such as "a one in six chance this century", offered in the book The Precipice by philosopher Toby Ord, are the judgment of one researcher, not an established scientific result. Other researchers give different numbers.

## Organizations and sources

Reliable information comes from space and geoscience agencies (NASA, USGS), health bodies (WHO), climate assessments (IPCC), and academic centres such as the Centre for the Study of Existential Risk at the University of Cambridge and the Global Catastrophic Risk Institute.$c$,
 'well-supported'),

((SELECT id FROM categories WHERE slug = 'science'),
 'The Doomsday Clock',
 'the-doomsday-clock',
 'A symbolic clock maintained by the Bulletin of the Atomic Scientists. It is a warning about risk, not a prediction.',
 $c$## Overview

The Doomsday Clock is a symbol created in 1947 by scientists associated with the Bulletin of the Atomic Scientists, a nonprofit organization founded by researchers who had worked on the first nuclear weapons. Midnight stands for global catastrophe.

## How it works

Each year the Bulletin's Science and Security Board, in consultation with its Board of Sponsors, decides whether to move the clock closer to or further from midnight. They look at nuclear risk, climate change, biological threats and disruptive technologies including artificial intelligence.

## Some history

- It started in 1947 at seven minutes to midnight.
- It was set furthest from midnight in 1991, at 17 minutes, after the end of the Cold War.
- In 2020 the Bulletin began expressing the time in seconds rather than minutes.
- The current setting changes from year to year. Check the Bulletin's own website for the latest.

## What it is, and what it is not

The clock is a communication tool, a judgment by a group of experts about overall danger. It is not a measurement, a forecast or a countdown. It does not give a probability or a date. Some researchers value it as a way to start public conversation, while others criticize it as too simple or dependent on subjective judgment.

## Why it matters

It shows that serious concern about global risks comes from scientists and policy experts, and that the direction can change. The setting has moved both toward and away from midnight in response to events and decisions.$c$,
 'well-supported');

-- =========================================================
-- SURVIVAL AND PREPAREDNESS
-- =========================================================

INSERT INTO articles (category_id, title, slug, summary, content, evidence_level) VALUES
((SELECT id FROM categories WHERE slug = 'preparedness'),
 'Building a Basic Emergency Kit',
 'basic-emergency-kit',
 'A practical starting list that helps in most emergencies: storms, floods, power cuts and evacuations.',
 $c$## Overview

Preparedness is not about expecting the worst. A basic kit helps in the emergencies that are far more common than any doomsday scenario: storms, floods, earthquakes, fires and power cuts. Build it slowly and sensibly. Do not buy more than you need.

## Core items

- Water and non-perishable food for several days (see the next article).
- A battery-powered or hand-crank radio, and a flashlight with spare batteries.
- A first-aid kit and any prescription medicines you rely on.
- A whistle to signal for help.
- Dust masks, plastic sheeting and duct tape, if appropriate to your area's risks.
- Moist towelettes, garbage bags and plastic ties for hygiene.
- A manual can opener and basic tools.
- Phone chargers and a portable battery.
- Copies of important documents, stored in a waterproof container or digitally, and some cash in small notes.
- Warm clothing, blankets and sturdy shoes.

## Personalize it

Add items for infants, older adults, people with disabilities, and pets. Include glasses, hearing-aid batteries and anything else your household needs daily.

## Keep it simple and safe

- Store the kit somewhere accessible and check it twice a year, replacing expired items.
- Prepare for the hazards in your region, rather than every possible one.
- Do not store fuel or hazardous items unsafely, and do not improvise dangerous solutions such as using generators or grills indoors, which can cause carbon monoxide poisoning.
- Avoid panic buying. Add a few items on each shopping trip.$c$,
 'guidance'),

((SELECT id FROM categories WHERE slug = 'preparedness'),
 'Drinking Water and Food Planning',
 'drinking-water-and-food-planning',
 'How much water and food to store, how to keep it safe, and what to do during a power cut.',
 $c$## Overview

Water is the most important supply. A person can survive much longer without food than without safe drinking water.

## Water

- A common guideline from emergency agencies is about 1 gallon (roughly 4 litres) per person per day for drinking and basic hygiene.
- Many agencies recommend having at least three days of water stored, and encourage building toward two weeks where you have the space.
- Store water in clean, food-grade containers away from sunlight and heat, and replace it as the container instructions advise.
- If tap water may be unsafe, follow your local authority's instructions. Typical steps are boiling water, or using approved purification tablets or filters.

## Food

- Choose foods that need little or no cooking, water or refrigeration, such as canned goods, dried fruit, nuts and ready-to-eat items.
- Choose foods your household will actually eat, and consider allergies and dietary needs.
- Rotate stock: use older items first and replace them.

## During a power cut

Food safety guidance from US food-safety agencies says that unopened refrigerators keep food cold for about four hours, a full freezer for about 48 hours (24 hours if half full). Keep doors closed. When unsure, throw it out.

## What to avoid

Do not drink floodwater, and do not use charcoal grills or gas stoves for heating indoors. Buy gradually rather than clearing shelves, so others can also prepare.$c$,
 'guidance'),

((SELECT id FROM categories WHERE slug = 'preparedness'),
 'First-Aid Basics',
 'first-aid-basics',
 'General first-aid principles and why a certified course is worth taking.',
 $c$## Overview

This article gives general principles only. It is not medical advice and does not replace training. A short course from a recognized organization gives practical skills that text cannot.

## General principles

- Check the scene first. Make sure it is safe for you before helping anyone.
- Call your local emergency number if someone is seriously hurt or ill, or if you are unsure.
- Severe bleeding: press firmly on the wound with a clean cloth or bandage and keep pressing.
- Burns: cool a minor burn under cool running water. Do not apply ice, butter or ointments to serious burns, and seek medical care.
- Not breathing or no pulse: begin CPR if you are trained, and use an automated external defibrillator (AED) if one is available. Emergency dispatchers can often guide you through CPR by phone.
- Choking, allergic reactions and suspected fractures need specific steps, best learned through a course.

## Build your skills

- Take a first-aid, CPR and AED course from a recognized organization such as the Red Cross or a local equivalent.
- Keep a stocked first-aid kit at home and in your car, and learn what each item is for.
- Keep a written list of household medical conditions, allergies and medicines.

## Know your limits

Do the simple things well, get professional help quickly, and do not attempt procedures you have not been trained for.$c$,
 'guidance'),

((SELECT id FROM categories WHERE slug = 'preparedness'),
 'Emergency Communication and Family Plans',
 'emergency-communication-and-family-plans',
 'How to stay in touch, where to meet, and how to find reliable information during an emergency.',
 $c$## Overview

In many emergencies the hardest problem is not supplies but finding and reaching each other. A short plan agreed in advance helps a great deal.

## Make a family or household plan

- Write down key phone numbers and addresses, and keep a paper copy in your wallet or bag in case your phone is dead.
- Choose an out-of-area contact. It can be easier to reach a person far away than someone nearby during a local emergency, and everyone can check in with them.
- Agree on two meeting places: one near your home, and one outside your neighbourhood in case you cannot return.
- Know the evacuation routes and the location of nearby shelters.
- Include children, older relatives and neighbours who may need help, and practise the plan.

## Communicating during an emergency

- Text messages often get through when voice networks are congested. Keep calls short to leave capacity for emergency services.
- Keep phones charged and keep a power bank. A battery or hand-crank radio does not depend on the network.
- Use emergency numbers only for real emergencies.

## Reliable information sources

- Your national or local emergency management agency and local authorities.
- Official weather and geological services, and emergency alert systems on your phone.
- Public health authorities such as WHO or your national health agency for disease outbreaks.
- Be careful with social media. Rumours spread fast during emergencies. Check a claim against an official source before sharing it.$c$,
 'guidance');

-- =========================================================
-- SOURCES
-- =========================================================

INSERT INTO sources (article_id, title, url, publisher) VALUES
-- What is doomsday
((SELECT id FROM articles WHERE slug = 'meaning-and-origin-of-doomsday'), 'Online Etymology Dictionary: doomsday', 'https://www.etymonline.com/word/doomsday', 'Online Etymology Dictionary'),
((SELECT id FROM articles WHERE slug = 'meaning-and-origin-of-doomsday'), 'Doomsday Clock', 'https://thebulletin.org/doomsday-clock/', 'Bulletin of the Atomic Scientists'),
((SELECT id FROM articles WHERE slug = 'doomsday-in-religion-culture-and-modern-discussion'), 'Apocalypse', 'https://en.wikipedia.org/wiki/Apocalypse', 'Wikipedia'),
((SELECT id FROM articles WHERE slug = 'doomsday-in-religion-culture-and-modern-discussion'), 'Millennialism', 'https://en.wikipedia.org/wiki/Millennialism', 'Wikipedia'),
((SELECT id FROM articles WHERE slug = 'global-catastrophe-vs-extinction'), 'Existential Risks: Analyzing Human Extinction Scenarios', 'https://nickbostrom.com/existential/risks', 'Nick Bostrom'),
((SELECT id FROM articles WHERE slug = 'global-catastrophe-vs-extinction'), 'Centre for the Study of Existential Risk', 'https://www.cser.ac.uk/', 'University of Cambridge'),
-- Scenarios
((SELECT id FROM articles WHERE slug = 'asteroid-or-comet-impact'), 'Planetary Defense', 'https://www.nasa.gov/planetarydefense/', 'NASA'),
((SELECT id FROM articles WHERE slug = 'asteroid-or-comet-impact'), 'Double Asteroid Redirection Test (DART)', 'https://www.nasa.gov/planetarydefense/dart/', 'NASA'),
((SELECT id FROM articles WHERE slug = 'asteroid-or-comet-impact'), 'Center for Near Earth Object Studies', 'https://cneos.jpl.nasa.gov/', 'NASA / JPL'),
((SELECT id FROM articles WHERE slug = 'nuclear-conflict'), 'Status of World Nuclear Forces', 'https://fas.org/initiatives/status-world-nuclear-forces/', 'Federation of American Scientists'),
((SELECT id FROM articles WHERE slug = 'nuclear-conflict'), 'Global food insecurity and famine from reduced crop, marine fishery and livestock production due to climate disruption from nuclear war soot injection', 'https://www.nature.com/articles/s43016-022-00573-0', 'Nature Food'),
((SELECT id FROM articles WHERE slug = 'nuclear-conflict'), 'Disarmament', 'https://disarmament.unoda.org/', 'United Nations Office for Disarmament Affairs'),
((SELECT id FROM articles WHERE slug = 'global-pandemic'), 'Disease Outbreak News', 'https://www.who.int/emergencies/disease-outbreak-news', 'World Health Organization'),
((SELECT id FROM articles WHERE slug = 'global-pandemic'), '1918 Pandemic (H1N1 virus)', 'https://www.cdc.gov/flu/pandemic-resources/1918-pandemic-h1n1.html', 'US Centers for Disease Control and Prevention'),
((SELECT id FROM articles WHERE slug = 'climate-related-global-risks'), 'AR6 Synthesis Report: Climate Change 2023', 'https://www.ipcc.ch/report/ar6/syr/', 'Intergovernmental Panel on Climate Change'),
((SELECT id FROM articles WHERE slug = 'climate-related-global-risks'), 'The Paris Agreement', 'https://unfccc.int/process-and-meetings/the-paris-agreement', 'United Nations Framework Convention on Climate Change'),
((SELECT id FROM articles WHERE slug = 'supervolcanic-eruption'), 'Volcano Hazards Program', 'https://www.usgs.gov/programs/VHP', 'US Geological Survey'),
((SELECT id FROM articles WHERE slug = 'supervolcanic-eruption'), 'Yellowstone Volcano Observatory', 'https://www.usgs.gov/observatories/yvo', 'US Geological Survey'),
((SELECT id FROM articles WHERE slug = 'solar-storms-and-space-weather'), 'Space Weather Prediction Center', 'https://www.swpc.noaa.gov/', 'NOAA'),
((SELECT id FROM articles WHERE slug = 'solar-storms-and-space-weather'), 'NOAA Space Weather Scales', 'https://www.swpc.noaa.gov/noaa-scales-explanation', 'NOAA'),
((SELECT id FROM articles WHERE slug = 'artificial-intelligence-risks'), 'Statement on AI Risk', 'https://www.safe.ai/statement-on-ai-risk', 'Center for AI Safety'),
((SELECT id FROM articles WHERE slug = 'artificial-intelligence-risks'), 'AI Risk Management Framework', 'https://www.nist.gov/itl/ai-risk-management-framework', 'National Institute of Standards and Technology'),
((SELECT id FROM articles WHERE slug = 'other-global-catastrophic-risks'), 'Biological Weapons Convention', 'https://disarmament.unoda.org/biological-weapons/', 'United Nations Office for Disarmament Affairs'),
((SELECT id FROM articles WHERE slug = 'other-global-catastrophic-risks'), 'Global Catastrophic Risk Institute', 'https://gcrinstitute.org/', 'Global Catastrophic Risk Institute'),
-- History
((SELECT id FROM articles WHERE slug = 'the-great-disappointment-of-1844'), 'Great Disappointment', 'https://en.wikipedia.org/wiki/Great_Disappointment', 'Wikipedia'),
((SELECT id FROM articles WHERE slug = 'the-great-disappointment-of-1844'), 'Millerites', 'https://en.wikipedia.org/wiki/Millerites', 'Wikipedia'),
((SELECT id FROM articles WHERE slug = 'y2k-the-year-2000-problem'), 'Year 2000 problem', 'https://www.britannica.com/technology/Y2K-bug', 'Encyclopaedia Britannica'),
((SELECT id FROM articles WHERE slug = 'the-2012-maya-calendar-prediction'), '2012 phenomenon', 'https://en.wikipedia.org/wiki/2012_phenomenon', 'Wikipedia'),
((SELECT id FROM articles WHERE slug = 'the-2012-maya-calendar-prediction'), 'Beyond 2012: Why the World Won''t End', 'https://climate.nasa.gov/news/815/beyond-2012-why-the-world-wont-end', 'NASA'),
((SELECT id FROM articles WHERE slug = 'harold-campings-2011-predictions'), 'Harold Camping', 'https://en.wikipedia.org/wiki/Harold_Camping', 'Wikipedia'),
-- Science
((SELECT id FROM articles WHERE slug = 'how-scientists-study-global-catastrophic-risks'), 'Centre for the Study of Existential Risk', 'https://www.cser.ac.uk/', 'University of Cambridge'),
((SELECT id FROM articles WHERE slug = 'how-scientists-study-global-catastrophic-risks'), 'Global Catastrophic Risk Institute', 'https://gcrinstitute.org/', 'Global Catastrophic Risk Institute'),
((SELECT id FROM articles WHERE slug = 'how-scientists-study-global-catastrophic-risks'), 'The Precipice: Existential Risk and the Future of Humanity', 'https://theprecipice.com/', 'Toby Ord'),
((SELECT id FROM articles WHERE slug = 'the-doomsday-clock'), 'Doomsday Clock', 'https://thebulletin.org/doomsday-clock/', 'Bulletin of the Atomic Scientists'),
((SELECT id FROM articles WHERE slug = 'the-doomsday-clock'), 'Doomsday Clock Timeline', 'https://thebulletin.org/doomsday-clock/timeline/', 'Bulletin of the Atomic Scientists'),
-- Preparedness
((SELECT id FROM articles WHERE slug = 'basic-emergency-kit'), 'Build a Kit', 'https://www.ready.gov/kit', 'Ready.gov (FEMA)'),
((SELECT id FROM articles WHERE slug = 'basic-emergency-kit'), 'Be Prepared', 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html', 'American Red Cross'),
((SELECT id FROM articles WHERE slug = 'drinking-water-and-food-planning'), 'Water', 'https://www.ready.gov/water', 'Ready.gov (FEMA)'),
((SELECT id FROM articles WHERE slug = 'drinking-water-and-food-planning'), 'Power Outages', 'https://www.ready.gov/power-outages', 'Ready.gov (FEMA)'),
((SELECT id FROM articles WHERE slug = 'first-aid-basics'), 'First Aid', 'https://www.redcross.org/take-a-class/first-aid', 'American Red Cross'),
((SELECT id FROM articles WHERE slug = 'first-aid-basics'), 'Be Prepared', 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html', 'American Red Cross'),
((SELECT id FROM articles WHERE slug = 'emergency-communication-and-family-plans'), 'Make a Plan', 'https://www.ready.gov/plan', 'Ready.gov (FEMA)'),
((SELECT id FROM articles WHERE slug = 'emergency-communication-and-family-plans'), 'Emergency Alerts', 'https://www.ready.gov/alerts', 'Ready.gov (FEMA)');
