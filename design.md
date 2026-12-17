    # DESIGN.md — DOOMSDAY

## Project Design Specification

This Markdown file is the primary source of truth for the website's UI/UX design and visual implementation.

The website is an informational and interactive platform dedicated to **Doctor Doom (Victor von Doom)**, his history, characters, relationships, appearances, Marvel movies, and associated universes.

---
# Also Use green shiny magical mystic flames of doctor doom in website while chaning tabs or loading website, as its hero animation or landing page animation

# 1. Global Design Philosophy

## Theme

The entire website should follow a visual identity inspired by Marvel's Doctor Doom.

The primary color palette should include:

- Doom Green
- Dark Emerald Green
- Metallic Silver
- Gunmetal Grey
- Charcoal Black
- Muted White
- Dark Grey

The website should feel:

- Futuristic
- Mysterious
- Technological
- Cinematic
- Dark and immersive
- Premium and sophisticated

Avoid bright, generic website colors.

Use gradients, metallic effects, subtle glows, shadows, and glass-like elements wherever appropriate.

## Color Palette

Suggested colors:

| Element | Color |
|---|---|
| Primary Green | #164B35 |
| Emerald Green | #087A50 |
| Dark Green | #071F18 |
| Background | #080B0A |
| Secondary Background | #111715 |
| Metallic Silver | #BFC5C7 |
| Gunmetal Grey | #454D50 |
| Text Primary | #F1F3F2 |
| Text Secondary | #A6AEAA |
| Green Glow | #19A875 |

Use these colors consistently throughout the website.

---

# 2. Reference Components and Assets

## @webcomponents Directory

The project contains a directory named `@webcomponents`.

Instructions:

1. Inspect the entire `@webcomponents` directory before building the website.
2. Identify all available images, screenshots, UI references, and visual assets.
3. Study the components and layouts shown in the provided images.
4. Recreate the relevant UI components using React and CSS.
5. Extract design patterns such as navigation bars, cards, buttons, backgrounds, layouts, and other visual elements.
6. Reuse available assets wherever appropriate.

Important:
- Do not simply display the reference screenshots as website backgrounds.
- Reconstruct the actual components shown in the reference images.
- Do not invent a completely different design when a suitable reference already exists.
- Maintain the Doctor Doom-inspired color scheme even when adapting reference components.

---

# 3. Navigation Bar

Create a consistent navigation bar at the top of the website.

### Navigation Items

- Home
- About
- Characters
- Related Movies
- Universes
- Knowledge Graph

### Design Requirements

- Dark transparent or glass-like background.
- Metallic silver text.
- Green hover effects.
- Smooth transitions.
- Responsive navigation for mobile devices.

### Special Highlight — Knowledge Graph

The Knowledge Graph must receive special visual treatment.

It should:
- Have a distinct green gradient background or border.
- Include a subtle green glow.
- Stand out from the other navigation items.
- Have a noticeable hover animation.

The Knowledge Graph is one of the most important features of the website.

---

# 4. Home Page

## Main Hero Section

The `@main` image should be used as the primary background image of the homepage.

Requirements:

- Use the image as a full-screen hero background.
- Maintain its aspect ratio and avoid unnecessary distortion.
- Add a dark overlay for readability.
- Use a subtle green and grey gradient overlay.
- Keep the main content visually prominent.

## Background Animation

Add small animated particles resembling:

- Microstars
- Metallic dust
- Small glowing particles
- Floating grey and white particles

Requirements:

- Particles should move slowly.
- Use white, silver, and muted grey shades.
- Keep particle density low.
- Avoid distracting animations.
- Use lightweight CSS or canvas-based animation.

## Main Content

Display:

- DOOMSDAY as the main heading.
- A short introduction to Doctor Doom.
- A brief description of his significance in Marvel.
- A button to explore his characters and history.
- A button linking to the Knowledge Graph.

Typography should be bold, cinematic, and futuristic.

## MF DOOM Quote

Include an MF DOOM quote somewhere in the homepage hero section.

Important:
- Always spell the artist's name as **MF DOOM**.
- Use uppercase styling for the artist's name.
- Keep the quote visually separate from the main heading.
- Use a verified, properly attributed quote. Do not invent quotations or use unlicensed song lyrics.

---

# 5. Characters

This section should provide a comprehensive character directory covering Doctor Doom and important characters connected to his story.

## Main Character — Doctor Doom

Doctor Doom (Victor von Doom) should receive a dedicated featured character section.

Include:

- Character name.
- Character image.
- Real name.
- Aliases.
- First comic appearance.
- Creator information.
- Origin story.
- Powers and abilities.
- Intelligence and scientific achievements.
- Technological inventions.
- Magical abilities.
- Personality.
- Motivations.
- Major storylines.
- Relationships.
- Enemies and allies.

### Character Presentation

Doctor Doom should have a larger featured card compared to other characters.

Use:
- Large character artwork.
- Dark green gradient background.
- Metallic borders.
- Green glowing accents.
- Cinematic character introduction.

Provide a button to explore the full character profile.

## Other Characters

Create a character directory with cards for important Marvel characters.

Suggested characters:

### Allies and Associated Characters
- Valeria Richards
- Kristoff Vernard
- Doombots
- Cynthia von Doom
- Boris

### Rivals and Enemies
- Reed Richards (Mister Fantastic)
- Sue Storm (Invisible Woman)
- Johnny Storm (Human Torch)
- Ben Grimm (The Thing)
- Franklin Richards
- Black Panther (T'Challa)
- Namor
- Kang the Conqueror

These are suggested characters, not an assertion that all have the same relationship with Doctor Doom.

## Character Cards

Every character card should contain:

- Character image.
- Character name.
- Alias.
- Short description.
- Relationship with Doctor Doom.
- View Details button.

### Interactions

- Hovering should produce a subtle green glow.
- Cards should have a metallic border.
- Clicking a character should open a detailed profile page or modal.
- Include a back navigation option.
- Provide search and filtering capabilities.

### Character Categories

Allow users to filter characters by:

- Allies
- Enemies
- Rivals
- Family
- Fantastic Four
- Other Marvel Characters

---

# 6. Related Movies

Create a section dedicated to Marvel movies and screen appearances relevant to Doctor Doom and the Fantastic Four.

Suggested content:

- Fantastic Four (2005)
- Fantastic Four: Rise of the Silver Surfer (2007)
- Fantastic Four (2015)
- The Fantastic Four: First Steps (2025)
- Avengers: Doomsday (upcoming/relevant release information, updated when verified)

Also include other relevant Marvel cinematic appearances where appropriate.

## Movie Cards

Each movie card should display:

- Movie poster.
- Movie title.
- Release year.
- Director.
- Main cast.
- Short synopsis.
- Doctor Doom's involvement, if applicable.
- View Details button.

## Movie Details

When clicking a movie, display:

- Larger poster.
- Synopsis.
- Cast.
- Director.
- Release information.
- Connection to Doctor Doom.
- Relevant characters.

Clearly distinguish between:
- Confirmed appearances.
- Comic-book story connections.
- Speculation and fan theories.

Do not claim that Doctor Doom appears in a movie unless that appearance is confirmed.

---

# 7. Universes

Create a dedicated section explaining the different Marvel universes and their connections to Doctor Doom.

Suggested universes and story settings:

### Marvel Earth-616
The primary Marvel Comics continuity.

### Marvel Cinematic Universe (MCU)
The Marvel Studios cinematic continuity.

### Earth-1610
The Ultimate Marvel universe.

### X-Men Universe
Explore relevant X-Men characters, timelines, and crossover connections.

### Avengers Universe
Explore Doom's connections and conflicts with the Avengers.

### Spider-Man Universe
Explore relevant crossover appearances and relationships.

### Fantastic Four Universe
Focus on Doom's origin, rivalry with Reed Richards, Latveria, and related storylines.

## Universe Cards

Each card should include:

- Universe name.
- Universe identifier, where applicable.
- Representative image.
- Short description.
- Important characters.
- Relevant storylines.
- Doctor Doom's connection to the universe.

Clicking a universe should open a detailed view.

### Important

Do not treat different comic continuities and cinematic universes as interchangeable.

Clearly label:
- Comic continuity.
- Cinematic continuity.
- Alternate universe.
- Adaptation.

---

# 8. Knowledge Graph — Main Feature

This is the most important interactive feature of the website.

Create an interactive Knowledge Graph that visualizes the relationships between Doctor Doom and the Marvel universe.

The Knowledge Graph should feel like a futuristic intelligence system or a database interface operated from Doom's technological laboratory.

## Visual Design

- Dark black and charcoal background.
- Emerald green connecting lines.
- Silver and grey nodes.
- Green glowing active nodes.
- Animated connections where appropriate.
- Subtle grid or technological background.

## Graph Nodes

Create nodes for:

- Characters.
- Movies.
- Universes.
- Comic storylines.
- Organizations.
- Locations.
- Technologies.

## Relationship Types

Represent relationships such as:

- Ally of
- Enemy of
- Rival of
- Family of
- Appears in
- Belongs to universe
- Created by
- Connected to
- Located in

Only display relationships supported by reliable sources.

## Interactions

Users should be able to:

1. Zoom in and out.
2. Drag and move nodes.
3. Click nodes to explore them.
4. Highlight connections.
5. Search for a character or movie.
6. Filter nodes by category.
7. Reset the graph.
8. Navigate from one connected entity to another.

## Node Selection

When a user clicks a node, show a side panel containing:

- Name.
- Image, if available.
- Category.
- Description.
- Important relationships.
- Related entities.
- Link to the full profile.

## Example Graph

Doctor Doom should be the central node.

Example relationships:

- Doctor Doom → Rival of → Reed Richards
- Doctor Doom → Associated with → Fantastic Four
- Doctor Doom → Rules → Latveria
- Doctor Doom → Connected to → Avengers
- Doctor Doom → Appears in → Relevant comic storylines
- Doctor Doom → Connected to → Valeria Richards

The graph must be data-driven rather than a static image.

Use a suitable graph visualization library such as React Flow or Cytoscape.js.

---

# 9. About Page

Create an About page explaining the purpose of the website.

Include:

- What the website is about.
- Why Doctor Doom is an important Marvel character.
- What visitors can explore.
- Introduction to the Knowledge Graph.
- Sources and references.

Design:
- Minimal.
- Dark background.
- Green and silver accents.
- Clear typography.

Mention that this is an independent fan/informational project and is not officially affiliated with Marvel.

---

# 10. Footer

Create a consistent footer across the website.

Include:

- DOOMSDAY branding.
- Navigation links.
- About.
- Characters.
- Movies.
- Universes.
- Knowledge Graph.
- Sources and references.
- Copyright/disclaimer information.

Include an appropriate disclaimer:

"This is an independent fan-made informational project. Marvel characters, names, and related intellectual property belong to their respective owners."

---

# 11. Animation and Interaction Guidelines

Animations should be subtle and cinematic.

Recommended effects:

- Smooth page transitions.
- Fade-in section animations.
- Green glowing hover effects.
- Metallic border highlights.
- Slow-moving background particles.
- Subtle card elevation.
- Smooth navigation transitions.
- Interactive graph animations.

Avoid:
- Excessive glowing.
- Fast flashing effects.
- Too many particles.
- Heavy animations that affect performance.
- Unnecessary 3D effects.

Respect reduced-motion accessibility preferences.

---

# 12. Responsive Design

The entire website must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:

- Responsive navigation.
- Flexible card layouts.
- Scalable images.
- Readable typography.
- Proper spacing.
- Touch-friendly controls.
- Responsive Knowledge Graph with usable zoom and pan controls.

Do not simply shrink the desktop layout for mobile. Adapt the layout appropriately.

---

# 13. Typography

Use a combination of:

- Bold futuristic typography for major headings.
- Clean sans-serif typography for body content.
- Metallic or muted text treatments for secondary labels.

Suggested fonts:
- Orbitron for futuristic headings.
- Inter for body text.
- Rajdhani for technical labels.

Avoid using too many font families.

---

# 14. General UI Rules

1. Maintain consistent spacing.
2. Use reusable components.
3. Keep the visual hierarchy clear.
4. Maintain contrast between text and backgrounds.
5. Use high-quality images.
6. Use proper image cropping.
7. Avoid overcrowded sections.
8. Keep buttons visually consistent.
9. Provide loading and empty states.
10. Ensure all navigation links work.
11. Use accessible semantic HTML.
12. Keep animations lightweight.

---

# 15. Implementation Instructions

Before starting frontend development:

1. Read this entire `design.md`.
2. Inspect the `@webcomponents` directory.
3. Inspect the `@main` image.
4. Identify reusable visual patterns and components.
5. Understand the existing project structure.
6. Follow the specified Doctor Doom-inspired theme.

Build the website using React components.

Suggested reusable components:

- Navbar
- HeroSection
- ParticleBackground
- CharacterCard
- CharacterGrid
- MovieCard
- UniverseCard
- KnowledgeGraph
- GraphNodeDetails
- SearchBar
- Footer

Keep components modular and reusable.

Do not duplicate UI code unnecessarily.

## Final Design Principle

The website should feel like entering Doctor Doom's digital domain: a sophisticated, futuristic, metallic environment dominated by emerald green, silver, and black.

The Home page should create the cinematic first impression.

The Characters and Movies sections should provide organized information.

The Universes section should explain the broader Marvel connections.

The Knowledge Graph should be the signature interactive feature that connects the entire website.

**The final result should look like a premium Marvel-inspired digital archive, not a generic information website.**

