# Fractus-II

### One Shape, Folded at Every Depth

*A thought experiment on how a single folded geometry might give rise to forces, matter, spin, light, gravity, and the dark universe*

**Ridley DiSiena**

*Version 9 · Public draft · December 21, 2026*

> *The depth was always there, folded and waiting.*

------------------------------------------------------------------------

## Preface

**What I don't know.** Why does every electron have that particular mass? Why three families of matter, with such different masses and the same electric charge for each of the three charged leptons? I can use the equations of modern physics to follow an electron with extraordinary precision. I can't start with the shape I'm imagining here and tell you those numbers.

The question I keep coming back to is what happens along the way. When light makes a pair of charged particles, or a muon becomes an electron and two neutrinos, what carries on through the change? Could the motion be continuous even where the properties we measure come in quite definite steps?

Fractus is a thought experiment. A dynamical law for the substrate remains to be written. The appendices use equations from established physics and worked models to test particular assumptions. What it offers is a single way of seeing, followed as far as it will go, with an honest account kept along the way of what it borrows from known physics, what it is guessing at, and what would still have to be proven before any of it counted as science.

Read it as a lens to look through, not a claim to be believed.

I wrote this to be read aloud. The pictures are places to stop and try something. If you want the calculations, the appendices carry most of them. [Open questions](#open-questions) is my list of places to pick up the thread.

**How much of this am I making up?** Quite a lot of the picture. I bring the questions and decide which hunch to follow. I think out loud with AI, including Claude and Codex. We go back and forth over the ideas, the papers, the equations, the programs, the pictures and these words. Sometimes a suggested question sounds like my own thought by the time I ask it back. Sometimes a result that sounds new is sitting in somebody else's paper.

In the new experiments I've tried to tell you when we are looking at a measurement, a calculation in a model, an illustration or a guess. Ask what we gave the program before looking at what came out. I'm responsible for what I put here.

One habit of this document deserves naming at the start, because it has a precedent. The patterns come first and the mechanisms come after. That is how the particle zoo itself was first organized: the hadrons were sorted into families by symmetry alone in 1961, one missing member was predicted from the pattern and then found, and the quarks were proposed afterward as the things that carried it. This document works the same way. It looks for the pattern and leaves the mechanism as a debt.

One hazard of drawing the universe is that I have to put distance and time into the drawing to see anything at all. A light ray in vacuum has zero spacetime interval along it, yet a clock on my desk can measure the time between sending out a pulse and getting it back. There is no rest frame for light. Two entangled particles can be very far apart even when their joint statistics resist a local explanation. Sometimes the thing that needs correcting is the drawing.

------------------------------------------------------------------------

# Part I: The essay

## A shape instead of a stage

Picture spacetime not as an empty stage that things happen on top of, and not as a fine grid of tiny pixels either, but as a single folded shape with real structure inside it.

Think of a coastline, or the branching of a tree, or the inside of a lung. Look closer at any part of it and you find more structure, and the structure you find looks like the structure you already saw, echoed again at a smaller size.

<figure id="fig-003" class="fractus-figure" aria-labelledby="fig-003-label">
<img src="assets/figures/v7/fig-003.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="One Shape" />
<figcaption><span id="fig-003-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 003</span>One Shape</span> One Shape is the conceptual cover artwork.</figcaption>
</figure>

That word echoed matters, and one distinction has to be made right at the start, because everything rests on it. This is not the same picture copied identically at every size, like the endlessly repeating fractal on a poster. It is something looser and more alive: the same way of building, working at every scale, producing patterns that rhyme with one another without being exact copies. The same hand at work at every depth, drawing something a little different each time.

This kind of rhyming across scales is not a new invention. Physics has already found it in several places, and the appendices name them. What is new here is bolder than the observation. It is the claim that these echoes are not a curiosity around the edges of physics but the main organizing principle of the whole thing.

Everything we normally treat as a separate ingredient of the world is, in this picture, one more feature of that single shape. A particle is a knot tied in it. A force is a channel running through it. Gravity is the shape flexing as a whole. Light is a ripple traveling along its surface. There is no stage and no separate cast of actors. There is only the geometry, and the things we call physics are the different things this one shape is doing at different depths.

And the shape does not sit on top of some outside clock, waiting for time to move it. The whole of it, past and future together, simply is. What we live as the flow of time is us counting our way along the shape from the inside, following its grain in one direction, the way you feel a story move even though all its pages already exist at once. We do not travel across the shape. We count along it from within, and we call that count history. What the grain is, and what does the counting, is taken up in the section on time.

One more word belongs in this opening, because the middle of this document turns on it. The substrate is treated here as continuous: a fluid, flowing topology rather than a grid of quantized cells. It is also never still. Its native behavior is a restlessness this document calls the **tide**, always winding in or winding out, with nothing outside driving it. The tide is not caused by anything. It is simply what the substrate is.

Continuity does not mean that everything about a particle can slide smoothly, though, and four things are kept apart from here on. The substrate is continuous. The depths at which a pattern can hold together are discrete, a short list of allowed levels. A particle's identity is protected by something that cannot be smoothly undone. And its persistence, the fact that it stays a finite size for a while, comes from a balance that can eventually tip. The size of a pattern can vary continuously within one allowed level. In this passage, depth names the proposed discrete level.

::: {.aside .draft-insert aria-labelledby="depth-guide"}
### Five meanings of depth {#depth-guide toc-label="Five meanings of depth · draft"}

Use ordinary energy scale as the reference. As the manuscript moves from one subject to another, depth can also refer to a family, a coordinate, a repeated rule, or a proposed relation between mechanisms.

**Energy scale**
: A higher-momentum probe can resolve finer structure. The measured change of the strong coupling with momentum supplies the baseline. [When would depth add something to scale?](#appendix-c-15-depth)

**Generation**
: The electron, muon and tau occupy three family positions. Fractus proposes that a common rule selects these positions. [The family-selection test](#generations-insert)

**Extra coordinate**
: In the loop model, a neutrino mode can have different amplitudes at two contacts along a proposed internal direction. [The contact and propagation example](fourth-neutral.html)

**Recursion level**
: Apply a winding rule again and the drawing gains another layer. The W manifold uses recursion as a visual device. A physical recurrence would need to predict observable level spacings. [W manifold in the Atlas](atlas.html#decay)

**Nesting of grips**
: Fractus asks whether a particle's coupling to the Higgs and the strong dressing of a quark could be related through a common mechanism at different levels. [The matched quark-dressing comparison](#strong-grip-insert)

[Research table with proposed tests](evidence/depth-table.html)
:::

On this reading, discreteness is not a sign that the substrate is built from pieces. It is what a continuous, restless thing produces when a pattern has to come back on itself. That is in the spirit of how the hydrogen levels were first derived, as standing waves. What selects the allowed depths is not known, and the section on closure and persistence sets out what would have to be found. There is a second point here, and the rest of this document leans on it. A continuous shape can meet that requirement in more than one way. This document proposes that the different ways show up as different particle properties. That one idea ties together the fourth color, the neutrino, and the hidden turning of mass. The same section sets it out.

If a single shape has to show up differently at different depths, then something has to happen between one depth and the next. That something, this document will argue, is a fold. Hold the word. It comes back.

## One channel becoming many

Start with something familiar and see it differently.

<figure id="fig-004" class="fractus-figure" aria-labelledby="fig-004-label">
<img src="assets/figures/v7/fig-004.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Shared Channel" />
<figcaption><span id="fig-004-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 004</span>Shared Channel</span> The same proposed geometry is read at different resolutions. The ordering shows scale, with no implied time sequence.</figcaption>
</figure>

A familiar account of the early universe tells of forces separating as things cooled. The parting of electromagnetism and the weak force belongs to established physics; a common origin with the strong force and gravity remains conjectural. The proposed history is told as a sequence of events after a beginning.

Tell it instead as a fact about scale.

Here depth follows the energy scale of the probe. At the finest resolution and highest energy, this framework proposes that the channels carrying the forces are not separate things at all. They are one system of passages, undivided. There is nothing yet that distinguishes what we will later call gravity from what we will later call the strong force. Everything runs through the same tunnels.

Read the same structure at a coarser scale, at lower energy, and the single passage divides. Gravity may be rooted in the deepest workings of the substrate while showing up as its broadest collective behavior, the overall shape of the whole thing. The others resolve inside it, down to the familiar parting of electromagnetism from the weak force.

On this reading the forces were never created one by one. They are the same channel system seen at different depths, unified where the structure is fine and distinct where it is coarse.

**Established physics.** Here is a piece of the mathematics that keeps me coming back to geometry. Suppose I choose a different set of internal directions here than you choose next door. To compare a particle’s orientation in the two places we need a rule for carrying it between them. In a gauge theory that rule involves a field. The symmetry tells us how the field must adjust when we change our labels. We still need equations for what the field does.

The [Standard Model](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-standard-model.pdf) gives us eight gluon fields, three weak fields and one hypercharge field. The Higgs field in the vacuum leaves the photon massless while the W and Z have mass. All that works with gauge symmetry intact in the underlying equations. Reading the fields as channels of a single shape is my conjecture.

The strengths we infer for the interactions change with energy too. With the usual unified normalization the three approach one another at high energy, missing an exact meeting in the Standard Model alone. Adding particles can change that outcome. Even a meeting would leave me asking what picked those particular channels.

What is hidden in that word “resolution”? A small turn around a folded direction could make some patterns costly to excite and leave others within easy reach. Physicists have built models in which this happens. The harder question is what chooses the turn. If I choose it to give me the forces I already know, I have put the answer into the fold. [Open questions](#open-forces) follows that problem through some of the attempts to solve it.

### Who chose the turn? {#who-chose-the-turn}

**Checked in a model.** Here is how easy it is to get an answer I like. Imagine carrying five internal directions once around a tiny circle. Three come back as they started. The other two come back reversed. A field connecting the two sets has to vary on the way round. That variation costs energy. At low energy we can miss those connections altogether.

Count what’s left. In this example we get twelve light field directions, with precisely the symmetry pattern of the strong and electroweak interactions. That looked encouraging until we changed which way the five came back.

[Try changing the resolution on both circles](assets/v9/matter/circle/index.html)

Watch just one dashed link on each side. They brighten together, all the way from the coarsest view to the finest. The second circle leaves **sixteen** light directions. Even a perfect measurement of that one relative response would miss the difference.

Then we let the turn itself settle. In this approximation the gauge field alone prefers **all twenty-four** directions light. [Kojima, Takenaga and Yamashita](https://arxiv.org/pdf/1608.05496v2) had already shown how selected matter fields and return conditions can change the answer. We used their one-loop potential and recovered the contrast between their cases 5 and 2. With the second choice the three-and-two split is favored.

I can put the split in the turn. I can move the choice into what travels around the circle. What I would love to do is specify the contents for some other reason and find twelve waiting for me. [The next tests](#open-forces) include what this circle still owes us for the photon and for gravity.

### The fourth color

The channel picture has a sharper version in the matter particles themselves. It comes from a worked theory, not from this framework, and its standing is marked as it goes.

<figure id="fig-005" class="fractus-figure" aria-labelledby="fig-005-label">
<img src="assets/figures/v7/fig-005.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Fourth Color" />
<figcaption><span id="fig-005-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 005</span>Fourth Color</span> The proposed Pati-Salam multiplet puts a lepton alongside the three quark colors in each row.</figcaption>
</figure>

**One generation is a package.** Each generation of matter holds an up-type quark and a down-type quark, each in three colors, plus a charged lepton and its neutrino. Take the leptons away and the theory stops being mathematically consistent. Certain quantum leftovers, called anomalies, must cancel within each generation. They cancel only when the quark charges are counted three times, once for each color, against the lepton's charge of minus one. Add up every charge in one generation and the total is exactly zero. So the three colors and the thirds in the quark charges are one fact, not two. It is also why the proton's charge matches the electron's exactly, and why a hydrogen atom is precisely neutral.

That much is established. What it does not supply is a reason. The Standard Model assigns the charges that make the cancellation work. It does not explain them.

**The lepton as a fourth color.** In 1974 Pati and Salam proposed an explanation. Quarks come in red, green and blue. In their theory the lepton is the same particle in a fourth color. The electron is the fourth face of the down quark, and the neutrino is the fourth face of the up quark. One particle, four faces.

At high energy the theory has three forces. One is a strong force acting on four colors instead of three. One is the familiar weak force, which acts on left-chiral matter. Chirality, often called handedness, is a built-in orientation that a matter particle carries, with a mirror version of the same property. This document uses chirality and orientation throughout. The third is its mirror, a weak force that acts on right-chiral matter. The four-color strong force needs fifteen carriers. Eight of them only shuffle red, green and blue among themselves, and these are today's gluons. Six swap a quark color with the lepton color, and these are called leptoquarks. The last one is neutral. The charge it carries is the difference between the count of quarks and the count of leptons, written in physics as B minus L.

**The force splits, not the particle.** When the four-color symmetry breaks, the leptoquarks become enormously heavy, the same way the W and Z became heavy at the electroweak break. The eight surviving gluons never touch the fourth color. So the lepton loses nothing. It was never cut away from the quarks. The force that remains simply cannot see it. The lepton is left standing outside a strong force it once shared.

This is the opening idea of this section, seen in a new place. There, one channel system read at a coarser depth divides into many. Here the same thing happens with the electron standing where the force stood. At fine depth the lepton is a fourth color. At coarse depth it is a separate particle, outside the strong channel. In this framework's language, the split is the depth. The seam subsection makes that phrase precise by asking what survives the split unchanged.

**Where the thirds come from.** The theory also gives the charges a reason. Every quark carries one third of a unit of B minus L, because three quarks make one proton. Every lepton carries minus one. In Pati-Salam, electric charge is the sum of two parts: half a unit up or down from whichever weak force the particle feels, plus half of its B minus L. That single rule gives every charge in a generation. The up quark comes out at plus two thirds, the down quark at minus one third, the neutrino at zero and the electron at minus one.

Quarks and leptons differ only in B minus L. The lepton's whole unit cancels the halves cleanly. The quark's third leaves a sixth over, and that leftover sixth is where the thirds come from. Appendix A, 'The fourth color and its charge rule,' gives the formula and the table.

The output of that rule is established, because it reproduces the charges the Standard Model assigns. Reading those charges as B minus L plus a mirror weak charge is the Pati-Salam explanation, and it is unconfirmed.

**What the theory does not do.** It does not explain why there are three generations. It copies the pattern three times. Nor does it predict the mixing angles. Its simplest versions predict that quarks and leptons mix alike, which is wrong. Getting small quark mixing and large neutrino mixing needs added structure, usually through the heavy neutrino described in the first lean section.

**Where it stands.** No direct evidence for the theory has been found. Leptoquarks have not appeared at the Large Hadron Collider. In the simplest versions, rare kaon decays push the four-color breaking scale above roughly a thousand TeV. Versions with more freedom in how quarks pair with leptons can bring that down to tens of TeV. The mirror force's charged carrier is excluded below roughly five to six TeV, depending on the mass of its partner neutrino. Proton decay, predicted by most unification schemes, has never been seen, and the proton's lifetime exceeds about ten to the thirty-fourth years. Pati-Salam alone does not force fast proton decay, but the larger theories built on it generally predict some.

In its favor, charge quantization comes free, the three force strengths nearly meet at high energy, and neutrino masses fit the scale the seesaw needs. The theory is unconfirmed but fully worked, and a larger unified theory, SO(10), contains it.

## The first lean

Now a question that any single shape has to answer. If everything comes from one structure, why is the world not perfectly symmetrical?

<figure id="fig-006" class="fractus-figure" aria-labelledby="fig-006-label">
<img src="assets/figures/v7/fig-006.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Mirror Lean" />
<figcaption><span id="fig-006-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 006</span>Mirror Lean</span> The Standard Model charged weak current treats the two chiralities differently. The deeper geometric lean remains a Fractus conjecture.</figcaption>
</figure>

Picture the seam down the middle of a deeply folded figure, the balance point between two mirrored halves. That seam is an equilibrium, but an unstable one. A structure that stays perfectly balanced there stays undifferentiated. To have distinct structure at all, it has to lean.

Somewhere early in its own internal history, the substrate may lean. When it does, one orientation becomes dominant and its mirror becomes recessive, still present but nested underneath and suppressed. Which one we happen to call matter is arbitrary. Had the shape leaned the other way, beings made of the other orientation would write this same paragraph with the labels swapped. The necessity is in the leaning. The direction is free.

**The lean has an established face.** The weak interaction treats a particle and its mirror differently. For a spin-one-half matter field, the two chiral components give a precise meaning to the two orientations in this picture. The charged weak interaction selects the left-chiral matter fields and their conjugates. The neutral weak interaction also distinguishes the two sides but has different couplings. Parity violation was established in cobalt-60 decay in 1957. Appendix A gives the distinction between chirality, helicity and the charged and neutral currents.

The neutrino makes this difference especially visible. Ordinary weak production and detection overwhelmingly select negative-helicity neutrinos and positive-helicity antineutrinos at high energy. That is not evidence that a massive traveling state contains only one chiral component. The nature of its mass, and whether additional sterile states exist, remains open.

The mirror is broken twice. Parity alone can be repaired by also swapping matter for antimatter, a combined operation physicists call CP. In 1964 that combination was found to be broken too, first in the decays of neutral kaons and later in B mesons. The breaking is small, and it is fully accounted for by a single phase in the quark mixing matrix described later in this document. The combination of all three mirror operations, which adds a reversal of time, is believed exact and has never been seen to fail.

So the substrate leaned, and established physics already knows where. What this framework must still say is whether its lean is this one, the weak sector's chirality, or a deeper lean that the weak sector merely inherits. That is left open.

**A candidate for a deeper lean.** The fourth-color theory carries one candidate for the deeper version. In its left-right form, worked out by Mohapatra, Pati and Senjanovic in 1975, parity is a perfect mirror at high energy. A second field, like the Higgs but settling at a much higher scale, breaks the mirror and gives the carriers of the mirror weak force enormous masses. A carrier's mass sets its range, and its effects fall with the square of that mass. So the mirror force is not gone. It is present but too heavy to feel.

The carriers themselves are not chiral. What is chiral is which matter they couple to. On this reading, the chirality and orientation we see in the weak force are a record of which set of carriers survived to low energy. That is the first lean written as a symmetry break. It is proposed physics, not established, and no mirror carrier has been found.

**Two things the lean does, kept separate.** The lean does one structural thing and one quantitative thing, and they are not the same.

The structural thing is the branching itself. The substrate chose an orientation, and charged knots ended up on one side with their mirrors on the other. A perfectly balanced universe, equal in matter and antimatter, would still have two branches. The branching needs no imbalance at all.

The quantitative thing is why the matter branch ended up more populated. The lean alone cannot do that. Established physics states the three conditions any account must meet, named for Sakharov. There must be a process that changes the count of matter particles, there must be a violation of both charge symmetry and the combined CP symmetry, and there must be a departure from equilibrium so the change can lock in. All three are known to exist in the Standard Model. The measured CP violation is far too small, by many orders of magnitude, to produce the observed excess. The shortfall is quantitative, not qualitative. The leaning is the image. The mechanism is a debt, and below this document records a candidate for paying it.

### The unbranched knot

Here is a question the lean forces, and it leads somewhere this document did not expect.

<figure id="fig-007" class="fractus-figure" aria-labelledby="fig-007-label">
<img src="assets/figures/v7/fig-007.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Neutrino Scales" />
<figcaption><span id="fig-007-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 007</span>Neutrino Scales</span> The observed light neutrino sector and the model-dependent heavy seesaw scale leave intermediate possibilities open. The spacing is schematic.</figcaption>
</figure>

An electron carries electric charge of minus one. Its mirror, the positron, carries plus one. Charge is conserved exactly, so an electron can never turn over into its mirror mid-flight. The turnover would have to create or destroy charge. Whatever an electron does as it moves, it is forced to stay an electron, and its mirror lives on the other branch of the lean, reachable only by annihilation. Charge is what keeps the electron on its own side of the seam.

The neutrino is the only elementary matter particle with no electric or color charge. It still takes part in the weak interaction. A bookkeeping count called lepton number distinguishes a neutrino from an antineutrino in the Dirac case, but no known exact gauge charge requires that distinction. Neutrality permits the Majorana possibility; it does not select it.

So the neutrino is the one knot where the mirror is allowed as a partner. Established physics has two names for the two possibilities. In the first, the neutrino is like every other matter particle, with a right-chiral partner that exists but interacts with nothing, a sterile twin. In the second, the neutrino is its own antiparticle. The left-chiral state we call a neutrino and the right-chiral state we call an antineutrino are one object seen from two sides. There are not four states with two missing. There are two states total, and we have seen both. Physicists call the second possibility a Majorana neutrino, and it is being tested right now.

In this framework's language, charge is what branches the shape. The first lean split the substrate into two mirrored halves, and charge is the label that keeps every charged knot on one half with its reflection on the other. The author proposes that the neutrino is where the two sides rejoin, the unbranched knot. This is an interpretation of the Majorana possibility, not a consequence established by neutrality alone.

**The neutrino as hinge.** The fourth-color theory makes the neutrino the hinge of the whole structure. Its mirror side cannot be built without a right-chiral neutrino, so that partner is required, not optional. In minimal versions one field does several jobs at once. It breaks four colors down to three. It breaks the mirror weak force. And it gives the right-chiral neutrino a large Majorana mass, the kind of mass that makes a particle its own antiparticle. That mass is the field's settled value times a coupling, and it breaks B minus L by two units. Through the seesaw described in the next subsection, the same heavy mass makes the visible neutrino tiny and lets it be its own antiparticle too.

So in this theory neutrality is not the whole reason the neutrino can rejoin its mirror. The same break that hides the fourth color from the strong force is what allows it. That is proposed theory, worked out and unconfirmed.

**Three readings of the neutrino.** That leaves three ways to read the neutrino's strange properties, kept apart by their standing. In established language its mass is a higher-order effect. In the Standard Model it can appear only through a single term suppressed by a very large energy scale, and the seesaw is one way to supply that scale. In the fourth-color theory, that large scale is where the fourth color split off, so the first two readings can be one and the same. The third reading, that something about the neutrino is buried in the strong force itself, has no established support. It led to the flip recorded in the native ringing.

The test is a decay called neutrinoless double beta decay, in which a nucleus changes two neutrons into two protons and emits two electrons with no neutrinos. Seeing it would strongly support the neutrino being, at least in part, its own antiparticle. It would not establish that the branches of the first lean rejoin; other accounts predict the same signal. A null result so far does not rule the reading out. To earn a decisive test, the framework must first predict a minimum rate that experiments could pass. Appendix A, 'What the double-beta search can establish,' gives the precise implication.

This remains a question with an experiment attached. The interpretation is open, and the framework has not yet earned a numerical prediction.

### A candidate for the lean's debt

The unbranched knot may also be the thing that pays for the imbalance, and the idea is established, if untested.

Start with a puzzle. Neutrinos are vastly lighter than the electron. One widely used answer, called the seesaw, adds heavy neutral partners. In its simplest form, a larger partner mass can suppress the visible mass, with the relation also depending on an unknown coupling. There is no single measured mass for the hidden partner. A very high scale is one possibility, not a prediction of the observed light mass alone. Appendix A gives the conditional relation.

The fourth-color theory gives the coupling a natural size. The neutrino is the up quark's fourth face. So minimal versions expect its Dirac mass, the part that pairs its two chiral faces, to match the up-type quark of its generation at the unification scale. For the third generation that is the top quark, about 173 GeV. With a visible neutrino near five hundredths of an electron-volt, the hidden partner then lands near ten to the fourteenth or fifteenth GeV, close to where the forces are thought to unify. At a fixed heavy-partner mass, the light mass rises with the square of the Dirac mass. At a fixed Dirac mass, it falls as the heavy partner gets heavier. Using the quoted top mass gives an illustrative scale. A unification calculation would use the mass parameter evolved to the scale of the proposed break. That is model-building, not a measurement.

Those heavy partners sit on the seam by construction. They are their own mirrors, with no charge to branch them. In the first instants of the universe they would have been produced in huge numbers and then decayed, into a lepton plus a Higgs or into an antilepton plus an anti-Higgs. If those two routes run at slightly different rates, which CP violation allows, the decays leave slightly more leptons than antileptons behind. The universe cools, the heavy partners are gone, and the excess cannot be undone.

The last step is a conversion. A known process in the hot early universe, called a sphaleron, can turn part of a lepton excess into a baryon excess. It is the weak field crossing between two wound states of its own vacuum, the same kind of whole-number winding the overturn section describes for the strong force. Physicists call this candidate chain leptogenesis. It is consistent with measured physics but has not been established as the source of the cosmic imbalance. Double-beta decay and neutrino CP measurements bear on related ingredients; neither would prove that this history occurred.

For this framework the fit is striking. A knot on the seam, a configuration so deep it was real only in the first instants and then was gone, and the lean's debt paid by it. It is pinned here as the candidate mechanism, not the answer.

One discomfort belongs beside the high-scale version: it leaves an enormous gap between visible neutrinos and hidden partners. Other seesaw constructions put new states much lower, and some can support leptogenesis. If generations are depths, the framework must say whether a distant hidden partner is another rung or a different kind of configuration. That is an open question, taken up again in the dark sector.

One connection is recorded as a question. If two of the heavy partners came out nearly equal in mass, their decays could favor leptons over antileptons far more strongly than usual. This established effect is called resonant leptogenesis. It works when the mass gap between the pair is comparable to how quickly they decay, and it lets the heavy partners sit far below the unification scale. Appendix J tests whether the seam could select such a pair, and that work is open, as Appendix D, task 47, records. So the link is conditional: if the seam selects a near-equal pair, this route becomes available. The pair's splitting has not yet been compared with its decay rate here.

::: {.section .draft-insert aria-labelledby="two-term-fold-insert"}
#### Where the light neutrino sits in the fold {#two-term-fold-insert toc-label="The neutrino fold · draft"}

The simple seesaw gives the fold a precise starting point. For one family, when a heavy partner dominates the light mass, multiplying the two masses gives approximately the square of the Dirac mass. On a logarithmic ladder the light and heavy masses then lie equally far on either side of that Dirac mass. The top-quark example above puts the hinge near the electroweak scale by choosing a Dirac mass of that size.

**The mirror fold.** Picture the sky reflected in a lake. The sky is the symmetric sanctum. The lake is the shattered realm, where the waves pull the reflection out of alignment. In the drawing, a dashed mark above the hinge shows where a charged particle below would land in a perfect reflection. It marks a position on the mass ladder. The ripples give us a way to picture shattered symmetry.

The neutrinos give the picture a quantitative test within the model. Start with three light masses and give each pair the same Dirac mass, as in the aligned type I seesaw example. The lightest neutrino then pairs with the heaviest of the three proposed partners. Raise the chosen Dirac mass from 172.56 to 500 GeV and all three heavy partners move up by a factor of 8.40. The light masses and the electroweak band stay where they were. The higher hinge is an illustrative input. [Move the hinge and fold the particle map](mirror-fold/index.html) · [Minkowski's 1977 seesaw paper](https://doi.org/10.1016/0370-2693(77)90435-X).

A left-right model with parity and a pair of triplet fields gives a second contribution. The light neutrino can get a mass directly from the left triplet, as well as indirectly through its heavy partner. If the left triplet's vacuum value is induced inversely with the right triplet's, both contributions fall as the right scale rises at fixed couplings. The inverse scaling behind the fold then survives, with a hinge determined by both terms. They can partly cancel. The simple Dirac hinge returns when the direct term is negligible.

The mirror weak carrier also gets its mass from the right scale, through a gauge coupling, while the heavy neutrino gets its mass through a separate triplet coupling. Putting the mirror W at a particular fold scale is therefore a physical hypothesis. The observed light mass alone leaves that scale and the choice of heavy partners open. Those are questions for [The seam](#the-seam), alongside the [separate question of reactor mixing](#reactor-mixing-insert).

<figure id="double-cone-figure" class="round-still">
<div class="viz-pair">
<div>
<h3 id="top-fold">Top fold · −++</h3>
</div>
<div>
<h3 id="direct-mirror">Direct mirror · +++</h3>
</div>
</div>
<figcaption>Gold marks the electroweak hinge. Silver marks the left seam. The upper markers represent hypothetical heavy partners. <a href="double-cone.html">Rotate the double cone and compare the model spectra</a>.</figcaption>
</figure>

The two-term relation and its assumptions

In the real one-family benchmark the signed mass parameter is *m*~ν~ ≃ *f v*~L~ − *m*~D~^2^ / (*f v*~R~). The calculation takes *v*~L~ = β*k*^2^ / *v*~R~, with electroweak bidoublet scale *k*, fixed scalar coefficient β and shared triplet coupling *f*. With *y*~D~ = *m*~D~ / *k*, the physical mass product is *M*~N~\|*m*~ν~\| ≃ *k*^2^\|β*f*^2^ − *y*~D~^2^\|. In the right-triplet-dominated limit the mirror W mass is proportional to *g*~R~*v*~R~. [Fold derivation and benchmarks](evidence/two-term-fold.html){target="_blank" rel="noopener"} · [Triplet and mirror carrier assumptions](evidence/triplet-seam-statement.html){target="_blank" rel="noopener"}

With both terms present, solving for the heavy sector at fixed light and Dirac inputs and fixed triplet vacuum values gives two branches per mode and eight for three generations in the aligned benchmark. The light spectrum and mixing enter as inputs. A rule that picks the physical branch remains open. [Left-right seesaw duality](https://arxiv.org/abs/hep-ph/0509299){target="_blank" rel="noopener"} · [Heavy-neutrino research map](availability.html#research-archive){target="_blank" rel="noopener"}
:::

### The seam

The author takes the unbranched knot further. This subsection is conjecture throughout. Each idea is paired with the hook it has in established or proposed physics, and with what it does not yet have.

**The seam.** Call the place where a particle and its mirror still fit together the seam. The seam conjecture asks whether a physical rule makes the light neutrino self-mirrored, giving it a Majorana mass. Electric neutrality leaves both Dirac and Majorana possibilities open. Fractus still has to derive which outcome follows from the symmetries and interactions of the seam. Establishing a Dirac light neutrino would rule out this self-mirroring conjecture for that neutrino. Establishing a Majorana mass would establish a property the conjecture seeks to explain. The proposed geometry would still need an independent test. Every other particle carries the seam too, but only the neutrino sits on it. A charged particle cannot be its own antiparticle, so its seam cannot be the same kind.

**No before and after.** The usual story reads the four-color break as an event. First the strong force splits, and then the neutrino becomes its own mirror. The author reads it the other way. The neutrino being its own antiparticle is not a consequence of the split. It is the split.

The hook is in the mathematics of the fourth-color theory. There the break is defined by a field settling to a nonzero value, and the heavy neutrino's mass is that same value times a coupling. In this benchmark one background changes the gauge symmetry and can generate a heavy Majorana mass through its own coupling. That shared dependence is the starting point for the conjecture that the two effects describe one geometric change.

**What stays the same across the split.** The phrase the split is the depth becomes precise once we ask what survives the split unchanged. The background that breaks four colors to three carries two nonzero charges. It has one unit of mirror weak isospin and two units of B minus L, signed so that they cancel in the combination that becomes hypercharge. So that combination survives as a long-range label, and electric charge survives with it after the later electroweak break. Mirror isospin and B minus L do not survive separately. Losing B minus L as a sharp label is exactly what lets the right-chiral neutrino take a Majorana mass. One configuration changes which forces stay long-range and opens the neutrino's self-mirrored mass in the same act. That is the strongest version of no before and after.

<figure id="fig-008" class="fractus-figure" aria-labelledby="fig-008-label">
<img src="assets/figures/v7/fig-008.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Shared Field" />
<figcaption><span id="fig-008-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 008</span>Shared Field</span> One background in the benchmark leaves hypercharge unbroken. The same background can enter both mass terms while their coefficients remain independent.</figcaption>
</figure>

That fits a habit this document already has. The opening section tells the parting of the forces as a fact about scale, not a sequence in time. At fine depth the lepton is a fourth color. At coarse depth the same structure shows up as a separate, self-mirrored neutrino. The split is the depth.

What is not established is that the neutrino side is the root. The mathematics is symmetric about that. Calling the neutrino the more fundamental reading is the author's choice. To earn it, the reading needs a prediction that the ordinary reading does not make.

**What the benchmark leaves free.** The same background sets two masses, and they do not share a dial. The heavy carriers of the broken forces get masses set by the background's size times the strength of those forces. The heavy neutrino gets a mass set by the same size times a separate coupling that belongs to the neutrino alone. The theory lets that second coupling take any value without touching the first. So the ratio of the heavy neutrino's mass to the heavy carriers' masses is free, and Pati and Salam's theory does not predict it. If Fractus reads the two effects as one geometric act, it should fix that ratio, or select a pattern of neutrino masses that the ordinary theory leaves open. That would turn the picture into a number.

The seam might also select a pattern among the heavy neutrinos while leaving their common scale free. One possibility is that two of the three heavy neutrinos stay almost equal in mass while the light neutrinos split. Several routes toward either target have been tried, some borrowed from existing models and some worked out fresh. So far each leaves the ratio free unless an added rule fixes it, and none has shown that the seam selects the pattern. The question stays open as Appendix D, task 47, and Appendix J records the routes and where each one stops.

::: {#reactor-mixing-draft .section .draft-insert aria-labelledby="reactor-mixing-insert"}
#### Can the seam set the reactor angle? {#reactor-mixing-insert toc-label="Reactor mixing · draft"}

The heavy masses are one place to ask what the seam fixes. There is a similar question on the light side, and here a number can already be measured. A reactor sends out electron antineutrinos, each a blend of three states with different masses. As they travel, the states fall out of step, changing how often a detector sees the electron flavor. The reactor angle, θ~13~, tells how much of mass state 3 is in that blend. The ordinary oscillation calculation takes that angle from the data. A geometry for the seam would have to give it a value of its own.

So far the seam leaves the angle free. In a seesaw calculation, the seam's family couplings can be changed to give a reactor angle of zero or fifteen degrees while the light masses and the other mixing angles stay the same. The measured angle was held out. Both choices for the heavy partners allow the change.

**Where the weak current meets the loop.** There is one place to look for the missing rule. In a model of the neutral states as waves on a loop, the third wave has a node. At that point its amplitude goes through zero. A symmetric weak current centered on the node samples the two sides equally and their contributions cancel. Move the current to one side and it picks up some of the third wave, with the same neutral spectrum. The calculation of the charged lepton gives its profile on a separate wall. To fix the overlap, the weak interaction has to say where that wall meets the loop and how the electron current crosses it.

<figure id="node-diagram" class="draft-figure" aria-labelledby="node-title">
<h4 id="node-title">Move the weak contact across the node</h4>
<div class="figure-key">
<span>Third neutral mode</span><span>Test contact</span>
</div>
The neutral mode is negative on one side of the node and positive on the other. Moving the contact changes how much it samples each side.
<div class="axis" aria-hidden="true">
<span>−π/2</span><span>Node at 0</span><span>π/2</span>
</div>
<div class="probe">
Contact offset (loop degrees)
+30° · overlap +0.253
</div>
<p>A centered contact gives zero overlap. Moving it 30° to the right gives +0.253, and moving it 30° left gives −0.253 in the chosen sign convention.</p>
<figcaption>An unwrapped segment of the neutral loop with a fixed-width test contact. The contact height is schematic and the readout is the signed overlap with mode 3 for the normalized cosine contact. It measures a model amplitude. Converting it to a reactor angle would require the physical weak currents and their normalization. <a href="#reactor-mixing-insert">Back to passage</a></figcaption>
</figure>

**A test between neighboring depths.** A separate proposal relates the first two neutrino masses to the solar mixing angle and sets the electron--tau entry of the full light-neutrino mass matrix to zero. Both conditions together tie the reactor angle to the atmospheric angle, θ~23~. With the archived reference inputs, the measured reactor angle then requires an atmospheric angle of at least 48.28°. When the inputs are allowed to vary, the published fit profiles admit an example at 48.31°. Below forty-five degrees there is no overlap at level 9 of those profiles. The full joint fit was unavailable, so the cost of imposing the rule is still open.

The loop gives a concrete place to look for a mechanism, and the neighboring-depth rule gives an observable test under its own assumptions. The seam still owes the rule that fixes the electron current. That is the same demand made of the charge conjecture below: a geometry should tell us why the observed values come out as they do.

Topic map and research evidence

[Passage](#reactor-mixing-insert) · [Displaced-node diagram](#node-diagram)
: The two-pin loop supplies the odd third mode. Translating a unit-normalized test contact changes the signed overlap as the sine of its offset. Its half-width is held fixed at π/6. Relating the overlap to the measured angle requires the physical weak currents, their normalization and a check of contributions from higher states.

Assumptions and reports
: The [counterexample](evidence/seam-theta13-check.html){target="_blank" rel="noopener"} holds the Dirac mass matrix and triplet field values fixed as well as the light masses and other mixing angles. The [weak-vertex audit](evidence/seam-displaced-node-results.html){target="_blank" rel="noopener"} identifies the missing wall-to-loop match. The [profile report](evidence/seam-neighboring-depth-results.html){target="_blank" rel="noopener"} assumes m~1~/m~2~ = tan² θ~12~ and an exact electron--tau zero in the full effective light matrix. A zero in the elementary triplet alone can be filled in by other mass contributions.

Reproduction and data
: The 48.28° floor uses archived central solar and mass-splitting inputs and the [Daya Bay reactor center](https://arxiv.org/abs/2406.01007){target="_blank" rel="noopener"}. The [reproduction code](evidence/seam_neighboring_depth.py){target="_blank" rel="noopener"} finds the separate 48.31° example in the normal-ordering [NuFIT 6.1](https://www.nu-fit.org/node/309){target="_blank" rel="noopener"} profiles with IceCube IC24 and Super-Kamiokande atmospheric data. It satisfies the complex zero and passes all 22 profiles, with a maximum profile cost of 1.43. The level-9 lower-octant result uses the released profiles and the reported interpolation. The profiles minimize over different omitted coordinates, so passing them leaves the joint fit penalty and exclusion significance undetermined. The [authors' data archive](https://github.com/szieba/correlations/blob/main/correlationsv61.tar.gz){target="_blank" rel="noopener"} supplies the TByes normal-ordering table.

Open question
: Can a common weak vertex fix the wall-to-loop matching and the part of the electron current that changes sign under reflection, with θ~13~ held out? See [I.4 for the solar rule and texture test](#solar-rule-evidence), [C.10 for the anchor-matching condition](#appendix-c-10), and [D.16](#appendix-d-16) and [D.29](#appendix-d-29) for the open tasks.

[Back to the passage](#reactor-mixing-insert) · [Mixing, and three changes of basis](#mixing-and-three-changes-of-basis)
:::

**Charge is the seam held open.** This is the headline conjecture. The neutrino is not the exception. It is the original state. The self-mirrored neutrino is the seam still closed, and every charged particle is the same seam split. Charge is what holds a particle and its antiparticle apart, the crack in the seam seen from the other side. A quark and an antiquark are a split seam, not a separate fact. Charge is the label that tells the two halves apart.

<figure id="fig-002" class="fractus-figure" aria-labelledby="fig-002-label">
<img src="assets/figures/v7/fig-002.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Seam" />
<figcaption><span id="fig-002-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 002</span>Seam</span> Fractus seam conjecture. Left, a shared edge represents the proposed self-mirrored configuration. Right, separate edges represent particle and antiparticle distinguishability. The gap indicates no physical distance.</figcaption>
</figure>

The unbranched knot said charge is what branches the shape. This turns the sentence around. Charge does not only sort particles onto two sides. It is the gap between them.

The hook is in the fourth-color theory again. There, electric charge contains B minus L, and the neutrino's Majorana mass breaks B minus L by two units. So the thing that keeps an electron apart from its antiparticle, and the thing whose breaking lets the neutrino be its own mirror, share one ingredient. That link is in the model's mathematics. Reading it as one seam, closed in one case and held open in the other, is the conjecture. It is aligned with the structure of an unconfirmed theory, and it is not derived. As far as this document knows, nothing published goes this far.

**Charge as a signed label.** Charge is read here as a signed label before it is read as a distance. The neutrino shows why. Its zero is not an empty crack. In the fourth-color charge rule it comes from two nonzero parts that cancel: plus one half from weak isospin and minus one half from half of B minus L. A neutral pattern can be two nonzero contributions coming back together. That is a richer possibility than a crack of zero width, and it is the same kind of cancellation the breaking background shows in the paragraphs above.

The label reading also guards against an overreach. Neutral does not mean self-mirrored. A neutral particle can still have a distinct antiparticle, as the closure and persistence section sets out below. So zero charge permits the closed seam without guaranteeing it. Three questions stay separate here: whether the charge is zero, whether the particle is the same as its mirror, and whether a Majorana mass is allowed.

**How the seam is met.** Two waves can return around the same shape and still meet the seam in ways that make their contributions to double-beta decay reinforce or oppose each other; the closure and persistence section below works the example, and Appendix I gives its experimental targets.

:::: {.section .draft-insert aria-labelledby="seam-double-beta-insert"}
::: draft-indicator
:::

#### What would make the seam testable? {#seam-double-beta-insert toc-label="Double-beta decay · draft"}

Electric neutrality leaves room for a Majorana mass. Whether that mass occurs depends on what breaks lepton number. Even with three light Majorana neutrinos, their contributions to neutrinoless double-beta decay can cancel. The seam by itself leaves that possibility open. In one normal-ordering example, tilting an extra mass term makes room for exact cancellation within the individual oscillation angle bounds. Its phase and strength were chosen to cancel, and the two measured mass splittings were fitted.

To give a null search a target, the seam would need a physical rule that keeps the contributions far enough from cancellation throughout the allowed range. A symmetry might forbid the extra term or fix how it couples to the electron flavor and how its phase is set. The decay mechanism and the nucleus then determine how a minimum effective mass translates into a minimum rate.

[Appendix I.1 · Assumptions and numerical comparison](#seam-double-beta-evidence) · [C.16 · Failure condition](#appendix-c-16)
::::

To earn its keep it has to say three things. Why charge comes in exactly thirds and whole numbers as signed labels. Why the closed seam is the neutrino and not some other neutral particle. And what happens to color charge, which also branches. Appendix D, task 43, records the work.

**The leak and the jagged edge.** The imbalance between matter and antimatter in particle decays leaks through the mixing of particles, as the mixing section sets out. With no mixing angle there is no leak. That much is established. The author reads mixing, in quarks and in neutrinos alike, as the seam's jagged edge, where the two halves fit together imperfectly. The leak is tiny because the transition has to be fluid. So the crack runs deep, is very fine, and is effectively permanent.

Leptogenesis supplies a second hook, a proposed one. If heavy self-mirrored neutrinos decayed unevenly in the first instants, the matter surplus of the quark world was inherited from the neutrino seam. What the reading does not yet do is fix the size of the leak, or say why the quark leak is so much smaller than the lepton leak may turn out to be.

**The magnet image.** I picture the seam as opposite poles pulled together. The pull may be three-way, the way red, green and blue cancel to neutral as north and south cancel two ways. Or it may be two magnets at a higher order. A magnet gives me a picture of what it means to choose a direction. Cool a ferromagnet through its transition and the spins can line up locally. The laws can leave several directions open even when one particular region has settled on one. I used to say that once the binding split it acted as a push. I withdrew that. What the binding becomes is the charge reading above.

**The honest boundary.** Established: anomaly cancellation ties the three colors to the charge thirds, and the matter and antimatter imbalance in decays lives in the phases of the mixing matrices. Proposed theory: the fourth color, B minus L inside electric charge, the required right-chiral neutrino, one field doing several jobs while leaving hypercharge intact, the seesaw scale near unification, and leptogenesis. Within that theory the heavy neutrino's coupling and the broken forces' couplings remain independent. Conjecture: the seam, no before and after, the leak as a jagged edge, charge as the seam held open, and the seam met in more than one way. The seam conjecture proposes that a physical rule selects a Majorana neutrino. The rule remains to be derived. A double-beta search probes the realization through its predicted amplitude and the nucleus used in the search. [Condition 16](#appendix-c-16) gives the rate test, and [Appendix I.1](#seam-double-beta-evidence) shows where phases can cancel.

## Knots, and the channels between them

A particle with mass is not an object placed into space. In this picture it is a knot in the shape itself, a pattern that holds its identity and is kept at a finite size by a balance the geometry provides. The next section says exactly what holding an identity and keeping a size mean, because they turn out to be two different things.

<figure id="fig-009" class="fractus-figure" aria-labelledby="fig-009-label">
<img src="assets/figures/v7/fig-009.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Knot &amp; Weave" />
<figcaption><span id="fig-009-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 009</span>Knot &amp; Weave</span> A speculative view of two persistent knots and the continuous geometry between them. The weave here illustrates ordinary connections in the proposal.</figcaption>
</figure>

That reading explains something otherwise strange about the particle catalog: its rigidity. You cannot have a particle of any mass you like. Only certain ones exist, always with exactly the same properties. If particles are knots, then only certain knots can be tied, each stable form is a species, and the energy it takes to hold each shape sets its mass. Mass is not a substance added to a particle. It is how the pattern is anchored into the shape. What that anchoring actually is, in this framework, is the subject of the overturn section.

Virtual particles gave me trouble here. When two electrons push apart I want to know what happens between them. In a calculation a virtual photon is an internal connection between currents. We don’t catch one in flight or lend it energy that it has to hurry up and give back. Energy is conserved. In Fractus I picture the connection as a disturbance of the weave.

One line has to be drawn here, firmly. The weave is proposed to carry influence, and influence takes time. It respects the speed of light. Entanglement is a different question: correlated outcomes do not give either observer a way to send a message to the other. Ordinary interactions can create correlations, but a transmitted disturbance through the weave cannot serve as a hidden message explaining Bell correlations. The crease is never a wire for signaling through entanglement.

A continuous shape still owes a rule for the paired outcomes. The rule has to give the observed strength of the pairing and leave each observer's own odds independent of the distant setting. Appendix I gives numbers for both requirements.

**Where the comparison stops.** Two beams of light pass through one another in vacuum in classical Maxwell theory. In quantum electrodynamics charged fields let light scatter off light. [ATLAS observed this in lead-ion collisions](https://arxiv.org/abs/1904.03536). Gluons, by contrast, carry color themselves and interact directly with one another. That changes the problem enormously. Deriving confinement takes more than pointing out this difference. Even the familiar narrow tube of color flux has a limit. With light quarks available, pulling two heavy sources far enough apart can leave two mesons. [Bali and colleagues followed that change on the lattice](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.71.114513).

### The geometry between the knots {#hidden-flux}

**Experiment.** The most telling picture I found of what happens between two places is one in which the electron misses the magnet.

Send part of an electron wave through the hole in a ring and the other part around the outside. Shield the magnetic field from both paths. Bring the waves back together. The crests are out of step. [Tonomura and colleagues measured that phase shift in 1986](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.56.792). It’s the Aharonov–Bohm effect.

[Try doubling the tube radius and then reversing the flux](assets/v9/matter/between-knots/index.html)

We’ve replaced the ring with an ideal long tube. Keep the opening setting of a quarter flux period. Compare two tubes carrying the same flux, one twice as wide as the other. The wider one stores a quarter as much magnetic energy per metre. The bands stay put. Reverse the field instead and the shift reverses while the energy stays put.

**Thought experiment.** Now send a muon around, then a tau, giving each its own comparison at zero flux. Good luck bringing the tau back in time. If we could, all three should shift by the same fraction of a fringe. Their masses are very different. They carry the same charge.

**Checked in a model.** At the bottom of the picture the three are spread differently across a wall. The photon mode reaches them equally at every depth. Let the current vary across that depth and three responses separate, but some field now reaches the paths. Move the paths out and the difference dwindles.

I wanted to know where the common charge came from. We’d given them that charge to begin with. We’d learned a way for them to [keep it](#one-charge-three-depths).

## Closure, persistence, and the words that keep them apart

A few of this document's words could easily carry several jobs at once. This section separates them, because established physics separates them too, and running them together hides the questions that matter. It is a set of definitions with their status marked. It claims nothing new about the world.

Start with a door. Picture a knot tied in a rope. Two different questions can be asked of it. Can it be untied without cutting the rope? And will it stay the size it is, or slide tighter or looser until it is gone? The first question is about identity. The second is about persistence. A knot can pass the first test and fail the second. Like every door in this document it is too simple, because the substrate is not a rope, but the two questions survive the trip.

**The tide.** The substrate's native restlessness. It is never static, always winding in or winding out, collapsing or expanding. Nothing drives it. Everything else in this document is the tide under different conditions. Where nothing traps it, its windings spread out and never pile up. Where something does, they build on one another. The fold section pictures the tide as an iteration, a move applied over and over. That iteration is a way of picturing the tide, not its mechanism. Confinement supplies nothing. It only keeps the tide from escaping.

**Closure.** A pattern is closed when its identity cannot be smoothly undone. You can stretch it, squeeze it, and slosh it around, but you cannot remove what makes it that pattern without tearing the substrate somewhere. Mathematicians call this kind of protection topological, and what it protects is a whole-number count: how many times something winds around, or how two loops link through each other. Established physics has many working examples of protected counts in fields and fluids. None is yet known to describe a real elementary particle.

Returning on itself is not enough to count as closure, and the reason is established. In quantum physics, almost anything trapped and lasting settles into states that repeat identically, turning only in phase. If closure meant only returning, every trapped thing would qualify, and the word would add nothing to confinement. So closure is reserved for protection. The requirement that a pattern come back on itself is given its own name, the **return condition**, and it is a candidate for what makes depths discrete.

**More than one way to return.** This is the idea the rest of the document now leans on hardest. A continuous shape can meet the return condition in several distinct ways. Two patterns can both come back on themselves and still differ in how they do it. The proposal is that those differences show up as particle properties. Charge, the difference between a particle and its mirror, and the kind of mass a particle can carry would each be a record of how a pattern returns.

The sharpest form of the question is this. Can one geometric rule make a charged pattern and its mirror distinct, while letting a neutral matter pattern coincide with its own mirror? If one rule does both, the electron and the neutrino are not two kinds of thing. They are one shape returning in two ways.

Three questions have to be kept apart to make that testable, because established physics keeps them apart. The first is whether a pattern carries zero electric charge. The second is whether its mirror is the same physical configuration as itself. The third is whether its dynamics allow the kind of mass that makes a particle its own antiparticle, the Majorana mass of the first lean section. A yes to the first does not force a yes to the second or the third.

A neutral particle with a distinct antiparticle is the clean counterexample any such rule has to explain. The neutron is a familiar composite case. It has no charge, yet the antineutron is a different particle. A neutrino whose mass pairs it with a separate sterile partner would be an elementary case. So the rule cannot simply say that neutral patterns return onto themselves. It has to say which ones do, and why.

A worked example shows where the choice enters. Take two waves that each wrap once around a circle, and let the circle carry a property that varies around its length. Both waves meet the return condition. Yet one spends more of its turn where the property is larger, and the other where it is smaller. When the property keeps one sign everywhere, the two contributions share a sign. When it changes sign strongly enough, they can take opposite signs. Both outcomes return cleanly. Returning alone does not decide between them.

That puts the deciding question in the right place. If something selects one outcome, it is not the return condition. It is persistence, defined below: which of the allowed patterns a lasting configuration actually holds. The open question for this framework is whether a stable seam forces a definite sign. Appendix I works the example and the experimental targets it leads to.

The word closure keeps its narrower meaning. The new idea lives under the return condition, because the example shows that returning admits more than one answer, while protection is a different question.

**What carries the count.** This document proposes that the substrate carries an orientation at every point, a direction that says which way the tide is winding there. A protected count would live in that orientation, and it could not change without the field tearing somewhere, which costs energy. The crease, described later as the path a windfold traces and the record it leaves in the lower order, would also be where the count shows up as a visible line, the core of the field. How those two descriptions of the crease fit together is open, and both are kept.

<figure id="fig-010" class="fractus-figure" aria-labelledby="fig-010-label">
<img src="assets/figures/v7/fig-010.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Protected Count" />
<figcaption><span id="fig-010-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 010</span>Protected Count</span> A mathematical example of winding number +1. The orientation rotates once as the loop is traversed, even after the loop is deformed.</figcaption>
</figure>

One thing can be said about the orientation now. Signed charge, an electron and a positron as opposite closures, needs the field to remember direction somewhere. So the orientation is arrow-like at least where charge lives, rather than a plain axis with no head and no tail. What the crease keeps of that direction is not decided, and this document declines to decide it until something forces the choice.

The idea has an old ancestor. In 1867 Kelvin proposed that atoms were knotted vortex rings in a fluid ether, with each kind of atom a different knot. The proposal was abandoned when the ether was. This document inherits its shape knowingly, and it records a modern relative too: in an ideal fluid, how tangled the swirling lines are is conserved, and the count leaks only when lines cut and reconnect. That is a working example of protection that holds well and fails by degree.

**Persistence.** A protected count does not fix a size. A known result in field theory, called Derrick's theorem, shows that in many simple models a configuration with a protected count can still shrink to a point or spread out forever, keeping its count either way. Something else has to hold the size. Model builders who wanted their knots to stay a finite size had to add a second ingredient that resists shrinking, so that two pressures balance.

Physics has a name for a balance that holds against small disturbances but can eventually be escaped. It is a **metastable equilibrium**: balanced for now, able to hold against small nudges, but not forever. This document uses that term for persistence, because nothing in it is meant to last forever. Whether every configuration is metastable, or only the ones considered here, is left open. Some model solutions are stable outright, and the electron has never been seen to decay.

Stability itself comes in two kinds that are easy to confuse. Something can be stable because nothing lies below it to fall into, or stable because its identity is protected. The electron happens to be both. It is the lightest particle with its charge, and charge is conserved exactly.

**What may supply the balance.** The roles can be named while the law is left open. Each is paired with the established mechanism it echoes, and none of the pairings is shown to be an identity.

Two roles may pull inward. The first is confinement holding the tide in, so that it winds inward and builds crease. Its established echo is the strong force's flux tube, whose energy grows as the tube lengthens in the linear-potential regime. The second is the substrate's pull toward its resting shape. If a wound crease costs shape, the substrate would pull it shorter and tighter. Its echoes are string tension and surface tension, both of which shrink things.

Two roles may push outward. The first is restlessness under squeeze. If the tide cannot be still, squeezing it into a smaller region may force it to turn faster, and if a faster turn means more energy, collapse would eventually cost more than it saves. Its established echo is the uncertainty principle, which keeps atoms from collapsing and holds up white dwarf stars. The second is crowding of the count. If a protected count needs room, packing it smaller would make its twists steeper, and steeper twists may cost energy. Its echo is the extra term model builders added to stop their knots from shrinking.

If these roles hold, size would settle where squeezing further costs more than tightening saves. That point would be the metastable equilibrium. One consequence is worth keeping as a possibility. If tighter really means faster, then size, energy, and mass are linked through the turning rate, and very different particles might be different balance points of the same tradeoff. That depends on the first outward role holding, and it is untested.

**Four combinations.** Kept apart, the two properties give four cases. A closed, finite-size configuration could model a particle. The electron illustrates the protection question through charge conservation and its position as the lightest charged particle. Whether it has a finite-size configuration or a decay route is a separate model assumption. Closed but not in equilibrium is a protected pattern that shrinks or spreads while keeping its count. In equilibrium but not closed is something that persists only because nothing lies below it, and the pure-glue glueball of the quark ladder section is the candidate. Neither closed nor in equilibrium is an ordinary passing disturbance.

<figure id="fig-011" class="fractus-figure" aria-labelledby="fig-011-label">
<img src="assets/figures/v7/fig-011.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Closure &amp; Size" />
<figcaption><span id="fig-011-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 011</span>Closure &amp; Size</span> Closure protects an identity under allowed changes. Finite-size persistence asks a separate question about dynamical balance.</figcaption>
</figure>

**Cinch.** The energy held in a wound crease. Most of a hadron's mass is energy held in its wound crease. This document calls that held energy the cinch, and keeps the word tension for its established meaning. Cinch is defined by what it does, holding energy by winding, and not by what kind of thing it is.

**Knot, defined by role.** A knot is whatever reaches closure and holds its identity there. It is not a kind of material. So nothing stops one configuration from being both cinch and knot. Cinch that has closed on itself may be a knot. Whether knot and cinch are two things or one thing at different tightness is open, and the glueball, discussed in the quark ladder section, is the case where they either come apart or turn out to be the same.

**Harness.** A loosely bound system, such as an electron and its nucleus. The atom's binding is not called a crease, because light's channel is barely folded. The harness is what the electron is strapped into. Absorption and emission of light belong to the harness, not to the rider.

**Depth and size.** Depth and size can change independently, and established physics shows both patterns. In atoms, the most tightly bound state is also the smallest. But adding energy to a hadron along its family line makes it heavier and larger, not smaller. And the muon and tau, read here as occupying deeper levels than the electron, look just as point-like as the electron does. So this document proposes that depth is discrete and size is continuous. A balance fixes size within a depth. Something else fixes which depths exist.

**One count, several depths.** The three charged leptons carry the same electric charge and the same total lepton number. A muon falls to an electron and the charge comes through untouched. So if charge is a protected count, one count closes at three depths. Topology protects identity, but it does not choose depth. That has to be a separate rule.

The working hypothesis has two stages. A return condition would select the allowed patterns. The dynamics would then determine which of those patterns persist, their masses, and how strongly the weak current couples to them. Appendix D also asks what sets the proportions of successive patterns. The rule must recover the three observed light families and account for the masses and couplings of any extra states. The Z's invisible width is consistent with three light neutrinos with ordinary weak couplings. An extra mode with a smaller coupling needs its own production and detection calculation.

**The honest boundary.** Established: that topological counts protect configurations in many field theories, that a protected count alone does not fix size, that metastable equilibrium is a standard physical condition, that every rest mass corresponds to a frequency, that the three charged leptons share their conserved charges, and that the Z invisible width is consistent with three ordinarily coupled light neutrinos. Proposed, belonging to this framework: the tide, the orientation field as the carrier of protected counts, its arrow-like character where charge lives, the four balance roles, the crease as the field's core, discrete depth selected by a rule separate from protection, and a return condition that can be met in more than one way, with the different ways read as particle properties. Open: the field space, which invariant it carries, the law that sets the balance, the depth rule, and whether a persistent seam selects one way of returning over another.

## Overturn, and the mass of matter knots

This section changes how the rest of the document reads the word mass for matter particles. It needs a door first.

Picture a pattern that keeps turning beneath what we can see, the way a held note keeps vibrating while it sounds steady. That turning is not the object moving. How fast a particle travels is a separate question from how fast it turns.

**The established fact.** A mass term couples a fermion's two chiral faces, its left-chiral and right-chiral components. In a steady state both faces are present together in a fixed balance: a held chord rather than a trill, with neither face alternating with the other. That is a clue for the hidden-turning picture, not a proof of it. Appendix A, 'The held chord: weights, amplitudes and clocks,' gives the conditions.

**A rate every mass already has.** Quantum mechanics already gives every definite mass a rhythm. Its phase advances at a fixed rate, the Compton frequency, set by the mass alone. An electron has it, and so do a proton, a massive particle with no spin, and an atom taken as a whole. The rhythm hints at a physical turning but does not prove one. The task is to say what turns, and why at that rate.

**The framework's reading.** The author proposes that this rhythm reflects a physical turning: a steady, hidden turning within one depth of the geometry, called the **overturn**. A force that grips only one chiral face might be what reveals it. This is an interpretation, not a demonstrated motion. Appendix A sets out the chiral and clock conditions it must meet.

<figure id="fig-012" class="fractus-figure" aria-labelledby="fig-012-label">
<img src="assets/figures/v7/fig-012.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Overturn" />
<figcaption><span id="fig-012-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 012</span>Overturn</span> An artistic cross-section of a proposed overturn within a single depth. The amber circulation is an interpretation of the conjecture beneath the established mass-related phase.</figcaption>
</figure>

Mass sets the pace of that turning. It does not slow the object down, and a heavier knot need not move more slowly. The framework reads the Higgs coupling as a kind of grip, but it must recover the established Higgs field and its couplings before it can claim to explain them. Standard physics takes the fermion masses from measurement, and this framework has not derived them either. Producing even one independently remains the target.

**Mass is a comparison.** Over the same proper time, a muon's phase advances about 207 cycles for each cycle of an electron's, and that ratio is the muon's mass in electron units. The section on time takes this up.

**The Higgs particle as a splash.** The Higgs boson is real. It was discovered in 2012, it has no spin, and it decays in about ten to the minus twenty-second of a second into pairs of W bosons, Z bosons, bottom quarks, tau leptons, and photons, in proportions that match a coupling that scales with mass. Nobody has watched a Higgs. It has been reconstructed from a bump at a particular energy across millions of collisions. Calling it a particle is fair, but it is more like a splash.

In this framework the splash is the substrate's resting state ringing. The resting state is the unfolded seam, the one configuration that looks the same from every direction, which is exactly what spin zero means. Hit it hard enough and it rings at its own natural frequency before it settles back down. The ringing falls into the nearest available configurations, heaviest first. That is the Higgs, read as a resonance of the ground state rather than as a field that gives things mass. The reading inherits one debt untouched. The energy at which the resting state rings is no more explained here than the Higgs mass is in standard physics.

**Two sources of mass, and whether they are one.** Most of the mass of ordinary matter comes from the strong-force dynamics inside its protons and neutrons, with a smaller contribution from the quarks' own masses. The Higgs mechanism supplies elementary fermion mass terms; confinement and relativistic quark and gluon dynamics supply most nucleon mass. These contributions cannot be summarized by one universal Higgs percentage. Binding nucleons into a nucleus changes their combined mass by a much smaller amount. Appendix A keeps these comparisons apart.

So established physics has two mechanisms, and this document keeps a word for each. A lone knot's mass is proposed to be its overturn. A hadron's mass is mostly its cinch, the energy held in its wound crease. The first possibility considered here is that these are one grip at two depths. The second keeps the mechanisms distinct and asks whether depth changes the kind of response at fixed physical scales. The [dressing comparison](#strong-grip-insert) below explains what prompted that question. [Condition 14](#appendix-c-14) tests the proposed composite-Higgs branch. [Condition 15](#appendix-c-15) takes up the strong-grip mechanism and the separate depth comparison. The lone knot grips the substrate directly. The hadron grips itself through its own crease, and the self-coupling of the gluons is what makes that inner grip possible. Whether that unification holds, or whether the two mechanisms must be kept apart, is the sharpest internal question the catalog raises. The glueball, a configuration that would be all cinch and no quark, is now the cleanest test case, and it is taken up in the quark ladder section.

**What turns in a cinch.** Every definite-mass state already has the ordinary mass-related phase, including a scalar glueball. It does not need chiral exchange to have that phase. If cinch and overturn are one grip, the framework must still say what physical motion underlies it. Circulation around a closed crease, breathing as the cinch tightens and loosens, and reorientation remain candidates. No one of them has been identified with the Compton phase.

Circulation and breathing both have worked precedents in field theory. Models of closed loops held open against their own tension by a circulating current, called vortons, have been built, and some have shown numerical stability in selected conditions. Localized configurations that breathe for a long time without an exactly conserved charge, called oscillons, are well studied. And recent work found that, in a simplified one-dimensional setting and to leading approximation, a breathing configuration can be described as a rotating one. That leaves room for one tide dynamics showing different faces in different regimes. It does not establish it, and it does not connect either motion to chiral exchange. The candidates are compared in Appendix E.

**Two grips, as established physics already sees them.** The leaning has more support than the paragraph above lets on, because established physics already has two grips and describes them in the same terms. Each is a vacuum that holds a resting value and couples a particle's two chiral faces. The first is the Higgs vacuum, an outside medium. Its resting value carries weak isospin, the charge only the left face carries. This lets it couple the electron's two chiral faces. The electron gets its mass while the charged weak force still selects one face. The second is a medium the strong force builds out of quarks themselves, a pairing of quarks with antiquarks that fills the vacuum. Physicists call it the quark condensate. A gluon traveling as an ordinary ripple never changes a quark's chiral face. The condensate does. What builds the condensate is taken up below.

The two grips differ in depth and in reach. The Higgs gives each particle its own grip strength, with a steep hierarchy among them. The condensate grips every light quark alike. In models of hadrons, a light quark behaves as if it carried roughly three hundred million electron-volts, against a Higgs-given mass of only a few million. The model number is not the quark's own mass, but the gap shows how much the strong grip changes the way a light quark moves. The condensate melts at a temperature about a thousand times lower than the one that dissolves the Higgs vacuum. In plain terms, the electron is gripped by an outside medium, and the quark is gripped by a medium of its own kind.

If the two are one grip at two depths, the Higgs is a deeper copy of the condensate, not a smaller one. Physics has a precedent for exactly that move. Superconductivity was first described with a field written down by hand, and was later shown to be a condensate of paired electrons. The mainstream programs that read the Higgs the same way are called composite Higgs models. So far the measured Higgs behaves like an elementary particle to within five to ten percent, and no new particles have appeared to suggest it is built of anything. Precision measurements expected around 2030 will tighten that. On this reading, a deviation would be the framework's best evidence, and continued elementary behavior at higher precision would weaken the unification.

**What builds the strong grip.** The Higgs vacuum is written into physics by hand. The quark condensate is not. The strong force makes it, and the paragraphs above did not say how. Established physics has a leading candidate, and it is a winding.

The gluon field can twist. Picture the four-dimensional setting in which time is treated as one more direction of space. There the gluon field can wrap around on itself a whole number of times, and that number cannot be changed smoothly. Physicists call one such wrap an instanton. This document calls it a **twist**. A twist is not an object that sits somewhere and lasts. It is a brief, localized passage of the field from one wound state of the vacuum to the next, and the strong vacuum is thought to be crowded with them.

A theorem ties winding to chirality. A single twist makes possible a collective change of chiral face, one for each light kind of quark. Reverse the twist, and the change goes the other way. The exact counting rule applies when the quark masses are set to zero. This part is exact mathematics, not a model. It also sharpens the sentence above. A gluon traveling as a ripple never changes a quark's chiral face. The winding of the gluon field is what makes that change possible.

The theorem is a counting rule, not a picture of a quark passing through something. It gives Fractus a real foothold: winding can change chirality. A quark that physically turns, with a path and a rhythm, is the further step the framework would still have to supply.

One twist does not make a condensate. Many do. Each twist gives the quark field a special state of almost no energy. Where twists and their opposites crowd together, those states overlap and spread into a band near zero. A second established result says the condensate is set by how densely those near-zero states are packed. On this account the chain runs from winding, to near-zero states, to a vacuum dense with them, to grip, to mass.

For a framework whose central verb is the fold, that chain is hard to ignore. A whole-number winding that cannot be smoothly undone is close kin to what this document calls closure. The kinship has a limit. A twist counts an event in the four-dimensional setting. It is not a lasting pattern in space. The fit is a fit, not a derivation.

**The same twist, one sector over.** The weak force's field can wind in the same way. At ordinary energies a weak twist essentially never happens. Its odds carry more than a hundred and fifty zeros after the decimal point. In the heat of the early universe the field could go over the barrier instead of tunneling through it. That crossing is the sphaleron of the first lean section.

The two twists do different jobs, and the reason is the lean. The strong force couples to both chiral faces alike, so its twist can change one face into the other. The weak force couples to one face only, so its twist cannot. It changes the count of matter particles instead, three baryons and three leptons at a stroke, leaving the difference between the two counts fixed. One winding builds a grip. The other may have helped pay the lean's debt. That is recorded as a rhyme across two sectors, and nothing more is claimed for it.

**Where the twist picture strains.** Four cautions belong beside it.

The first is about time. Twists exist only in the four-dimensional description where time has been turned into a direction of space. They describe tunneling, not motion. A twist therefore cannot be the overturn itself. At most it builds the medium the overturn turns against.

The second is about credit. The condensate is not in doubt. Lattice calculations compute it directly, with no twists assumed. What is debated is whether twists are its main builder. The rivals are sheets, strings and fractional lumps of the same gluon field, and they aim to explain confinement as well. No twist has been seen directly in an experiment, and dedicated collider searches have found none so far.

The third is about size. On paper a twist can be any size at all, and it costs the same at every size. Quantum effects break that freedom. Instanton-liquid models, and some lattice analyses, work with a characteristic size parameter of about a third of a femtometer. The models take that value from the data. They do not derive it. A shape that is free at every scale until something selects one rhymes with this document's opening. It is recorded as a rhyme.

The fourth is the one that matters most here, and it gets its own heading.

**Grip without cinch, cinch without grip.** Models built from twists alone reproduce the strong grip at about the right strength. They do not confine. A quark in such a model is heavy and free. Lattice researchers tried pulling from the other side. They filtered out the near-zero quark states when calculating the hadron signals, while leaving the gluon background in place. The pion signal was lost, but most of the particles they studied still showed up as heavy states. That is evidence that the cinch can survive when the grip is weakened in this calculation. The surviving spectrum is what they measured. Confinement is their reading of it.

<figure id="fig-013" class="fractus-figure" aria-labelledby="fig-013-label">
<img src="assets/figures/v7/fig-013.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Grip &amp; Cinch" />
<figcaption><span id="fig-013-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 013</span>Grip &amp; Cinch</span> Chiral dressing and confinement enter separately. The twist-only model and the gluonic comparison isolate different pieces of the argument.</figcaption>
</figure>

So the strong side holds two things, and a calculation can suppress one while signatures of the other survive. One is the grip, the condensate that couples a quark's two chiral faces. The other is the cinch, the energy held in the wound crease. Some lattice observables put these changes near the same temperature. [Thermal comparison](#thermal-comparison-insert){.draft-crossref}

Separable does not mean unrelated. Suppressing one in a model or a lattice calculation while signatures of the other survive shows they are not one and the same thing. It leaves open how closely they track each other in QCD. Three readings stay open. One causes the other. Both come from something deeper that they share. Or they are neighbors that happen to dissolve at the same temperature. This bears directly on the leaning recorded above. A grip that can exist without a cinch is not the cinch under another name, but it may still be its partner.

**What the twist says about the two grips.** The two grips differ in one more way, and it may be the telling one. The Higgs grip looks the same at every resolution. However finely an electron is probed, its mass barely moves. The strong grip does not behave that way. At low momentum it changes how a light quark moves a great deal. At high momentum the change fades, and the small Higgs share is what remains. The strong grip fades over a characteristic range of momentum. The Higgs grip, as far as anyone has measured, shows no such range.

That range is a concrete scale for Fractus to explain. Calling it the size of the grip would require saying what spatial feature it measures. Calling it depth would require an observable that separates depth from the ordinary way QCD changes with scale.

::: {.section .draft-insert aria-labelledby="strong-grip-insert"}
#### What shape does the strong grip leave? {#strong-grip-insert toc-label="The strong grip · draft"}

In QCD the strong interaction dresses a quark, changing the mass function that describes how it propagates. The change depends on the quark mass and on the momentum at which it is probed. To see what a simple rescaling can explain, we can give each calculated dressing curve the same starting height and measure momentum in units of the point where the curve falls to half that height. If the curves differ only in height and width, they should now fall together.

The calculated curves for up and down nearly follow the one for a massless quark. Charm and bottom keep a visibly different shape. Ordinary mass dependence can already produce a difference like this. To test the depth idea, a model would have to specify what changes when the nesting of the grips changes, then predict a difference in a gauge-invariant measurement at matched renormalized quark mass and momentum. If the predicted difference disappears within the agreed precision, or ordinary QCD accounts for it, that version of the depth claim fails its test.

[Explore the aligned dressing curves](qcd/review.html#quark-dressing){target="_blank" rel="noopener"} · [Read the depth test in Appendix C.15](#appendix-c-15)

How the curves were matched and what depth could mean

Across the usable Landau-gauge model settings, the peak deviation from the massless curve over 0.3 to 3 half-height momenta is 0.18--0.30 percentage points for up/down, 2.32--3.94 for strange, 8.57--10.73 for charm and 9.70--9.81 for bottom. One reference subtraction leaves bottom without a usable alignment. The link to a physical correlator remains open. [Scaling calculation](evidence/scaling-and-channels-report.html#quark-dressing){target="_blank" rel="noopener"}

Energy scale is the baseline. Generation is a position on the family ladder, so comparing these flavors changes both the family and the mass. An extra coordinate would require field profiles. A recursion level would require a repeated rule and a predicted spacing pattern. Nesting of the Higgs and strong grips is the sense at issue here. Alignment controls a simple momentum and amplitude rescaling. A test of nesting needs a control at fixed physical scales. [Five meanings of depth](evidence/depth-table.html){target="_blank" rel="noopener"}
:::

The author's instinct is that this is a difference of nature and not only of strength, and that depth is what makes it so. It may be depth as a dimension in its own right, and not a change of scale alone. Depth and scale are hard to hold apart, and this document does not claim to have done it. The instinct is recorded as a second leaning beside the first, not as a replacement for it.

The twist evidence pulls both ways. Both sectors carry the same winding, which favors one mechanism at two depths. The windings do different jobs, and one grip fades over a range of momentum where the other does not, which favors two mechanisms. A specified composite-Higgs model could predict a departure from the elementary-Higgs response over a given range. That prediction would give condition 14 a quantitative target. If the ladder between the two grips were obvious, it would already be known.

Both leanings are kept on purpose. The aim is not to defend either one but to find what lies underneath them, and to let the evidence choose. It remains possible that both are wrong, and that something more fundamental sits below the two grips and below this whole picture.

::: {.section .draft-insert aria-labelledby="thermal-comparison-insert"}
#### What changes when the strong grip melts? {#thermal-comparison-insert toc-label="Confinement and the Higgs · draft"}

The Higgs and the strong condensate couple a quark's two chiral faces in different ways. In low-temperature QCD the quark mass inherited from the Higgs explicitly breaks chiral symmetry. The strong interaction can form a condensate that breaks it spontaneously even when the light quark masses are set to zero. Heating weakens that condensate. Confinement concerns how the color field behaves, and different ways of tracking it can give different crossover temperatures.

In one lattice comparison, the static-quark entropy peak and the renormalized Polyakov-loop inflection both fall near the chiral-condensate inflection. On the lighter Gen2L ensemble family, a fit to projected vortex geometry puts a change associated with the loss of percolation near twice the FASTSUM chiral crossover from the renormalized condensate. The earlier picture of the grip and cinch melting together fits some observables. The projected vortex result raises a separate question about how long the network stays connected.

**How much of the box does a loop occupy?** I was using “all the way across” and “all the way round” as if they meant the same thing. Join the left edge of the picture to its right edge. Let a loop get very wide and come back the way it went. Now try a path that returns to its starting place by going right round the box.

[Try following each loop to the end](assets/v9/matter/winding/index.html)

Both examples reach the largest possible horizontal separation on this periodic grid. Only one winds. This is a drawing to distinguish two questions. In the [Gen2L study by Mickley and colleagues](https://arxiv.org/abs/2411.19446) the cluster extent on a slice and the joint fit to several observables are different measurements. Our finite-box winding checks used different fields. Before I put two melting points into the story I'd like to measure both kinds of connectivity on the very same configurations and change the size of the box.

The Columbia plot gives that question a way forward. Change the light and strange sea-quark masses and compare the chiral and confinement-sensitive observables on the same ensembles, with each definition and temperature calibration held consistent. The published vortex comparison has an upper benchmark at one pion mass, leaving its mass dependence open. A shared Fractus mechanism would need to predict how the responses move as the masses change.

[View the Columbia plot and thermal comparisons](qcd-boundry/review.html#columbia){target="_blank" rel="noopener"} · [Post-V7 research map](availability.html#research-archive){target="_blank" rel="noopener"}

[I.6 · Compare cluster extent, winding and the finite-volume spectra](#qcd-vortex-evidence)

Which observables set the temperatures?

- At pion masses of 236 and 384 MeV, the static-quark entropy peak divided by the renormalized chiral-condensate inflection gives 0.878(50) and 0.928(29), respectively. The Scheme A Polyakov-loop inflection gives about 1.116 and 1.011 against the same denominator. The loop inflection depends on the renormalization scheme. [Aarts et al., Table 4](https://arxiv.org/html/2007.04188#S7){target="_blank" rel="noopener"}
- On the updated Gen2L scale at a pion mass of about 239 MeV, the upper fit across six projected-vortex observables is 321.1 ± 1.0 (stat.) ± 5.6 (syst.) MeV. Dividing by FASTSUM's 167 ± 3 MeV renormalized-condensate benchmark gives about 1.92. Dividing by the 164.2 MeV lower vortex inflection gives about 1.96 for the same upper fit. [Mickley et al., equations 28--29](https://arxiv.org/html/2411.19446v2){target="_blank" rel="noopener"}
- The Higgs-condensate susceptibility peaks at 159.5 ± 1.5 GeV in the electroweak lattice calculation. The physical-mass QCD chiral estimate at zero chemical potentials is 156.5 ± 1.5 MeV from chiral observables. That is a ratio of about 1,020 between two thermal benchmarks. A common mechanism would need evidence beyond this ratio. [Electroweak crossover](https://arxiv.org/abs/1508.07161){target="_blank" rel="noopener"} · [QCD chiral crossover](https://arxiv.org/abs/1812.08235){target="_blank" rel="noopener"}

[Full thermal comparison and scope](evidence/thermal-comparison.html){target="_blank" rel="noopener"}
:::

**The honest boundary.** Established: the mass term couples chiral components; a definite rest mass corresponds to a phase frequency; the Higgs boson exists; most nucleon mass arises from confined QCD dynamics; the gluon field carries whole-number twists; a unit of winding gives each massless quark flavor one net zero mode of definite chirality, which makes a collective change of chiral face possible; and the condensate is set by the density of near-zero quark states. A universal alternating chiral clock does not follow. Debated: whether twists are the main source of those states, and how the grip and the cinch are related. Conjecture: the phase is a physical hidden overturn, Higgs coupling is grip in the substrate, the twist is kin to closure, the two grips differ by depth, and overturn and cinch have a common mechanism. Neither the physical turning nor its rate has been derived, and no twist has been observed directly. The evidence for confinement is strong. The combined Yang–Mills existence and mass-gap problem remains open.

**What happens as we pull farther apart?** At short distances the interaction between quarks weakens. Separate a very heavy quark and antiquark and, over a range of distances, the energy in the field between them grows roughly in proportion to their separation. With light quarks available, the string can break and leave two color-neutral systems. What builds that narrow concentration of energy in the first place? That’s the part I still want to understand. [The junction question](#open-junction) gives us one way to investigate its shape.

One more debt belongs here and should not be hidden. A phase rhythm is a count per unit of time. Reading mass through it therefore leans on the one thing this document has so far declined to define. That debt is taken up, and partly paid, in the section on time that follows the other turnings, where reading mass as a comparison is the first payment.

## Overturn, and the other turnings

The previous section put one property of a matter particle, its mass, on a rotation. This section asks whether the others go on rotations too. It is the next exploration this document proposes, and it is written as a set of questions with a direction, not as results.

<figure id="fig-014" class="fractus-figure" aria-labelledby="fig-014-label">
<img src="assets/figures/v7/fig-014.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Four Handles" />
<figcaption><span id="fig-014-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 014</span>Four Handles</span> The four proposed roles of mass, electric charge, color and spin. A common geometric origin remains an open question.</figcaption>
</figure>

A fundamental particle carries four kinds of handle: mass, electric charge, color charge, and spin. Established physics treats each as a quantum number, a label the particle has. This framework proposes instead that each is something the particle is experiencing. The knot is not holding these properties. It is being turned by the geometry it sits in, on more than one axis at once, and each handle is one of those turnings seen from inside. The turnings are not all of the same kind. They are different dimensional mechanics at different orders of the topology, which is why they look so unlike one another from here.

**Why I started with overturn.** Every definite rest mass gives me a phase rate. I wondered if a common turning behind that rate might also explain why different kinds of matter fall alike. Then I had to account for a proton. Much of its mass comes from the energy of the quark and gluon fields. And light contributes to gravity even though a photon has no rest mass. If I say the substrate is being loaded, I owe an account of how it responds to all energy, momentum and stress. Can overturn and cinch fit into that one response?

**The overturn as a return.** The overturn is a turning, and a turning has to come back somewhere. This document now reads each overturn as the knot meeting its return condition once. Two things then fall out together. The first is rate. Mass becomes how often a knot completes its return. The coil in the time section already draws this: one turn per fixed stretch of proper path, tighter for heavier knots. The second is target. The open question becomes what the turn returns onto. A knot whose mass pairs it with a distinct partner returns to itself with that partner standing apart. That is the ordinary case for charged matter, called Dirac. A knot that returns onto its own mirror is the self-mirrored case, called Majorana. Rate and target are two readings of one return.

Neutrinos have mass, because their flavors could not drift otherwise. On this reading a neutrino overturns too, just very slowly, and the fork between the two targets is the same fork the faint other face already names. Which target the neutrino takes is the experimental question of the first lean section.

One guard applies. The two chiral faces of a massive knot sit together in a steady balance, the held chord of the overturn section. So returning onto a mirror cannot mean flipping back and forth in time. It is a statement about how the pattern comes back on itself, not about a sequence of events. A fallback reading is kept beside this one: the overturn as its own mechanism, with the return condition only deciding which turnings may finish. How the three neutrino mass modes share their phases, and why quark mixing carries a phase too, are the next deep dive. This reading does not settle them.

**Charge as the turning that branches.** Electric charge is proposed to be a rotation on a second axis, and its job is the one the first lean section found. It locks a knot to one side of the seam. An electron is turning on two axes at once, the overturn that sets its mass and the charge rotation that fixes its side, and the two are coupled: it cannot overturn onto its mirror without reversing the charge rotation, which is forbidden. Why charge comes only in fixed units would then be a return condition, the charge rotation coming back on itself in a continuous flow. Its exact conservation would be closure in the sense of the previous section, a count that cannot be smoothly undone. The seam subsection of the first lean offers a companion reading, charge as the seam held open. The two fit together if the charge rotation is what holds the halves apart.

**Color as the turning that winds.** Color charge is proposed to be a rotation on a third axis, the one whose self-coupling winds the crease. A quark carries it and an electron does not, and that is why the quark is confined and the electron is free. The eight gluons, which carry color and pull on one another, would be the visible form of this turning's self-grip. The same self-coupling is what lets the gluon field twist, and the twists are the leading candidate for what builds the strong grip.

**Spin as the return.** Spin is already a statement about rotation, the angle through which a pattern must be turned to come back to itself. The spin section of this document records the double cover: a matter particle needs two full turns to return. This document now has two rotations in play for the same knot, the overturn and the double cover, and it is an open question whether they are one object. Chirality lives in the same mathematical structure that produces the two-turn return, which is at least a hint that the overturn and the double cover are the same turning described twice. Flagged as a question.

**The kinds of anchor.** Electric charge and color distinguish the neutrino, charged-lepton and quark families in different ways. The framework reads these properties, along with mass and spin, as handles on the shape. That catalog does not establish a ladder of mixing strengths. Mixing compares partner families, and the proposal below asks whether matching kinds of anchoring matters more than counting them.

**Where the overturn might turn.** Four-dimensional geometry offers a place to look for the hidden turning. It separates rotations into two parts related to the two chiral faces. The mass term couples those faces. The twists of the overturn section live in that same four-dimensional setting. Each sits wholly in one of the two parts, and each makes a change of chiral face possible for the quarks. These are hints, not proof of one hidden motion. Appendix A keeps their different mathematical roles apart.

**A slice through the turnings.** A flat Julia set shows what repeated squaring and adding can do to nearby starting points. The [quaternion lab](julia.html#quaternion) lifts the same rule into four coordinates, fixes one coordinate, and lets us cut through the other three. The central complex plane recovers the flat calculation point for point. This gives the framework a way to picture how much a slice can hide. A physical account still has to specify what turns, how it couples to the particle, and what measurement follows.

**What this proposes to explore.** Whether the four handles can be ordered by the dimensional order of their turning. Whether charge quantization and color's three values fall out as return conditions on continuous rotations. Whether the overturn and the double cover are one. Why the weak force sees only one face of the overturn. And whether the W acts at a boundary where a knot's turnings are reorganized when it changes species. These are listed as tasks in Appendix D. The one firm statement is the stance: these are properties the particle experiences, not properties it has.

## Time and the phase of mass

The more I look at spacetime, the stranger I find it. I can draw two clocks following different paths and watch one gain on the other. But if time is already part of the shape I’ve drawn, what did I mean by *watch*? I seem to have given myself another clock outside the whole thing.

**Which clock is meant.** Start with something we know how to calculate. A state with a definite rest mass has a phase that advances along its path. That holds for a free electron and for a freely moving atom in a definite internal state. I’ve been wondering whether there’s a physical turning behind that phase. We’ve tried circulation and breathing. Each can have a rhythm of its own. We still have to show why either would keep this particular time. Appendix A gives the calibration under *Compton phase and proper time*.

**Three things kept apart.** Depth is the level at which a pattern closes. It is a fixed label and does not grow as time passes. Phase is what advances along a path. Proper time is what a clock carried along that path reads. For a free particle of definite mass, the phase it gathers tracks its proper time once the count is scaled by its mass. Different masses give different raw counts over the same stretch of proper time.

**What that buys.** A moving clock's reading depends on the path it takes, and the phase gives that reading a rhythm. Along a light path the proper interval is zero: the eight minutes from the sun to the eye belong to the clocks at either end, not to the light. That is a clue for the substrate picture, not a derivation of its geometry. Appendix A gives the limits.

**Mass as a comparison.** Give a free muon and an electron the same interval of proper time in the calculation. For every turn of the electron’s mass phase, the muon’s makes about 207. That ratio is the muon’s mass in electron units. I find it extraordinary how much fits into that one comparison. There’s a catch. I gave them the same interval to begin with.

How would I read a tick? I can compare two parts of a wave that took different paths and came back together. I can compare an atomic transition with an oscillator in the laboratory. An isolated overall phase gives me no reading at all. Can the comparisons themselves tell me what an interval is, or have I quietly put time into the calculation twice? [Here’s what we supplied in the clock tests.](#clock-controls-evidence)

**The coil.** Picture a spring lying on a table. Nothing about it moves. Trace it with a finger from one end to the other and you go around and around, and you can count the turns. The count is in the spring all at once. The going around is only in the tracing.

The mass phase gives every massive thing exactly that kind of count. The phase completes one full turn for every fixed stretch of the thing's own path, measured the way a carried clock measures it. The mass sets the stretch. The heavier the thing, the shorter the stretch and the tighter the turns. For an electron the stretch is its Compton wavelength, about two and a half trillionths of a meter.

Laid out in the whole shape, then, every massive knot's history is a coil. The opening said the shape simply is, past and future together. The coil is how a knot sits in that whole: a strand carrying a fixed number of turns between any two places on it. I can count the turns in the drawing without deciding what, if anything, physically turns. For a matter knot, this framework reads each turn as one overturn. The coil draws accumulated phase along a history. Whether a physical process produces that phase remains the overturn question, and the [clock checks](#clock-controls-evidence) start with a supplied metric and calibration.

My hunch is that we read time from inside the shape by comparing turns. I can see how to count them once I have the path. I still want to know what gives the path its measure, and what gives the count a direction.

And light? A wave of light has a rhythm I can measure with my clock. Yet the proper time along a light ray in vacuum is zero. In my drawing that strand has no coil of mass phase. How does a wave with no rest frame give the rest of us such a good way to compare our clocks?

**Comparison needs a meeting.** Imagine two identical clocks. Set them together, send them along different routes and bring them back together. At that second meeting we can lay their records side by side. The clocks can disagree about how much time has passed even though each kept good time all the way. That’s a different experiment from putting two different rhythms on the same path.

**Light pairs the turns.** Now suppose we want to compare clocks while they’re apart. Send a flash every ten ticks. If our identical clocks are at rest relative to one another in flat spacetime, ten ticks on my clock separate the flashes and ten ticks on yours separate their arrivals. Start moving away from me and you count more of your ticks between arrivals. Come toward me and you count fewer. The signals let us compare readings. They don’t have to cause the difference.

<figure id="fig-015" class="fractus-figure" aria-labelledby="fig-015-label">
<img src="assets/figures/v7/fig-015.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Phase Clocks" />
<figcaption><span id="fig-015-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 015</span>Phase Clocks</span> An idealized flat-spacetime radar exchange. A emits and receives the light signal and measures the elapsed interval on its own clock.</figcaption>
</figure>

This is not a new construction. Established relativity can be built entirely this way, from light signals and the ratio of ticks sent to ticks received, with no rulers and no shared now. Appendix A names it.

The links do not need actual light passing along them. They are the routes light could take, the shape's own pattern of connection. Real light is how a coil reads that pattern.

If finer ripples reach deeper, the links still have to explain why signals arrive together as closely as they do. Even a very small difference in speed builds up over a long journey. The comparison in Appendix I puts a scale on that question.

**Distance from the same links.** Distance needs no separate ingredient. A coil sends light out, the light comes back, and the coil counts its own turns while it waits. Half that count, scaled by its pitch, is the distance. Established physics measures distance exactly this way, and the meter has been defined through light and the second since 1983. Only the round trip can be measured. The one-way trip depends on how distant clocks are set, because there is no shared now to check it against. So distance, like elapsed time, is a comparison made where strands meet.

This also settles the puzzle of light and distance. Light crosses the distance to the sun while holding no turns of its own. The distance was never on light's strand. It is on the coil that waited.

**Light gives the shape, mass gives the scale.** Two established results from the 1970s show that knowing only which events light and slower things can connect fixes nearly the whole geometry of spacetime. The one thing left out is the local scale: how big. Light by itself cannot supply it. A world of nothing but light would have no ruler and no clock, because light carries no built-in length. Mass brings one, the coil's pitch. Even the strong force, whose carriers are massless, makes its scale by binding energy into massive hadrons.

The author has long reached for a density of the fabric, something finer than distance and bound up with relativity. This picture gives that intuition a place. The pattern of light connections is the shape. The coils supply the scale. And the channels this document calls creases would live in that shape, in the fine structure of how the fabric connects, not in ordinary three-dimensional space.

**What a change of state does to the sky.** Stand at one place and gather every direction light could arrive from. Those directions make a sphere around you. Call it your sky. A coil passing through the same place, moving relative to you, receives the same links. Its sky looks different: directions crowd toward where it is heading, bluer ahead and redder behind. Nothing is added or lost. The same links are spread differently.

The rule that carries one sky to the other is a Moebius transformation. Such a reshuffle never tears the sphere, keeps circles as circles, and keeps the angles of small shapes while letting them grow or shrink. Every one is built from two moves: turning the sphere about an axis, and stretching it away from one pole toward the other. There are three ways to turn and three to stretch. Relativity has exactly six ways to change a coil's state, three rotations and three changes of motion. That match is the identity the fold section calls its strongest hint.

The stretch has a number, and it is the number light pairs. How strongly the sky stretches at the pole dead ahead is exactly the ratio of turns sent to turns received along that line. The sky's stretch and the coils' mismatch are one quantity, seen two ways. Two changes of motion along one line multiply their stretches, just as their ratios multiply. That is how the links combine, at least along a line.

<figure id="fig-016" class="fractus-figure" aria-labelledby="fig-016-label">
<img src="assets/figures/v7/fig-016.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Mapped Sky" />
<figcaption><span id="fig-016-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 016</span>Mapped Sky</span> The same sample of incident rays before and after a boost with speed 0.7c. Aberration concentrates their directions toward the boost.</figcaption>
</figure>

Off the line, something appears that neither step had. Stretch toward one direction, then toward another, and the result is a single stretch plus a small leftover turn. Nothing turned the sky. The turn came from combining changes of motion. Carried around a curved path, those leftover turns add up to a steady turning of a particle's spin, with nothing pushing on it. This was found in 1926 and is measured in the spectra of atoms. It is a turning made only from changes of motion.

That turning lives at the scale of an atom's orbit, and it is slow. The overturn is proposed at the knot's own scale, and it is far faster. They are not the same mechanism. The author reads them as a possible echo across depths: the same kind of turning, made by combined changes of state, showing at a coarse depth and perhaps at a fine one. That is conjecture. What the established turning shows is only that motion alone can make a turning, and that a coil's count and its orientation never change independently.

**Curvature, collected around a loop.** Carry your sky around a small closed loop in flat spacetime and it returns as it left. In curved spacetime it returns slightly turned and stretched, by one of the same Moebius moves. Curvature is exactly that leftover, collected by going around. A change of state is a move from one coil to the next. Curvature is a move picked up on the way around. The moves are the same. Only the way of gathering them differs.

The same curvature shows itself another way. A ring of light passing a heavy body arrives squashed into an oval. No change of state can do that to a circle on the sky. The squash is the shape of the fabric between the source and the coil, and astronomers use it to map dark matter. Physicists describe both faces, the leftover around a loop and the squash of a beam, with a single object. In coil terms, three coils exchanging light find that their round trips do not close the way a flat triangle would. The mismatch, counted in turns, is the curvature.

**Two branches.** Here the picture divides, and both branches stay open.

In the first, the shape has a grain of its own, a direction built in before any coil is laid. The coils lie along it, and counting their turns is how a knot keeps a time that was already there. This branch carries a condition. A grain is a preferred direction, and relativity's tests find none. So the grain would have to be invisible to every link and every comparison of coils. One candidate is the direction the tide winds.

In the second, there is no grain apart from the coils. Time is turns counted and compared where strands meet. How much time passed between two events means how many turns one coil makes there against another. This branch carries no hidden direction, but it owes an account of why every kind of coil agrees so closely on how much has passed.

No experiment yet tells them apart. Every measurement of time is a comparison made where strands meet, and both branches give the same comparisons. The condition on the first branch is the first thing found that treats them differently. It is not a verdict.

**Inside and outside.** The coil picture invites the word determinism, and the word does not fit. Determinism says earlier states fix later ones. That is a statement made inside time. The whole shape has no earlier or later, so it is neither determined nor random. It is the structure of everything that has occurred. Determinism and chance are both views from inside, from a coil counting along. From inside, chance is real. No observer can predict a single quantum outcome, and that unpredictability is part of why entanglement cannot carry a signal. Whether chance is also real from outside, or whether the shape grows as outcomes happen, is an open question of interpretation. Fractus does not need to settle it.

**Where it strains.** The links carry everything in this picture, and nothing in the framework yet says why they form the pattern they do. Six properties are inputs to established relativity and would have to be outputs here. The links combine by the Moebius rule. Every link runs at one speed. The pattern is the same in every small region. Its tilting from place to place follows a law tied to the coils. Every coil reads one scale. And no hidden now is picked out. The first has a foothold in the sky picture above. Appendix D, task 36, sets out all six.

**The honest boundary.** Established: a definite-mass phase completes one turn per Compton wavelength of proper path; null paths have zero interval; relativity can be built from light signals and tick ratios; distance is measured by light round trips, and the meter is defined that way; the one-way speed of light depends on how distant clocks are set; the pattern of light connections fixes geometry up to a local scale; changes of state act on the sky as Moebius maps; combined changes of motion leave a rotation, observed as Thomas precession; and curvature appears both as the transformation collected around a loop and as the squashing of light beams. Conjecture: that the coil's turns are overturns; that light links are the shape's connections and coils its scale; that the creases live in that pattern; that the Thomas turning and the overturn echo across depths; and either branch of the grain. Open: why the links take their pattern, and how to build a regional clock. No derivation of the interval, gravitational redshift or the equivalence principle is supplied here.

## The truth of spin

Particles have a property called spin. We have become remarkably good at describing what it does. Whether we have understood what it is remains a rather more interesting question.

What particularly interests me is how it gets there.

Consider an electron. It has a very particular mass, a very particular electric charge and an intrinsic angular momentum we call spin one-half. We can change the orientation of its spin, accelerate it, slow it down, capture it in an atom and release it again. Through all of this it remains an electron of spin one-half.

And an extraordinarily persistent thing it is. [Borexino](https://arxiv.org/abs/1509.01223) looked for electrons disappearing into a neutrino and a photon. For that particular route the experiment put a lower limit of **66 thousand trillion trillion years** on the mean life at 90 percent confidence.

Its antimatter counterpart, the positron, is also stable in isolation. Bring the two together under the right circumstances and they can disappear into light with remarkable ease.

Electric charge must be conserved. A lone electron has nowhere energetically available to go that would preserve its charge. An electron and a positron together have no net charge to preserve. They can annihilate even with very little energy of motion between them.

But now run the story backwards.

[Two photons can produce an electron and a positron](#light). Quantum electrodynamics describes how light interacts with the electron field and gives us remarkably precise predictions about what comes out. The electron field already has the transformation properties of spin one-half. Suppose I wanted to understand how anything acquired those properties in the first place.

**The getting there**

My suspicion is that there is a continuity of motion underlying these transformations. I imagine energy being redirected as the arrangement of the fields changes, perhaps finding its way around dimensions curled up beyond our ordinary experience of space.

Imagine a motion that progressively acquires a twist as it follows the geometry available to it. There may be very few arrangements in which that motion can return upon itself consistently, and fewer still in which it can continue doing so indefinitely.

Perhaps the thing that becomes fixed is the pattern, while everything that makes up that pattern continues to move.

The very motion that brought a particle into existence might be what sustains its existence.

I don't know whether this requires anything fractal at all. A continuous geometry with an additional curled dimension might already provide some of what I am looking for.

**The recurring two**

<figure id="fig-017" class="fractus-figure" aria-labelledby="fig-017-label">
<img src="assets/figures/v7/fig-017.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Spin Return" />
<figcaption><span id="fig-017-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 017</span>Spin Return</span> A fixed-axis spinor rotation changes the spinor sign after one full turn and restores it after two turns.</figcaption>
</figure>

The part of the quantum state that describes the electron's spin is called a spinor. Rotate it through 360 degrees and it changes sign. A sign common to the whole state goes unnoticed. Rotate just one part of a split beam and compare it with the other and the difference can show up in [the interference](https://woosterphysicists.scotblogs.wooster.edu/2021/08/05/spinors/). After 720 degrees the spinor itself is back where it started.

A transverse electromagnetic field arrow comes round after 360 degrees. The stretching and squeezing pattern of a gravitational wave repeats after [180 degrees about its direction of travel](https://w0.ned.ipac.caltech.edu/level5/March01/Carroll3/Carroll6.html).

**720. 360. 180.**

I find it difficult to look at that succession of halvings without wondering whether the geometry is trying to tell us something.

We are comparing three different things, a state vector, a field arrow and a tidal pattern. A half turn about an arbitrary axis needn't return a general spin-two state. Those three angles alone give us no reason to conclude that one physical structure is being successively untwisted into another.

But could it be?

What strikes me about these measurements is that we are describing the rotational properties of something that has already formed. I am curious about the rotations that may have taken place in forming it.

Suppose that as light transforms into matter, some of its motion is progressively redirected through a curled dimension. Following that motion around, we might find ourselves back at the same location with some aspect of the configuration still inverted. Another trip around might be required to restore the entire arrangement.

Could the geometry through which that motion flows determine how many such turns are necessary? And could successive changes in that geometry account for the progression we observe?

Of course, I could quite easily draw a geometry that requires two turns to get back where it started. What would interest me considerably more is discovering why the motion had to take that particular form in the first place.

That is the conjecture explored in [Appendix F](#appendix-f-the-spin-ladder-and-the-untwisting). The [ordinary loop](#light-shell) and [two circles](#light-charge) show what we had to supply to get as far as we did.

**Two kinds of rotation.** Drag the [quaternion volume](julia.html#rotation) and the camera moves around a fixed computed field. Turn a spinor through 360 degrees and the state vector changes sign. Its relative sign can be read against an unrotated reference, and 720 degrees restores the original vector. The lab gives us a volume we can inspect from any angle. Connecting that geometry to spin would require a rule for how the spinor itself transforms.

**What holds, and for how long**

Two particles can have precisely the same spin and live for enormously different lengths of time. The Delta and the Omega-minus both have spin three-halves, yet their lifetimes differ by a factor of roughly ten trillion. The conservation laws governing their available decay routes explain much of that difference.

Whatever selects a configuration needn't be the only thing that determines how long it survives.

When a muon becomes an electron and two neutrinos, when light becomes matter, when the strong interaction rearranges the contents of a hadron, we encounter transformations with very different rules and outcomes. Neutrinos present a particularly strange variation on the theme. The chances of observing each flavor can change as a neutrino travels.

Could there nevertheless be something familiar happening underneath them all? Some common principle by which motion is redirected, geometry constrains what can form, and one recognizable configuration gives way to another?

Perhaps it repeats at different depths. Perhaps it repeats with variations so considerable that we have difficulty recognizing it.

That is where my interest in fractals comes from.

**The continuity of the transformation is the first question. Whether nature repeats the manner of that transformation elsewhere is the second.**

## Light, and the surface it rides on

In the picture I'm trying out, light rides along a surface of the geometry. I imagine a ripple that can keep going without the hidden turning I called overturn. I still have to recover the invariant speed of light and the electromagnetic field equations from that picture.

<figure id="fig-018" class="fractus-figure" aria-labelledby="fig-018-label">
<img src="assets/figures/v7/fig-018.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Light Surface" />
<figcaption><span id="fig-018-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 018</span>Light Surface</span> Conceptual artwork for the proposed light surface. Its broad, shallow disturbance contrasts with the narrow confined crease.</figcaption>
</figure>

Shorter wavelengths can resolve finer detail. I find that a useful way to think about depth as long as I remember a radio can lose a station inside a metal building and an X-ray can get straight through me. Whether light gets through depends on how the material responds.

A sufficiently energetic gamma ray can make an electron and a positron in the field of a nucleus. The nucleus can take up recoil. I picture a pair of knots tied into the shape. That's already a considerable leap beyond what the detectors tell us. [What if we take the nucleus away?](#light-angle)

The oldest light we can see, the faint glow filling the sky from the early universe, is often described as the beginning of light. It is not. It marks the moment the universe stopped being opaque and light could travel freely. It is the horizon of transparency, not the horizon of light itself.

**A narrower reading of what light is.** This is offered as conjecture, deliberately claiming less than standard physics does, and it is worth keeping separate.

I picture a disturbance of the geometry itself. Two properties of light suggested the picture.

The first is polarization. A linearly polarized wave has a transverse axis. The electric vector can also trace an ellipse or a circle. [Take the two circular components apart](#light-waves) and the difference becomes visible.

The second is the null character of a vacuum light ray. The spacetime interval along it is zero. A source here and an observer on the other side of the galaxy can still be separated by many years of travel in the galaxy's frame.

I keep trying to picture what a connection like that would look like from outside the drawing.

And there’s something else. A radio wave can be longer than a house. A gamma ray can have a wavelength shorter than an atom. If the finer ripple reaches into finer structure, why do the two keep pace in a vacuum? Whatever surface I imagine has to explain that. [Arrival times](#light-timing-test) give us a way to test the answer.

The honest boundary: established physics treats light's field as something defined on spacetime, not as a texture of spacetime's own geometry. Reading it as a texture of the shape is this framework's conjecture, and it is recorded in its modest form, with nothing further claimed.

### Where the photon comes from, and where it goes

The established mechanics of how light is emitted and absorbed turn out to say more about this framework's harness than any other everyday fact. They are told here plainly, with the framework's reading marked after.

**A free electron can't swallow one real photon and stay a free electron.** We can't balance energy and momentum that way. Scattering with a photon going back out works. An atom can absorb because its internal state can change too. I call that whole arrangement the harness.

**Who takes the recoil?** The incoming light changes the momentum of the atom as a whole. In the usual treatment we separate the motion of its center of mass from the motion of the parts relative to one another. That accounting tells us nothing about a signal travelling instantaneously across the atom.

<figure id="fig-019" class="fractus-figure" aria-labelledby="fig-019-label">
<img src="assets/figures/v7/fig-019.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Recoil" />
<figcaption><span id="fig-019-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 019</span>Recoil</span> A bound system can absorb or emit a photon while accounting for recoil of the whole system. The arrows show level changes.</figcaption>
</figure>

**In overturn terms** the electron's rest mass stays the same. The excited atom has a slightly higher rest mass. Take out the energy of recoil before putting the difference on the internal clock.

**What does the nucleus notice?** Absorb visible light in an ordinary atomic transition and the nucleus usually stays on the same internal rung. It still contributes to the recoil. And the interaction of the nuclear moments with the electrons can split the atomic levels. The small print in the spectrum is called hyperfine structure.

A nuclear transition can send out a gamma ray without exciting the electron cloud. A gamma ray can also scatter from an electron or knock one loose. I have to let go of the idea that one depth is deaf to another.

**The bigger harness.** Recoil costs energy. A free emitter sends out a photon a little below the transition energy. A matching free absorber initially at rest needs a little more. For a very narrow nuclear line the difference can be enormous compared with the width of the line.

Bind the nucleus in a solid and sometimes the transition leaves no vibrational excitation. The whole crystal can take the momentum at a minute energy cost. Emission and absorption can then match within the linewidth. This is the [Mössbauer effect](https://www.nobelprize.org/prizes/physics/1961/mossbauer/lecture/).

**Gamma rays, one depth down.** The most common gamma is cleanup after a decay. An unstable nucleus throws off an alpha or beta particle, the daughter is left excited on a rung above its ground state, and it drops, often within a picosecond. Cobalt-60 is the textbook case: a beta decay to nickel-60, then two gammas as the nickel settles. In this framework's language the W changes the species, the nucleus finds itself in an arrangement that no longer fits, and the gamma is the sound of it settling into one that does. The other route is capture from outside. A neutron has no charge, so nothing stops it drifting into a nucleus, and once the strong force grabs it the nucleus is around eight million electron-volts too energetic for its new shape and cascades down. That is the mirror of an atom capturing an electron and shedding X-rays, one depth down and a million times the energy.

The emission is electromagnetic at both depths. The strong crease sets up the nuclear ladder, and light reads the step down. That is the two-forces-one-grammar point of the shell section taken literally. But the shared messenger proves less than it seems. Light would read a step off any charged system whatever its internal shape. The stronger leg is the selection rules: both ladders restrict which steps are allowed by the same angular-momentum bookkeeping, and that is a shared grammar of return conditions, not merely a shared messenger.

**What else can happen?** A gamma ray in matter can eject an electron, scatter or, above threshold, make a pair. Higher energies can open nuclear reactions, including knocking out a neutron. The balance depends on the energy and the target. [NIST's photon tables](https://physics.nist.gov/PhysRefData/Xcom/html/xcom1.html) let us compare the electromagnetic channels. An excited nucleus can also transfer energy directly to an atomic electron and eject it without first emitting a real gamma ray. That's internal conversion.

The measured transition belongs to the bound system. Reading all these different systems as nested folds is the extra step I want to test.

## What's the Matter with Light? {#light}

**We can calculate how light makes a pair. We don't know why the electron has just the mass it has.** And there is a third question, the one I kept trying to draw. Could the very thing that lets an electron last also let it disappear when it meets a positron?

I had written of their life together, “A single simple figure, over quickly.”

I would like my sentence back.

Imagine I could slow the collision down as much as I pleased. I wanted to see the frame in which two ripples stopped going through one another and each came away with something it could keep. One with a negative charge. One with a positive charge. You could take them a galaxy apart. Each would still have the whole of its charge.

**What physics gives us.** In quantum electrodynamics, QED for short, the electromagnetic field and the electron field interact. The latter has both electron and positron excitations. Start with two photons. The interaction gives an amplitude for ending up with one of each charged particle. Alternatives leading to the same outcome can reinforce or cancel. From those amplitudes we can predict probabilities, directions and polarization effects. That is a remarkably specific account of the middle of my drawing.

And there is already a very good answer to the question about lasting. In the Standard Model the electron is the lightest particle carrying a unit of electric charge. There is no lighter collection for a lone electron to decay into that carries its charge. Bring in a positron and the total is zero. Light can carry away the energy and momentum. Experiments such as [Borexino](https://doi.org/10.1103/PhysRevLett.115.231802) have actually looked for a forbidden disappearance into a photon and a neutrino.

**What we supply.** QED already has a charged spinor field, an electron mass and a coupling strength. The Standard Model relates the mass to the Higgs field and the strength of the electron's coupling to it. Why that particular strength? We still have to put a number in. [The particle physics review of the Higgs sector](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-higgs-boson.pdf) is a good place to see what enters that relation.

**What I added.** I asked whether the light itself might close up. There is no experimental requirement for it to do so, or even for there to be a unique frame of film of the kind I wanted. A calculation can describe the change without assigning a little classical history to each photon.

[Try following the collision through the eight drawings](assets/v9/light/storyboard/index.html)

*Illustration.* Stop where the drawing runs out. We'd have to earn that frame. The quick way through this story is to [change the collision angle](#light-angle) and then [look at the atom](#light-atom). The long way is the one I took.

### Two lights going the same way {#light-angle}

Give me two photons of 600 thousand electron-volts apiece. I should have enough. An electron and a positron at rest come to just under 1,022 thousand between them.

Now send both photons the same way. I can double their energy, or multiply it by a million, and I still can't make my pair in empty space. What happened to all that energy?

[Try 90°, then 120°, without changing either energy](assets/v9/light/index.html#blank)

**Established result.** Some of the energy has to go along with the motion of the whole arrangement. The number that counts is what's available in the frame where the total momentum vanishes. For equal photon energies that number is especially simple.

$$E_{\mathrm{available}}=2E\sin(\theta/2).$$

At 90 degrees I have about 849 keV. At 120 I have 1,039. At 180 I get the full 1,200. For parallel rays the invariant energy is zero and there isn't even a rest frame for the two together. The extra energy above threshold can go into the departing particles' motion. Getting over that line only makes the outcome possible.

[Breit and Wheeler](https://doi.org/10.1103/PhysRev.46.1087) worked out the reaction in 1934 by considering the reverse of annihilation. Reveal the middle if it is hidden. The two drawings at the top are contributions to one quantum calculation. The line joining the vertices represents a virtual electron. We don't get to mark which photon went first. [STAR](https://arxiv.org/abs/1910.12400) measured pairs and their angular patterns using the nearly real photons in the fields of fast ions. That's an important experimental comparison with a specific source of light.

I wanted to set the arrow of time aside and read the whole arrangement in either direction. Reverse the momenta and spins of the matched states and we can relate the transition probabilities. The incident beams and the number of ways the products can come out still matter. [The two cross sections needn't be equal](https://arxiv.org/pdf/0910.0974#page=42). Time reversal alone doesn't turn an electron into a positron.

There's another way in the previous chapter. One gamma ray can produce a pair near a nucleus because the nucleus can recoil. Run *that* experiment backwards and you have to put the nucleus back in.

### What is turning in the light? {#light-waves}

When I said “show me the wave,” I got a picture that left the magnetic part out. When I got the rotation in as well, the two directions I thought were perpendicular didn't seem to stay perpendicular. It took pulling the picture apart to see what I'd been asking.

[Try hiding the magnetic field and then restoring it](assets/v9/light/waves/index.html)

In the circular example, stop at one place and watch the tip of the electric arrow. It goes round. Follow the whole drawing and you see a corkscrew. Those are two ways of sampling a wave. Nothing in the drawing requires a speck of light to go hurtling down a helical track.

Try scene 7. Give the two opposite circular components equal weight. One sideways motion cancels and the other adds. A straight line. Turn one down and the ellipse opens. Linear polarization is a perfectly good state of light in its own right. In a single-photon experiment the corresponding superposition tells us about detector probabilities.

**Where I started guessing.** In scenes 4 to 6, stop halfway. As soon as we begin curling the fields into the departing objects we've changed the rules. That part is drawn by hand in the program. The real effect of polarization on the chance of making a pair is already in [the calculation](assets/v9/light/waves/index.html#chances). Near threshold, perpendicular linear polarizations in a head-on collision do better than parallel ones. There is no requirement for a mechanical catch.

I pictured two motions shearing past one another and locking. Like a cup that could only exist once it was full. The energy threshold was the bit I'd got hold of. I'd silently added the cup.

### More turns, more chances? {#light-frequency}

If two things are trying to catch as they go by, surely the faster they turn the more chances they'll have in the time they overlap. That was my reasoning. Here's a way to make it stick its neck out.

Keep the beams head on. Hold the photon flux and overlap fixed. Raise the frequency. Each photon's energy goes up with it. Does the rate of pair production keep going up?

[Try 520 keV, then 717, then drag the energy to 1,500](assets/v9/light/waves/index.html#chances)

**Established calculation.** Follow the unpolarized average first. At about 717 keV per photon the cross section, a measure of how readily the reaction happens, is about 170 millibarns. At 1,500 it's down to about 81. More than twice the frequency. Less than half the rate.

Now compare the circular polarizations. Just above threshold, the two photons with the same handedness along their own directions do much better. Farther up the graph the advantage actually switches sides. A count of turns can't explain either curve.

The plots use leading-order QED. Compare [Böttcher on linear polarization](https://arxiv.org/abs/1409.1674) and [Pascalutsa and Vanderhaeghen on the helicity difference](https://arxiv.org/pdf/1008.1088#page=3). The effect of orientation is real. I still wanted to see what two overlapping waves could leave behind.

### The two marks that fooled me {#light-turns}

This was the first picture I wanted to keep turning over.

[Try stopping at Two turns, then hiding either pulse](assets/v9/light/turns/index.html#interference)

**Illustration and calculation in a different field.** We've exchanged the electric and magnetic arrows for a single complex number at each place. Its angle sets the color. Follow a little circle round one dark point. You pass through all the colors once. Go the same way round the other and they come in reverse order. At the point itself the number is zero and its angle is undefined.

Try the Julia zoom. The elaborate boundary is made by iterating a rule on the numbers we already had. Turn that layer down. The two opposite windings were there before we made the fractal.

What I had in mind was something like a mirrored Julia set, an inverted structure that might fit its complement in what I called an *interlocking well*. The geometry could be universal. Any electron and positron could have that complementary relationship.

The fractal in this picture is a different construction. I haven't yet been able to describe the interlocking well precisely enough for us to draw it, much less test whether it could hold anything together or let it come apart.

There is real precedent for asking waves to make lasting objects. [Tanmay Vachaspati](https://arxiv.org/abs/1607.07460) evolved colliding gauge waves into magnetic monopoles and antimonopoles in a theory with a Higgs field. That was the example we used to ask what a continuous change could look like. Different fields, different charges. Our color study is a simpler exercise still.

Now suppose I can see only a thin slice of the field. How many objects have I counted?

### One loop goes through twice {#light-loop}

[Try the front view, then the far side](assets/v9/light/one-loop/index.html#join)

A single loop can come up through my sheet and go down through it again. Count from the sheet and I have a plus and a minus. Look from the side and I have one loop. I can even arrange the return paths differently out of sight. The front view lets me get away with it.

[Wheeler once proposed a line weaving through time](https://www.nobelprize.org/prizes/physics/1965/feynman/lecture/) as a way to think about why electrons are so alike. This is a cut through space. The lesson I wanted from both drawings was how much I was assuming about the far side of a cut.

**The experiment I'd rather do.** Blow a little imaginary soap bubble round the left mark. Another round the right. A third round both. Instead of counting colors along a rim, measure how much electric field passes out through each entire surface. In units of the elementary charge, after converting flux to enclosed charge by Gauss's law, I need **−1, +1, 0**. I want those numbers to stay put as the objects go their separate ways. [Follow the flux through the bubbles](assets/v9/light/turns/index.html#charges). In that drawing we supply the sources.

Uncharged light in source-free Maxwell theory gives me **0, 0, 0**. Getting the big bubble right is remarkably easy.

Looking at everything crossing a boundary together owes something to [Colosi and Oeckl](https://arxiv.org/abs/0710.5203). Their scattering example uses a scalar field. The little bubbles here are ordinary Gauss's law. My extra demand is that a model explain what supplies the sources.

### Take my hands off it {#light-release}

There was a way to find out how much work the illustrator was doing. Prepare the loops. Let the field equation take over.

[Try the two backgrounds and watch which pair comes back](assets/v9/light/loop-dynamics/index.html#background)

**Failed this test.** Neither preparation held together. When the windings first vanished, roughly nine tenths of the initial energy was still nearby in both numerical runs. If I'd measured just a bright spot of energy I'd have reported that the object was still there.

Then two marks came back. That was harder to dismiss. We changed the field farther out, leaving the same central preparation. The initial collapse still happened. In one run the marks returned. In the other they didn't.

A picture cropped close round the object had left out something that mattered to its future. Could the surrounding field actually be what held it in?

I thought of a droplet pinching off. The skin pulls inwards. What pushes back?

### Did the closing make the turn? {#light-birth}

In the [first droplet experiment](assets/v9/light/droplet/index.html#escape) an internal motion pushed back against the surface tension. Give the motion an easy way to leak into another field and the droplet empties. Make escape costly and almost all the energy stays nearby for the length of the run. That's quite a difference for the same outline.

We'd given the droplet the motion we needed it to keep.

So start again. Send in two pulses with no local internal rotation. This time there is a difference in the directions they point in their internal space. Watch the middle of the bridge between them and the signs on the two sides.

[Try finding the first opposite turns, then the instant the two outlines meet](assets/v9/light/birth/index.html#meet)

**Checked in a model.** The opposite turns begin while the pulses overlap, *before* the bright outlines meet. The way we reflected the field across the middle guaranteed opposite signs. How much would transfer was up to the equations. The nonlinear run kept much more of that motion near the departing cores than the free waves did.

Change the brightness level that defines the outline and you change the apparent moment of contact. That line on the screen can't tell me what did the trapping. [Battye and Sutcliffe](https://arxiv.org/abs/hep-th/0003252) studied charge transfer in collisions of already formed field lumps called Q-balls. Our starting pulses have no such initial rotation.

This is the kind of result that keeps me chipping away. It cost me the part of the picture I thought was doing the work and gave me a better question. What could get transferred during overlap, and why would it be so hard to give it back?

These are nonlinear scalar waves. Their conserved internal quantity hasn't been shown to be electric charge. It isn't the angular momentum of an electron either. [The optional droplet comparison](#light-droplet) shows how much the escape rule matters.

### What exactly do you measure? {#light-electron}

I kept asking what was spinning. I kept getting told how far I had to turn it. Eventually I asked what anybody had actually moved in the laboratory.

[Try changing the electron's motion and then its spin](assets/v9/light/electron-map/index.html)

A magnetic field can change the orientation of an electron's spin. In a trap one can compare the frequencies associated with spin and orbital motion. The extraordinarily precise [electron magnetic moment measurement by Fan and colleagues](https://arxiv.org/abs/2209.13084) is one result. Nobody had to measure the speed of a point on the rim of an electron.

A photon has two helicities, the two possible spin projections along its flight. A massive electron has a rest frame and you can choose an axis there. Each spin reading along it gives one of two results, plus or minus half a unit of angular momentum. Two photons coming head on can have zero total projection because their forward directions are opposite. Include orbital angular momentum when comparing what goes in with what comes out. There is no rule that takes each photon's spin and cuts it in half.

A different sort of turn shows up when a spinor is rotated by 360 degrees. Its sign reverses. Compare with an unrotated alternative and the relative sign matters. A second turn restores the original spinor. A spinning ball has no such rule.

I'd collected several twos by now. A double turn. A half unit. A magnetic factor very close to two. And a rest-energy phase that I'd been trying to picture as an internal clock. [Which twos belong together?](#light-twos) turned out to be a much better question than “how do I make a loop?”

### Play it backwards {#light-curl}

I asked if the direction we couldn't find in the drawing could be curled up. Imagine going a very short way in an extra direction and arriving back where you started. An orientation carried round that journey can come back changed. Now imagine that change varying from one place to the next in the room.

[Try taking the two opposite curls apart and playing the sequence in reverse](assets/v9/light/curled/index.html#pair)

**A path we chose.** In this example we can arrange opposite windings, align the two internal frames and continuously undo the pair. Turn the film round and something wonderfully persuasive happens. You see exactly what you asked the animator for.

Where did the energy go on the way out? Where did it come from on the way in? What set the speed of the film? Which spin state did we start with?

We hadn't prepared one. The drawing shows that two shapes can be joined. The dynamics still owe us a reaction. We tried the most direct classical coupling to electromagnetism in this model. Start the curl field exactly empty and even two colliding light pulses leave it empty. The source that was supposed to start the curl already needed some curl field to act on. That closes this particular classical route. We have no quantum production amplitude for the model. In fact we'll shortly meet a state of the pair that this lovely aligned picture misses altogether.

[Williamson and van der Mark](#toroidal-photon-source) had already gone a surprising distance along the pictorial route in 1997. Section 7 of their paper considers counterpropagating light and a possible intermediate configuration that might yield light again or an electron and positron. Their double loop and its confinement are proposals. Our [extra-dimensional test](#light-charge) uses a different field.

For the next picture I can dispense with the extra dimension. I want something I know nature actually makes.

### An atom with no nucleus {#light-atom}

Let an electron and a positron lose enough energy to bind. Which one am I going to put in the middle? They're the same mass. In their common rest frame each has as much claim as the other. The atom is called **positronium**.

My first impulse was to set them both revolving about their common center, with something going round inside each of them as well. There are already two different questions in that drawing. What are the particles doing relative to one another? And what, if anything, is moving inside the curls?

[Try Revolve, then Approach, then the 1s cloud](assets/v9/light/orientation/index.html#orbit)

**Where the drawing goes wrong.** The first picture gives the pair orbital angular momentum. In the [lowest orbital state](https://archive.int.washington.edu/talks/WorkShops/int_02_3/People/Vetter_P/pstalk.pdf#page=3) that angular momentum is zero. We can get zero by letting both centers approach and retreat along a line. But I chose that line, and I chose the rhythm. The bright marks running round the curls are an illustration of the motion I was wondering about. Both particles have spin one-half regardless of how we animate them.

Now look at the cloud. Each flash picks a fresh pair of possible positions from the simplest quantum calculation, one on either side of the common center. There is no preferred direction. Connect successive flashes and we'd invent a journey between different trials.

To this accuracy the two spin preparations I want to compare have the same cloud. So what *would* tell them apart?

Take two batches in the lowest orbital state. Arrange the first in the spin-zero state and the second in the spin-one state with zero vertical projection. Ask what two ideal spin measurements along the vertical would say.

Opposite. In both batches.

[Try 0° on both samples. Turn the common axis to 90° before revealing the lifetimes](assets/v9/light/positronium/index.html)

Use fresh pairs for each setting. Sideways, the first batch still gives opposite readings. The second now gives matching ones. The difference is in the relative sign between two alternatives. You can see it without ever learning which way either particle was “really pointing.” [Try the two axes separately](assets/v9/light/spin-lab.html).

**Measured in vacuum.** The singlet, para-positronium, lives about **0.125 nanoseconds** on average and usually gives two photons. The triplet, ortho-positronium, lives about **142 nanoseconds** and usually gives three. All three triplet projections share that decay rule. These [vacuum lifetimes](https://arxiv.org/abs/1609.04993) are separate from the ideal spin exercise. The detector doesn't dial the atom's lifetime by turning its axis.

Same particles. Nearly the same energy. More than a thousand times as long to live. And an extra photon.

### Where does the third photon fit? {#light-third}

First make the atom stand still. Send one photon to the left. If there are only two, the other has to go to the right with exactly the same energy. Now try it with three.

[Try the unequal triangle, then hide the gold photon](assets/v9/light/positronium/index.html#triangle)

**Conservation.** Lay the arrows tip to tail. They have to get you home. Three equal arrows at 120 degrees will do. So will a great many unequal arrangements. In the 175-degree example the two large arrows almost fool the eye. They miss closing by exactly the momentum of the little one. Each drawing is a different possible event. To know how often each occurs we need a calculation such as [Ore and Powell's](https://doi.org/10.1103/PhysRev.75.1696).

**Why is the third one needed at all?** Exchange particle with antiparticle and reverse the electromagnetic field. The ground-state singlet keeps its sign under that operation. The triplet changes sign. Each photon brings one minus sign. Electromagnetism respects this symmetry, called [charge conjugation](https://arxiv.org/abs/1602.05226). Two minuses multiply to a plus. Three give a minus.

So the singlet can go to even numbers and the triplet to odd. One photon alone could never get you home. Three is the first available odd number. The symmetry tells us which doors are open. QED also calculates how fast the atom goes through them. In reverse, matching a triplet decay calls for three incoming modes with the corresponding directions and polarizations. Two real photons can reach the singlet resonance. At its energy they still fall just short of making a free pair.

I still had a picture in my head of the triplet getting rid of something extra, settling into the singlet and then doing the ordinary two-photon trick. We can actually persuade it to do that.

### The little flash before the big one {#light-flip}

Shine intense radiation of just the right frequency on the higher, triplet state. About **203 billion cycles a second**. A wavelength of about a millimeter and a half. An enormous wave compared with the atom. It can stimulate a transition down to the singlet.

I had to ask this twice. Does the atom add energy to the wave that's already there? Or does it add another photon?

Both. In a mode that had a definite number of photons, there is now one more. Each quantum still has the same energy. [Yamazaki and colleagues](https://arxiv.org/abs/1204.1129) saw the effect in extra delayed pairs of gamma rays. They inferred the transition from what the atom did next.

[Try following a microwave cycle and pausing partway through the transfer](assets/v9/light/orientation/index.html#transfer)

**Model and measurement.** The curls illustrate amplitudes for relative orientations. The resonance and clocks are supplied benchmarks. In the [frequency scan](https://academic.oup.com/ptep/article/2015/1/011C01/1496098), the gap corresponds to about **0.00084 electron-volts**. The two photons from the subsequent annihilation share about **1,022,000 electron-volts**.

Even the little gold arrow in the last picture carried about fifty million times the energy of that first flash. The usual three-photon decay doesn't consist of a microwave warm-up followed by a pair of gamma rays. The spontaneous transition is far too slow. The singlet does leave a trace near that very soft energy in the [quantum calculation of the spectrum](https://arxiv.org/abs/hep-ph/0311002). We have to combine ways of reaching the same final state before counting outcomes.

Three photons could be the end of either story. Counting them was never going to tell me which story to draw.

### The shape I had left out {#light-return}

Go back to the [two curls](#light-curl). We lined them up because that made them easy to undo. This time hold the centers still and turn both white hands, one each way. They mark directions in the model. We can ask a question about the pair without deciding which of them is doing the turning.

[Try a relative turn of 90° and swap the two angles](assets/v9/light/orientation/index.html#exchange)

Watch the signs. The para amplitude stays positive. The ortho component we chose goes from positive to negative. The numbers have equal magnitudes at this setting. We'd miss the whole distinction if we squared them before asking how the alternatives combine.

**Checked in one model.** In the simplest internally neutral pair of quantum rotors we tried, the spin-one amplitude vanishes at exact alignment. We'd picked a route that missed the very state that had caught my attention. Allowing different relative orientations lets the model imitate the even and odd rule, given additional assumptions about spin and symmetry. The first curl model gave a magnetic factor of one. Use its individual moments alone with the observed energy gap and the magnetic amplitude is half the usual leading value. Square it and we get just a quarter of the expected microwave transition rate.

The [unfinished calculation](#light-rates) is where I would pick this up again. Can one and the same electric current give the magnetic moment of one particle, the strength of the flip and the distribution of energies in the three-photon events? Set its strength once. Leave the other answers covered up.

I began with the idea that an electron might be light that had found a way to keep going round. I still like the question. I have less reason to trust the drawing. The best account we have here is the interaction of quantum fields. The part I'd especially like to understand is why those fields have the properties we started them off with.

A consequence of taking the drawing seriously was that I had to look at what we knew about that little atom. I had managed to hurry past a thousandfold change in its lifetime in a sentence.

[Follow the technical detours](#light-notes) or [continue to gravity](#gravity-the-broadest-ripple).

## Gravity, the broadest ripple

When I try to draw gravity I keep coming back to the valley a river follows. Where would I draw the part that tells the river which way to go?

The valley is the message. In Fractus I picture gravity as the way the whole geometry curves and flows in response to the energy in it. In that picture the geometry itself does the work.

#### Grip, drag, and the half gravity can live in {#grip-and-drag}

There is a question underneath all of this that I keep coming back to. Why should the mass that makes something difficult to accelerate be the same mass that determines how strongly it gravitates?

We have measured that correspondence to extraordinary precision. Einstein made it one of the foundations of general relativity. What I would like to understand is whether the geometry itself gives us a reason for it.

I have been calling the two sides of this possibility grip and drag.

The grip is whatever holds the internal arrangement together and gives it its mass. The drag is what maintaining that arrangement does to the geometry it belongs to. I don't mean friction. A knot moving uniformly through space needn't lose anything. I mean the loading of the fabric by the activity taking place within it.

<figure id="fig-020" class="fractus-figure" aria-labelledby="fig-020-label">
<img src="assets/figures/v7/fig-020.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Grip &amp; Gravity" />
<figcaption><span id="fig-020-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 020</span>Grip &amp; Gravity</span> Two speculative views of response to concentrated energy and loss of recognizable organization at extreme curvature. The images give no horizon or collapse calculation.</figcaption>
</figure>

There is a mathematical curiosity here that originally drew me much further into this question.

In four dimensions a certain kind of rotation can be separated into two complementary parts. We encountered that split earlier when looking at the twists in the strong interaction. An instanton lives entirely in one of those halves. Its opposite lives in the other.

Then I discovered that gravity itself can be written using [one half of a closely related four-dimensional split](#self-dual-comparison).

That stopped me.

What business does the mathematics I was looking at inside a quark have turning up in the description of the curvature of the universe?

There are good mathematical reasons for both appearances. Whether there is a physical relationship between them is another matter. The Higgs coupling adds a further difficulty. We know how it connects the two chiral faces of an electron. We have yet to establish whether the physical turning I imagine behind that connection exists, much less whether it belongs to this same geometry.

But suppose there is a common mechanism.

Suppose the very activity that gives a knot its mass is also what loads the geometry around it. Then the grip that gives a knot its mass and the drag that makes it gravitate could be **the same act seen from two sides.**

That would give us somewhere to look for why inertial and gravitational mass agree.

The difficulty is that most of the mass of ordinary matter comes from the strong interaction. A proton carries the energy of an extraordinarily complicated arrangement of quarks and gluons. Light carries energy and gravitates despite having no rest mass at all. Whatever loads the geometry must account for every one of these contributions, including motion, binding energy, pressure and stress.

It cannot simply count the knots.

And it has to do something more remarkable still. However differently those internal arrangements are constructed, the resulting bodies must fall alike under the same gravitational conditions.

I would like to know whether [that agreement](#open-grip-drag) is telling us something about the geometry they all share.

Sound travels through air as a collective movement of the air itself. I wonder whether gravity is something similar, a movement of the geometry itself. What we experience as gravity may be inseparable from the very shape of the thing through which it propagates.

A steady curve is one thing. If it changes here, how soon can I tell over there? A passing gravitational wave stretches and squeezes the separations between freely falling bodies. In 2017 we picked up gravitational waves and a burst of gamma rays from the same neutron-star merger. After a journey of about 130 million years, the gamma rays arrived about 1.7 seconds later. Some of that interval could belong to the source. [The comparison](https://arxiv.org/abs/1710.05834) still leaves very little room for a difference in travel speed.

I’ve been calling gravity the broadest ripple. Light, in my picture, rides the surface. Why should a change in the shape as a whole travel at the same speed as a disturbance of its surface? I can borrow that answer from general relativity. I’d like to know whether the geometry I’m imagining has a reason of its own. [What would we need to calculate?](#open-gravity)

## The bottom of the well

If a mass-related phase is read as a physical clock, a black hole poses a sharp question: how far can that reading be carried into strong curvature?

**What is established.** General relativity says that once collapse has gone far enough, a singularity is very hard to avoid. That was proven in 1965 and earned a Nobel Prize in 2020. The same theory says something striking about time inside a black hole. Past the horizon, the inward direction behaves like time. Falling inward is the same as moving into the future, so the singularity is not a place at the center but a moment ahead.

The horizon itself is quieter than its reputation. For a large black hole, nothing special happens to a falling particle as it crosses. Its clock keeps its own time. A distant watcher sees the falling clock slow and freeze at the horizon, because the light carrying its ticks cannot climb back out, but that freezing belongs to the watcher's view, not to the clock. The intuition that light fails to carry the ticking out is right. It describes what the outside sees.

**Where the clock picture may strain.** A mass sets a characteristic length, the Compton wavelength; it is not necessarily the physical size of a particle. When curvature varies strongly on relevant quantum scales, a simple one-particle account may fail. The framework asks whether its hidden-turning picture fails there too. No threshold at which the ordinary phase clock stops has been derived.

The author imagines a graded failure, with different structures losing their organized turning at different depths. That ordering is conjecture. A comparison of condensate melting temperatures does not establish what happens inside a black hole, and a hadron's phase already includes its total bound-state mass.

**What happens to the energy.** One speculative possibility is that a knot could lose its organized form while its energy continues to gravitate. The framework has not shown that losing a proposed turning removes rest mass, or that failure of a particle description stops proper time. Those are questions for a model of the strong-curvature regime, not consequences of the phase correspondence. The energy ledger must remain consistent with gravity throughout.

If such a threshold exists, the substrate past it would be described by what does not change. Which depths are occupied? Which surfaces close on themselves? What stays fixed under stretching? The geometry continues, and it grows strange. It does not end at a point.

The bookkeeping from outside is simple. Everything that falls in adds to the black hole's mass, so nothing is lost from the ledger. What happens to that energy inside is what nobody knows. The graded failure would give that energy a definite shape. If each kind of knot unwinds at its own depth, the core's structure would depend on what fell in. From outside, a classical black hole shows only its mass, charge and spin, so that record would be kept inside. Any outside trace of it would run through the open question of whether information escapes a black hole. A few further speculative possibilities for what that energy becomes are recorded in Appendix D, task 26.

**What else has been proposed.** Most people working on quantum gravity expect the singularity's infinity to be an artifact of leaving quantum effects out. Three replacements are well developed. In loop quantum gravity, collapse bounces at the highest possible density, and the point of greatest compression is called a Planck star. In string theory's fuzzball proposal, a black hole has neither horizon nor singularity, and each internal state is a horizon-sized tangle with its own shape. The gravastar replaces the interior with a smooth region of vacuum energy joined to the outside by a thin shell at the horizon. None has been confirmed by observation.

Each one disagrees with this picture somewhere. The gravastar puts its transition at the horizon, where this document says nothing special happens to the knot. Loop quantum gravity stops collapse with discrete geometry, where this document wants a continuous fold all the way down. The fuzzball is the closest mainstream match to a very odd shape, and parts of it are still debated inside string theory itself.

One parallel runs the other way. Concentrated radiation can source strong gravity even without rest mass. That keeps open a picture of energy surviving after a knot reorganizes, but it does not establish what the core holds.

## Echoes at every depth: the leptons and their shadows

I have often thought of the neutrino as the shadow of its charged companion. The more I have explored that idea, the more interesting the relationship has become.

<figure id="fig-021" class="fractus-figure" aria-labelledby="fig-021-label">
<img src="assets/figures/v7/fig-021.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Lepton Echoes" />
<figcaption><span id="fig-021-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 021</span>Lepton Echoes</span> Three charged-lepton families and their neutrino partners. The organization is established. The proposed depth interpretation remains open.</figcaption>
</figure>

There are three charged leptons, the electron and two heavier relatives called the muon and the tau. Each has a particular association with a neutrino in the weak interaction. To see why I keep calling it a shadow, follow what leaves a muon.

**What comes out of a muon?** A free negative muon ordinarily gives us an electron, a muon neutrino and an electron antineutrino. Radiation can accompany them. The muon’s mean lifetime is about [2.2 microseconds](https://arxiv.org/abs/1211.0960). That gives us a remarkably good prediction for a crowd of muons and no appointment for the next one.

Look at the names. One neutral particle bears the family name of the configuration we started with, the other the family name of the configuration we ended up with.

I find that particularly suggestive.

Could something about the motion that sustained the original configuration be leaving with one, while the formation of the new configuration requires the release of the other?

If the muon were an excited electron in the familiar sense of an excited atom, I'd look for light as it dropped back down. People have looked very hard for that simple two-body transformation. [MEG II’s 2025 search](https://arxiv.org/abs/2504.15711) put the chance of a positive muon giving just a positron and a photon below 1.5 in ten trillion at 90 percent confidence.

**Established physics.** A weak interaction that produces a muon neutrino prepares a particular blend of three mass states. In vacuum, while the components stay coherent, their relative phases drift. The chances of detecting each flavor change. The amplitudes and the phases both matter. [NuFIT’s analysis of oscillation experiments](https://arxiv.org/abs/2410.05380) gives us the measured pattern, with uncertainties. Matter can change how the blend evolves.

I think of striking a chord once and listening for the beats. Nature needn't walk through the three flavors in order. The mixing angles stay fixed in vacuum while the relative phases evolve. [Appendix A](#appendix-a-the-technical-names-behind-the-plain-language) gives the phase relation. Whether a neutrino and its antiparticle are fundamentally distinct is still open.

**What might the shadow share?** Could that freedom of movement be precisely what becomes constrained when some of the underlying motions participate in a charged configuration? Could the electron, muon and tau represent particular relationships among motions that a free neutrino is able to explore?

I picture something rather like a combination lock. The individual elements can move through a great many arrangements, but particular alignments permit something quite different to happen.

The weak interaction already tells us how the changing blend affects the chances of making a particular charged lepton, given a suitable target and enough energy. A neutrino can be produced with the right flavor for that reaction in the first place. What I'd like to know is whether the charged configuration itself could hold some such alignment in place. We have no evidence that a fully formed neutrino resides inside a charged lepton. What I am curious about is whether the two share something more fundamental than their observed association through the weak interaction.

**The native ringing.** There is a question standard physics cannot answer, and the anchor ladder gives it a shape.

Quark mixing is small and neutrino mixing is large. Mixing describes how two families of particles line up, not a property of one particle, so this is one contrast rather than a three-step ladder. Quark mixing compares the up-type and down-type families. Neutrino mixing compares the neutrino and charged-lepton families. Limits on flavor-changing charged-lepton decays measure something else; they do not supply a third rung.

There may still be a relationship underneath the contrast. One old numerical pattern links the largest quark mixing angle to a ratio of quark masses. That is a clue, not a general law that steep mass ladders must line up. Neutrino oscillations measure gaps between squared masses, while the lightest mass remains unknown, so the full steepness of the neutrino ladder is not yet established. Appendix A, 'Mixing as alignment,' keeps these distinctions precise.

The proposal is anchor matching rather than anchor counting. Up-type and down-type quarks share electric charge, color and mass as kinds of handle, though their charge values differ. Neutrinos have no electric or color charge, while their charged partners carry electric charge. The author asks whether anchors shape the mass ladders, and whether matching kinds of anchoring make partner families line up more closely. Charged leptons have fewer kinds of anchor than quarks yet still have a steep mass ladder, so a simple count does not work.

That link is a conjecture, not yet derived. The observed contrast does not establish its cause. Tasks 16 and 29 keep anchor matching open for a deeper investigation before it moves beyond a recorded possibility.

**A second candidate: color forbids.** The author also flips the question. Perhaps the neutrino's large mixing is the default, and the quarks' tiny mixing is the strange case that needs explaining.

A first version said confinement inhibits mixing. That does not survive. Gluons cannot tell one flavor from another, and mixing happens between generations. The top quark mixes just as little as the others, though it decays before confinement can act on it.

The version that survives runs this way. Color forbids a Majorana mass, the way electric charge forbids one for the electron. At the four-color break only the uncolored fourth face, the neutrino, can take one. Through the seesaw, that extra ingredient can flatten the neutrino mass ladder. If mixing tracks mass ratios, as the old quark pattern above hints without proving, a flatter ladder allows larger angles. The difference between quark and lepton mixing would then begin at the strong force's break.

Color forbids has a narrower job than it first seems. It helps explain why the neutrino has access to a Majorana mass structure that ordinary quarks lack. It cannot by itself explain why quark angles are small. Color acts the same way on all three quark families, so it cannot tell one generation from another. Small quark mixing still needs a mechanism that treats the families differently and sets how they line up.

Each link has support in models, and some models do produce large neutrino mixing this way. The overall framing is the author's, and there is no accepted explanation of the contrast. Anchor matching and color forbidding are kept side by side. They may be one idea seen from two ends, since color is one of the anchors. To earn its keep, this reading must produce the actual angles, quark and lepton, from one structure rather than two separate fits. Task 39 records it.

**The faint other face.** A fast neutrino can carry a very faint other face throughout its flight. It does not visit that face for a tiny part of the journey. The faintness is a balance within the traveling pattern. The deeper question is whether the neutrino and its mirror are the same kind of thing. The decay search bears on that question. Appendix A, 'The small neutrino component and the double-beta test,' gives the technical distinction.

**An unexplained number.** Take the masses of the electron, muon and tau. Add them. Now take the square root of each mass, add those three numbers and square the sum. Divide the first answer by the second. Using the measured masses in the convention called *pole masses*, the result comes remarkably close to two thirds. Yoshio Koide published the relation in 1982. It still has no accepted explanation. A different way of specifying the masses changes the agreement. If depth has anything to do with this, it ought to tell me which masses to use before I try the arithmetic.

Standard physics has no explanation for why there are three families rather than two or four, or why the masses climb the way they do. The geometry offers the shape of an answer, nested layers of one recursive structure, but the decisive achievement remains unmet. Producing exactly three, and calculating even one mass ratio, is the target. Naming it as unmet is the only responsible move.

### Two routes to the same three particles {#two-routes}

**Established reactions.** I thought I knew how to read a decay diagram. Start on the left, follow the lines, and there you have the order in which things happened. Try that on the last plate.

[Try “Two paths” and trace each route through the tau](assets/v9/matter/neutrino-atlas/index.html)

A negative tau can give us a muon, a tau neutrino and a muon antineutrino directly. Or it can give us a tau neutrino and a charged pion. Let the pion fly a little way and decay into a muon and a muon antineutrino. Write down what you end up with. Same list.

This is where the strong interaction enters a family story. The charged weak current can produce a down quark and an anti-up quark in a combination with no net color. The pion is a bound state in QCD. A tau has enough energy to make one. A free muon doesn’t. [Pich reviews both the leptonic and hadronic channels](https://arxiv.org/abs/1310.7922).

**What would give the route away?** An intervening pion can leave a track. Its fixed mass also restricts the energies that can follow. For the virtual W in ordinary muon decay I have no corresponding track or measured time interval. I’d been reading a definite order of release into the drawing.

Go back to the muon plate and follow the gold line. One possibility I wanted to explore was that the muon neutrino leaves first. Another was that the whole arrangement changes together. In the ordinary low-energy calculation we can organize the same joint probabilities by specifying any one of the three momenta first. The other two have to keep the right correlations. Changing the order of the calculation gives me no clock.

### Does the muon emit the W or become it? {#w-orientation}

There is something about the conventional drawing of muon decay that has bothered me for some time.

The muon comes in from one side of the diagram. A muon neutrino goes off in one direction and a virtual W continues across the page before giving way to an electron and an electron antineutrino.

Follow the electric charge through that drawing. It is there at the beginning, it is carried through the interaction, and it is there at the end.

**What if the motion responsible for that charge never stopped?**

Perhaps the additional motion that distinguishes a muon from an electron is so thoroughly intertwined with the underlying charged circulation that the entire configuration has to reorganize before it can release its excess energy.

I wonder whether what we describe mathematically as a virtual W might be the expression of that reorganization while it is taking place.

There needn't be an intact electron waiting inside the muon to escape. The electron might be what the continuing motion becomes.

If some part of the motion continues throughout the transformation, what else might it carry with it? Could it retain something of the orientation of the original muon? Could the directions in which the resulting particles emerge tell us something about the manner in which the original configuration came apart?

We decided to see what would happen if we deliberately removed some of that relationship from the calculation.

Start with a row of negative muons at rest, their spins pointing up. Give the muon neutrino a particular direction in the calculation. The spin has a component pointing along that direction and, in general, another pointing sideways. Suppose the remaining pair forgets which way sideways was.

[Try the electron at 80% of its maximum energy](assets/v9/matter/orientation/index.html)

**What the scrambling changed.** At that energy the usual calculation puts about 39 of every 100 electrons into the upper half of the sky. Scramble the sideways direction while leaving the recoil unchanged and about 55 go up. The preferred side switches. Count only energies and the two answers are identical.

Those are ideal predictions in a low-energy approximation. [TWIST measured positrons from positive muons](https://arxiv.org/abs/1112.3606). With the charge reversed the ordinary preference reverses too. The [measured asymmetry](https://arxiv.org/abs/1104.3632) and spectrum disfavor our complete scrambling rule. The sliders show a calculation, with no fit to the apparatus.

The surprise for me was how well the [ordinary weak current](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-muon-decay-params.pdf) already carries the sideways relationship. In an antitop decay there's enough energy for a real W resonance. In muon decay there isn't. The orientation can get through in both.

It was the loss of that relationship that got us into trouble. Whether the same circulation continues through the change is still open. So far the two readings of the same calculation give identical predictions. I'd need a further prediction to tell them apart.

**Another way to look.** Let a photon come out too. For fully polarized negative muons at rest, take electrons above 45 MeV and photons above 40 MeV. Our leading calculation with ordinary radiation puts about 63 photons in the upper half of the sky out of 100, assuming the whole sky is visible. [MEG measured a rate with positive muons](https://arxiv.org/abs/1312.3217). The 63 is our ideal projection. A photon can preserve information about the parent even when both neutrinos get away. It still doesn’t tell us when the charge changed shape.

**What would it look like if light really did tell us about the inside?** Try a charged pion. In [PIBETA](https://arxiv.org/abs/0804.1815) a positive pion decays to a positron, a neutrino and a photon. Select events with both visible energies over 50 MeV and an opening angle over 40 degrees. In [Frezzotti and colleagues’ Table IX](https://arxiv.org/pdf/2012.02120#page=22), radiation from the pointlike description gives about 15 percent of the measured branching fraction in that region. Including [structure calculated on a lattice](https://arxiv.org/abs/2006.05358) brings the estimate close within its substantial uncertainty. Other cuts show tensions. That 15 percent compares rates. We can’t sort individual photons into two piles when amplitudes interfere.

[What would distinguish the two stories?](#open-w)

## Mixing, and three changes of basis

The triad image was built for neutrinos. Changes of basis appear elsewhere too, giving the framework another echo to investigate.

<figure id="fig-022" class="fractus-figure" aria-labelledby="fig-022-label">
<img src="assets/figures/v7/fig-022.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Misaligned Bases" />
<figcaption><span id="fig-022-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 022</span>Misaligned Bases</span> Representative mixing angles from v7. The three angles describe different basis rotations, with the complex phase left out of this comparison.</figcaption>
</figure>

Three separate places in the Standard Model use the same move: an underlying basis, a measured basis, and a rotation between them.

The first is in the bosons. Before the vacuum leans, the electroweak sector holds four carriers, three from the weak symmetry and one from a separate symmetry called hypercharge. None of them is the photon yet. Once the vacuum picks its direction, two of the four are rotated into each other by a single angle, about twenty-nine degrees, called the weak mixing angle. One combination stays massless and becomes the photon. The other picks up mass and becomes the Z. The photon and the Z are not two separate things that existed beforehand. They are two voicings of a single pair, chosen by the lean. The measured angle fixes the ratio of the W and Z masses, and the measurement agrees with the prediction to high precision.

The second is in the quarks. The states with definite mass and the states the W couples to are two bases rotated into each other by a three-by-three matrix, named for Cabibbo, Kobayashi, and Maskawa, built from three angles and one phase. The third is in the leptons, where a matrix of the same shape, three angles and a phase, does the same for the neutrinos. A complex phase can produce CP violation in each fermion sector; the lepton-sector value and its consequences remain under investigation.

**Same structure, different tilt.** The two matter rotations share a form and differ greatly in size. Quark mixing is a small rotation, with angles of about thirteen degrees, two degrees and a fifth of a degree. The W turns an up quark into a strange quark about five percent of the time. Lepton mixing is a large rotation, with angles of about forty-five, thirty-three and nine degrees, which is why neutrinos oscillate through all three flavors. Mixing never crosses the families. Quarks mix among quarks, and leptons among leptons.

The phrase neutrino mixing is a convention. Lepton mixing is a mismatch between the neutrino and its charged partner. Flavor is tagged by the charged lepton, so the rotation shows up on the neutrino side.

The [reactor-angle example in The seam](#reactor-mixing-insert) takes up one part of that mismatch by asking what fixes the electron's overlap with the third neutrino mass state.

**The leak lives in the mixing.** In the Standard Model, the broken combined mirror seen in particle decays comes from the complex phase in these two matrices. One number measures it, the Jarlskog invariant, and it goes to zero if any single mixing angle is zero. In quarks it is tiny, about three in a hundred thousand, far too small to explain why matter won. In leptons, early measurements hint at a large phase, possibly near the largest allowed. That is not settled.

The angles themselves account for part of the contrast. If the phase had the same size in both sectors, the measured quark angles would already make the effect about a thousand times smaller there. The seam would have to say what sets the alignment and the phase, and then show whether those same ingredients carry over to the early universe. Appendix I gives the comparison.

Three generations is the smallest number that can carry such a phase at all. With two, the mixing matrix has no room for one. Kobayashi and Maskawa pointed this out in 1973, before the third generation was found. The seam subsection of the first lean reads this leak as the seam's jagged edge.

So one geometric act appears at three depths: once for the bosons with one angle, and twice for the matter particles with three angles each. In the triad language, that is the same chord inverted at three levels, and the two matter inversions carry an orientation, a chirality of the rotation itself, that the boson one does not.

The W uses the quark mixing matrix in its couplings between up-type and down-type states, including the hadronic part of tau decay. That gives the boundary question and the mixing question a shared physical comparison. It does not derive a passage between depths.

The question shared with the previous section is why the quark and lepton mixing matrices have such different angles. The author proposes anchor matching as a possible connection, with color forbidding beside it. Neither is yet an answer or a derived consequence of the three-basis analogy.

## What chaos forgets

A body of established physics describes what complicated systems share. It gives this document a way to think about where structure hides.

<figure id="fig-023" class="fractus-figure" aria-labelledby="fig-023-label">
<img src="assets/figures/v7/fig-023.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Spectral Memory" />
<figcaption><span id="fig-023-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 023</span>Spectral Memory</span> Reference level-spacing distributions at unit mean spacing. The GOE surmise shows level repulsion, while the Poisson reference gives nonzero density at zero spacing.</figcaption>
</figure>

**Universality is forgetting.** Take a quantum system whose classical version is chaotic, and look at the spacing between its energy levels. In 1984 Bohigas, Giannoni and Schmit proposed that the spacings follow the same statistics as the eigenvalues of a large random matrix, whatever the system is. Only its symmetry matters, and the symmetry picks one of three families.

The proposal has strong support but clear limits. An argument built from the system's closed orbits reproduces it, though not as a rigorous proof. It has been proven outright only for quantum graphs, which are networks of wires. It fails for a kind of chaos tied to number theory. There, fully chaotic systems still come out with nearly uncorrelated levels, because many of their orbits share exactly the same length. And it is contested for systems of many interacting parts, where a 2024 study found one that thermalizes without the random-matrix pattern.

The shared pattern carries no information about the particular system. It appears because the details cancel. That is the sense in which universality is forgetting.

**The primes as a chaotic spectrum.** The same statistics turn up somewhere that has nothing to do with physics. The zeros of the Riemann zeta function govern how the prime numbers are spread out, and they are spaced like the eigenvalues of a random matrix. The formula that builds the primes from those zeros mirrors the formula that builds a chaotic system's levels from its orbits. The primes play the part of primitive orbits, closed paths that are not repeats of a shorter one. At long range the zeros drift away from the random-matrix pattern, and the primes predict exactly how.

**The deviations carry the details.** Put those facts together and a working position follows. It is this document's reading, not a source's. The universal pattern is the featureless default. What belongs to a particular system lives in its departures from that pattern, and the shortest orbits set the long-range departures. Anomalies point to hidden structure. A system that should look chaotic but shows uncorrelated levels gives away the number theory inside it.

The position has a firm limit. It needs many levels. Shared statistics mean a shared symmetry family, not a shared mechanism. Three generations are far too few to test spacing statistics on.

**Self-coupling switches chaos on.** One more established result ties this to the rest of the document. Classical electromagnetism is linear, so light alone cannot be chaotic. The classical gluon field is nonlinear, because gluons grip one another, and it was shown in the early 1980s to be chaotic. The quantum side follows. The strong grip described in the overturn section is set by how densely the quark field's near-zero states are packed. Those states follow random-matrix statistics of a chiral kind, confirmed in lattice calculations. The number of colors picks the family. Two colors give one family, three or more give a second, and quarks of a different type give the third.

In this document's language, complexity appears where a field grips itself. Once it does, the spectrum goes universal, and the charge structure picks which universal pattern appears. That is a reading, offered because the gluon is already where this document says the tide is trapped.

**The seam as the simplest form.** The author reads the neutrino's place in this light. A chaotic system settles into its simplest form, one that cannot be divided further, the way the primes cannot be divided in arithmetic. The self-mirrored neutrino is that form. Between it and the stable structures of the strong force lies a regime too strained to hold anything stable, and it is buried. Only the stable settling points are seen, the lowest points of chaos that can exist. The mixing angles, present in both families, are the trace of a hidden order underneath. This is conjecture.

It has three hooks. The standard seesaw leaves about twenty-five orders of magnitude empty between the visible neutrino and its hidden partner, the gap the first lean section found uncomfortable. The conjecture offers a reason: nothing can settle there. Seeing only stable points matches the fold section's picture, in which stable patterns are the sets an iteration settles onto. And reading the mixing angles as a fingerprint fits the position above. Perfect alignment would be the featureless default, and the angles are the deviations.

There is an honest check. Physicists have hunted for hidden order in the mixing angles before. The leading candidate was a discrete symmetry predicting a pattern called tribimaximal mixing. It broke in 2012, when the smallest neutrino angle turned out not to be zero. Modified versions survive. The author's answer, that buried order should appear slightly broken and never clean, is consistent with that history. It is not evidence for the conjecture. To become evidence it has to say why the buried regime holds nothing stable, and predict something about the angles or the edges of the gap that a broken symmetry would not also give. Task 41 records it.

**Two jobs, kept apart.** Chaos and the buried regime make different kinds of claim. A spectrum can tell us when levels begin to behave alike, and where they start carrying details that belong to one system. That is the job chaos does here. The buried regime claims something else: that intermediate shapes do not last. That is a claim about persistence, and level spacing cannot test it. Level repulsion alone gives no reason for intermediate modes to decay, or for exactly three to survive.

The test is stability. Disturb each resting shape and see which ones slip away, or measure how long their modes live. A continuous example in Appendix I has two resting shapes and an intermediate shape that slips away when disturbed. The next step is to find out whether the fold's own dynamics have that property.

The strong-force spectrum offers a separate comparison, and it is a good control precisely because its behavior is already predicted. Below a known energy the near-zero quark levels follow the universal pattern, and above it the specific dynamics show. Ordinary theory already says that this crossover moves with the size of the box. A residual tied to depth would have to show up after that ordinary dependence is removed.

**The honest boundary.** Established: chaotic quantum spectra show random-matrix statistics in many systems, with proven, failing and contested cases. The zeta zeros follow the same pattern, and the primes predict their long-range drift. The classical gluon field is chaotic, and the quark field's near-zero states follow chiral random-matrix statistics, with the family set by color. This document's reading: universality is forgetting, and the deviations carry the details. Conjecture: the seam as the irreducible form, the buried regime, and the mixing angles as its trace. The buried regime is to be tested by stability, not by level spacing.

## Three generations, three depths

Of all the properties of the electron, muon and tau, the one I keep coming back to is the sameness of their electric charge.

The muon is roughly 207 times as massive as the electron. The tau is nearly 3,500 times as massive. Their lifetimes are dramatically different. Their opportunities for transformation are different. Yet each carries precisely the same elementary electric charge.

What is it that remains so extraordinarily consistent while so much else is allowed to change?

<figure id="fig-024" class="fractus-figure" aria-labelledby="fig-024-label">
<img src="assets/figures/v7/fig-024.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Depth Ladder" />
<figcaption><span id="fig-024-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 024</span>Depth Ladder</span> Three versions of the same motif suggest a common count and different nested depths. The figure illustrates the proposal and supplies no derivation of the generation count.</figcaption>
</figure>

Put a negative muon in an atom in place of an electron and you get an immediate reminder of the difference in mass. The muon can settle much closer to the nucleus. In some muonic atoms its wavefunction overlaps the nucleus appreciably. The spectrum gives us a sensitive measure of nuclear size. The radius of the muon's orbitals tells us about the atom. It doesn't measure the size of a muon.

**What might be common?** I have imagined the electron as something like a fundamental note, with the muon and tau as increasingly complicated ways of sustaining the underlying motion. I use the word harmonic rather loosely here. Their masses certainly don't follow a simple musical progression.

Perhaps there is one arrangement of circulation responsible for the charge and several ways of directing additional motion through the geometry surrounding it. That motion might wind through another dimension, become intertwined with the original circulation, or change the very shape of the configuration that sustains them both.

The amount of energy involved could change enormously while the feature responsible for the charge remains protected. Here I use *depth* to name a position in that proposed family of configurations.

And then there is the question of why the progression appears to stop.

Three has an interesting distinction. It is the smallest number of generations that lets the mixing carry a matter and antimatter phase, as the mixing section notes. The Standard Model still puts three in by hand. One family of models, called 3-3-1 models, forces the number of generations to equal the number of colors, so that three colors would demand three families. Those models are unconfirmed.

The muon lives about two microseconds on average. The tau lives about three hundred femtoseconds. And the tau has enough energy available to do something neither of its lighter relatives can do. It can decay into hadrons. In [roughly two out of every three decays](https://arxiv.org/abs/1310.7922), the transformation takes us into the world of quarks and the strong interaction.

I wonder whether we are seeing the beginning of a change in the geometry of the available transformations themselves.

Could the pattern continue to accumulate energy until the additional ways of redistributing that energy make another persistent configuration increasingly difficult to establish? Could what would otherwise have been a fourth recurrence lead into an entirely different arrangement of motion?

There is an important distinction here. A particle that forms and disappears almost immediately is still a particle. Explaining why a fourth generation might be extremely short-lived would leave us with the question of whether it forms at all.

I would like to understand what allows the first three configurations to establish themselves, what determines the energy required for each, and what changes when we attempt to carry the process further.

::: {.section .draft-insert aria-labelledby="generations-insert"}
#### What could stop the ladder at three? {#generations-insert toc-label="Three families and a fourth state · draft"}

Winding counts how many times a field's orientation turns on a circuit around a vortex. In a standard vortex model coupled to a fermion, one, two, three and four turns support one, two, three and four real chiral zero modes, respectively. These are solutions at zero eigenvalue in the transverse problem. A real mode in that calculation still needs an electroweak assignment and a mass mechanism before it can be identified with a family. An earlier [vortex model by Libanov and Troitsky](#appendix-k-prior-work) shows how a specified defect can support three families. The Fractus question is what selects and sustains the defect. The two checks below address different ways an extra excitation might appear: a pole in a charged amplitude, or another frequency in a neutral propagation model. The Fractus proposal needs a physical rule for which vortex forms and persists, which of its excitations stay light, and how strongly they couple to the measured currents. The invisible width of the Z constrains extra light neutrinos with ordinary weak couplings. [LEP measurements](https://arxiv.org/abs/hep-ex/0509008)

**A fourth charged state.** Once the state is heavy enough to emit a real W and a neutrino, that decay can give an existing resonance a width. In an illustrative calculation at 105 GeV the W channel alone gives about 0.142 GeV for unit weak-coupling normalization. A published model with an added charged lepton has the same width formula. Fractus still has to calculate whether the fourth return supplies a pole in the charged amplitude and whether the weak current couples to it. [Kumar and Martin, Eq. (2.18)](https://arxiv.org/html/1510.03456) · [Charged benchmark and assumptions](evidence/fourth-charged-fold-results.html)

<figure id="fourth-charged-figure" class="round-still">
<div class="viz-scroll" tabindex="0" role="region" aria-label="Complex energy comparison">

</div>
<figcaption>Both examples have the Wν opening in gold. The violet dot marks the pole of a hypothetical pre-existing mode at an illustrative mass of 105 GeV. <a href="charged-threshold.html">Vary the mass and coupling at the W threshold</a>.</figcaption>
</figure>

**A fourth neutral mode.** The two-pin loop has a fourth oscillation frequency. A weak current can excite that mode and others higher up the spectrum. Their different phases can change the survival probability, and the size of the effect depends on how the source and detector couple to the modes. The loop gives a way to test this dependence with prescribed contacts. A prediction for observed rates still needs the physical currents and propagation model. [Compare survival and the fourth-phase control](fourth-neutral.html) · [Neutral propagation results](evidence/seam-contact-results.html#what-the-fourth-mode-does-during-flight)

<figure class="round-still" aria-labelledby="neutral-still-caption">
<div class="viz-scroll" tabindex="0" role="region" aria-label="Survival differences by contact half-width">
<table class="viz-table">
<thead>
<tr>
<th scope="col">Half-width</th>
<th scope="col">Electron</th>
<th scope="col">Third family</th>
</tr>
</thead>
<tbody id="neutral-still">
</tbody>
</table>
</div>
<figcaption>This test asks whether a fourth neutral mode could be hard to spot by the way it oscillates. At about 494 km/GeV in the two-pin loop, its distinct phase changes electron survival by less than one percentage point and lowers third-family survival by about 9–13 points. The model gives the mode no decay lifetime. <a href="fourth-neutral.html">See the full comparison and what a decay test would require</a>.</figcaption>
</figure>

[C.3 · Failure condition](#appendix-c-3) · [D.30--D.32 · Model checks](#generation-selection-evidence) · [The weak current at the seam](#reactor-mixing-insert)
:::

**What recurs across the families?** The [Julia atlas](julia.html#atlas) puts the charged leptons and the six quark flavors on the same grid. The iteration is shared, and a chosen parameter rule assigns the measured masses and electric charges to different points. The top-quark picture is reproduced exactly when its parameter is assigned using mass alone. The bottom quark's mass-only parameter first gave an attracting cycle that returns after 31 distinct steps. A later comparison sampled charm, tau and bottom on a shared imaginary slice. Shifting that slice removed the attraction for charm and tau in the tested maps while bottom retained it. These are results about the assigned map. [See the slice and basin controls](julia-basin-volume.html#basin-robustness). An explanation of the family ladder still has to predict a mass, a mixing angle, or where the ladder ends. [Compare the 31-step window on two imaginary slices](julia-slice.html).

<figure id="julia-orbit-still" class="draft-figure">
<a href="julia-orbit.html"><img src="assets/fractal-3d/julia-orbit-still.png" loading="lazy" width="916" height="320" alt="Cyan paths spiral toward amber beads in two tilted quaternion planes." /></a>
<figcaption>Amber beads mark the 31 points for the bottom mass-only parameter on the left and top’s fixed point on the right. Cyan traces show the approaches from off-plane starts. <a href="julia-orbit.html">Follow the 31-step orbit through the quaternion cutaway</a>.</figcaption>
</figure>

### One charge, three depths? {#one-charge-three-depths}

**Checked in a model.** Suppose for a moment that the difference between the three charged leptons is simply how many turns are wound into the field. Could we change that count and keep the electric charge the same?

[Manfried Faber had already worked out three radial profiles](https://arxiv.org/pdf/hep-th/9910221v4). We started with his equations. For the power three example in his equation 47 we recovered his energy ratios, about 1, 5.5 and 11.4, to the precision he printed. Those proportions are far from the lepton masses. Faber also explored how the ratios grow with a different choice of power. We kept his first example fixed to ask what the turns protect.

[Try winding 3 and reverse its angular map](assets/v9/matter/faber/index.html)

Watch the sign of the charge and the count of turns inside. Using the actual outer field direction, with the center fixed as in our calculation, the middle one starts out with the opposite charge. Reverse the map for that one and the charges agree. The inside counts are now **+1, −3 and +5**. [Faber and Kobushkin give the surface rule](https://arxiv.org/pdf/hep-th/0207167v4). The unit of charge is supplied. The two higher profiles also have sharp corners where a smooth solution of the radial equation can’t turn that way.

**Where the additive count failed.** I thought the two neutrinos might take care of the difference in turns. Give each mass state an exact additive count, its antiparticle the opposite count, and leave nothing behind. Look at the piece of ordinary muon decay where both neutral particles use mass state three. [Both flavors have some of that state](#two-routes). The two counts cancel. The muon and electron must already have the same count. The tau runs into the same difficulty.

That closes one very specific way out. It leaves room for a common count with a different arrangement of motion, or for a model that says exactly where the missing turns go and what else changes.

### What actually came back? {#core-return}

**Checked in a model.** Hold the outer map and the inside count fixed at the simplest choice. In the smooth, stationary, radial version of Faber’s example with power three we found just one solution. I wondered if the extra shape could keep itself going by moving. Could the center give energy back to an outer twist at just the right time?

[Try Plus, then step from Reversal to Recovery ends](assets/v9/matter/phase-return/index.html)

The top trace comes back toward its starting pattern. Now read the work done on the twist below it. Over that recovery it **lost** energy. Start the center moving the other way and the amount changes. The loss remains. Freezing the center gives much of the same visible recovery. I could have mistaken ringing for a way to hold a particle together.

**What I’d keep.** In a separate toy model we let a neutral amplitude change the charged shape and let the shape respond in turn. With a chosen attraction the two could support a second resting place. Holding the shape fixed removed it. We’d supplied the attraction. We still had no way to turn that neutral motion into the two outgoing particles.

The weak interaction gives the idea a surprisingly tight check. In one example we changed the charged shape and kept its neutral partner fixed. If that mismatch persists up to the real W mass, with the usual current and no compensating effects, the W would produce only 60 muon events for every 100 electron events. [ATLAS finds a ratio of 0.9995, with uncertainty about 0.0044](https://arxiv.org/abs/2403.02133). Let the partner follow the changed shape and our ratio goes back to one. Other arrangements can do that too.

I’d like to understand how a change big enough to make a muon so much heavier could leave that partnership almost untouched. I’m still looking for my three notes. Failure to find even the second in one field gives me no reason to claim I’ve ruled out a fourth.

## The shells of the atom, and a symmetry hiding one dimension up

If the leptons are one place to watch a pattern echo, the electron shells of the atom are a second, and a far more precise one. Here the framework can lean on established physics that turns out to be unusually friendly to its central intuition.

Write down the order in which the electron subshells fill across the periodic table and a remarkably simple counting rule gets much of it right. It has exceptions. It also has a history of people finding the rule, losing sight of it and finding it again. What I wanted to know was how much of that pattern we could get from symmetry alone.

There is now a useful symmetry-based organization of the pattern, although it does not replace the many-electron calculation. That distinction is the heart of this section.

The first clue comes from the simplest atom. Why can an electron in hydrogen have the same energy in states of quite different shapes?

<figure id="fig-025" class="fractus-figure" aria-labelledby="fig-025-label">
<img src="assets/figures/v7/fig-025.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Hidden Symmetry" />
<figcaption><span id="fig-025-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 025</span>Hidden Symmetry</span> Fock's map for the ideal hydrogen problem, sampled in a two-dimensional momentum slice. Matching points lie on the corresponding two-sphere slice of the three-sphere.</figcaption>
</figure>

In 1926 Wolfgang Pauli worked out the spectrum of hydrogen by following what stays constant in the motion. Alongside angular momentum he used a quantity called the Runge–Lenz vector. In 1935 Vladimir Fock found a way to see the symmetry. Take the ideal hydrogen problem into momentum space and map it onto the surface of a sphere in four dimensions. Suddenly the different states at one energy fall into place as vibration patterns of that sphere. In 1936 Valentine Bargmann showed how the two descriptions fit together.

That’s the part I keep coming back to. Pauli could reach the answer without drawing the sphere. Fock could show me something in the answer that I’d never have seen on my own. The extra dimension here belongs to a mathematical construction. If I want to give a fold a physical role, I still have to show what it does.

The lifting goes further still. Larger symmetry groups contain operators that step between shells as well as rotations within one level. They can organize the periodic table, but a group-theoretic organization is not a first-principles derivation of every filling order. For this framework the question is whether the organization can become a generative rule. Appendix A distinguishes the ideal Coulomb symmetry, the larger dynamical groups and the many-electron problem.

What happens when we put the other electrons back?

The electrons repel one another. Even well before we reach the heaviest atoms, competing arrangements can lie very close in energy and the simple ordering has exceptions. In heavy atoms relativistic effects also shift some orbitals much more than others. One visible consequence is the color of gold.

The change in a pattern under stress reminds me of the way I’ve imagined the shape reorganizing on much larger scales. That resemblance is a question I’d like to follow.

The Coulomb symmetry is exact in the ideal nonrelativistic hydrogen problem. The filling rule is an empirical guide. I have yet to derive either from the substrate.

Three propositions are offered for consideration, not as claims.

First, that the different orbital shapes, the round one, the lobed one, the cloverleaf ones, are not four unrelated geometries but one geometry read at successive levels of the same recursive structure, exactly as the three lepton generations are proposed to be. Under the four-dimensional construction described above, that is literally what they are: a fundamental note and its overtones on the same sphere.

Second, that the peculiar way the filling rule adds two numbers together, rather than ordering by one alone, is the fingerprint of a particular kind of diagonal step operator inside the larger group, and that finding the substrate's own version of that operator would be the concrete test of whether this framework reproduces the periodic table or merely admires it.

Third, that the relativistic collapse in heavy elements sets a natural strain scale for the atom, and that the same language this document uses for cosmic stiffness might apply, at least in rough form, to where and how sharply the ordering fails. This is the most testable of the three, because the breakdown pattern in the heaviest elements is an active experimental frontier.

One caveat governs all of it. The four-dimensional symmetry is exact only for the idealized single-electron atom. Real multi-electron atoms break it, so the group-theoretic treatments of the periodic table are organizational rather than derived from first principles. The decisive question is whether the ladder structure is recursively generative or merely hierarchical, because those are not the same thing, and only the first would earn the fractal language used in this document.

## The fold, and the crease

Everything so far has circled the same word. Now it needs to be said properly, because it is the intuition the whole framework rests on.

Start with a piece of paper.

A sheet of paper is a two-dimensional thing. Flat, with a front and a back, and no way to get from one to the other without leaving the surface. Now fold it. The moment you fold it, the flat sheet has used the third dimension. It has gone up out of its own plane and come back down. And the fold leaves a mark: the crease.

The crease is the interesting thing, and it is easy to overlook. It is not the flat part and it is not the empty space above. It is the line where the sheet passed through the higher dimension. It is where the fold happened, made permanent in the surface. Run your finger along it and you are tracing the record of an excursion into a dimension the paper does not otherwise have.

Now hold that image and change three things about it.

Change the first thing: the sheet is not paper. It is the substrate, the geometry that everything is made of.

Change the second thing: the fold is not a single event, and nobody is doing the folding. The substrate is never still. Its tide is always winding in or out, and where something traps it, the windings build on one another, each inside the last. The easiest way to picture that is as a fold repeated over and over, the way a fractal is built by applying the same simple move again and again until the complexity lives in the repetition rather than in the move. The repetition is the picture. The restlessness is the thing.

Change the third thing, and this is the one that matters most: the crease is not a straight line.

On paper the crease is straight because paper is simple. In a geometry that folds recursively, the crease inherits the recursion. It is not a clean edge but an intricate one, and it does not run in a line. It spirals. It winds inward toward where the fold is deepest, tracing a path that is itself self-similar, a crease with structure at every scale of its own.

Anyone who has looked closely at a fractal image knows this already, though perhaps not in these words. The interesting part of a fractal is never the middle of a region. It is the edge. The boundary is where the intricacy lives, where the endless detail accumulates, where the structure is doing its real work. The crease is the fractal edge of a fold in the geometry.

And here is the claim this framework has been building toward.

**The conduits are the creases.**

Every channel this document has described, the weave between anchored knots, the pathways that force runs along, the tight string that holds quarks together, is proposed to be the crease of a fold: the winding, self-similar path left where the geometry passed from one dimensional depth into another. In this document the word crease means that path and nothing more. The energy held in a tight crease is its cinch. The loose binding of an atom is its harness. And whether the crease is also the visible core of the orientation field that carries a protected count is open, as the closure section recorded.

Follow what that buys, because it makes several loose things click at once.

It explains why the connective channels are not observable in the way objects are. A crease is not a thing sitting in the surface. It is a feature of the surface, the record of a fold. You cannot pick it up and weigh it.

Consider two very heavy color sources held apart. In lattice calculations the field energy can concentrate into a narrow tube between them. I picture that tube as the path of a deep windfold. Calling it a crease lets me draw the concentration. I still have to explain why the field takes that shape and when the string breaks.

There is a second place to look for the string. Plot spin against mass squared for related hadrons. Several families fall close to straight lines with similar slopes. A simple model of a spinning string gives just such a line. Increase the tension and the slope gets smaller. That gives us a way to estimate a physical tension from the particle catalog. In this document’s language it’s the cinch along a stretch of crease.

Now picture the electric field around an isolated charge. It spreads out in every direction. I’ve been calling that the loose channel. What would make the same geometry allow that spreading here and concentrate the energy into a narrow tube in the other case?

When I try to draw the transition between depths, I keep coming back to the long spiral. I can imagine a continuous winding settling into an anchored shape. Whether it would take that route, and what would make it settle, still have to come from the dynamics.

That passage deserves a name of its own, because until now this document has had names for everything the fold leaves behind and none for the crossing itself. Call it the **windfold**, wind as in winding. The windfold is the tide winding in across a dimensional order, the substrate's convergence from one order into a higher one. It is not a step but a convergence: the geometry approaches the higher order across many windings rather than arriving at it in one move. Confinement does not drive it. The tide is always winding, and confinement only keeps the windings from escaping, so they build. The crease is the path the windfold traces, its record in the lower order, and the knot is what it converges onto. From here the word does real work, because folding is the general image while the windfold is the specific passage. The overturn, introduced earlier, is a different thing again: it is the turning a single knot performs within its depth, not the passage between depths. The two are kept separate on purpose.

<figure id="fig-001" class="fractus-figure" aria-labelledby="fig-001-label">
<img src="assets/figures/v7/fig-001.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Windfold" />
<figcaption><span id="fig-001-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 001</span>Windfold</span> A speculative view of the windfold. The amber crease winds inward through progressively finer folds.</figcaption>
</figure>

There is one piece of established mathematics that makes the spiral crease far less fanciful than it sounds, and it is worth telling in plain terms because it is the strongest hint the whole picture has.

Relativity, the mathematics of changing inertial frames, turns out to be closely tied to a particular way of reshuffling a sphere. Imagine the sky of incoming light around you painted on a globe. Change to a frame moving near light speed and the pattern bunches toward the direction of motion. A relativistic boost acts on those directions as a Moebius transformation. The precise correspondence includes rotations as well as boosts and is given in Appendix A.

Repeating just one sphere-sliding move does not make a lacy fractal edge. Such edges can arise from several distinct moves combined under the right rules, and only some combinations work. Relativity supplies the right family of moves. A crease would need at least two of them, pulling in different directions, combined by the tide in a way still to be found.

And this is where confinement does its proposed work, though not the work it might first seem to do. The substrate's tide is pictured as always making moves. In free space the repetitions can spread out; trapped inside a proton, they might build on one another. Confinement does not supply the repetition. It keeps it from escaping. The account of tide and confinement stays, but which moves occur, what decides their order and whether they produce a fractal path remain open.

This suggests a possible reading of the channels, not an established identity. The pathways toward a suitable limit set might become creases. The tight color flux tube between confined quarks is the physical structure the proposal must recover; it has not been derived from these moves. The gluon remains the tide made visible where it is trapped, in the framework's interpretation. How the pattern becomes a path that holds energy is still to be found.

**Where the crease sits.** The time section gave these moves a second home. They are what a change of state does to a coil's sky, and curvature is the same moves collected around a loop. That suggests a cleaner statement of the crease. A crease is not built step by step, any more than a coil is wound turn by turn. The repetition in the pictures above is how a fractal is drawn, not how it exists. A finished fractal edge is simply the set that stays the same under its moves. So the crease is proposed as a place where the fabric matches itself under these moves, wound tightest where energy is confined. It belongs to the fabric, the curvature side, as much as to motion. Whether those are two aspects of one thing is left open.

Three cautions keep this honest. First, the moves act on skies, the spheres of directions at each point, and a crease is a channel in the shape. That gap is smaller than it looks, because each sky is the shape's own pattern of connection at that point, and the time section places the creases there, not in ordinary space. Twistor theory makes a related move, relating spacetime points to families of light rays. It is precedent, not support. Second, sharing a set of moves is not being the same thing. Relativity's moves and the moves that draw these fractals are the same family, but that the crease follows them still needs a physical reason. Third, the crease is not the mass. The overturn is the turning within a knot. Whether what shapes the crease also sets a knot's grip is the question of one grip or two, and it stays open.

**What picks out the moves.** A fractal edge forms only from a fixed set of moves. Moves that vary smoothly just blur. So something must pick out the particular moves the crease matches itself under. Two candidates have come up. Confinement keeps turning a trapped thing back the same way. Closure keeps only the sets of moves that come back on themselves. Seen from the whole shape, these may be one thing: closure is what confinement looks like when it is not read as a process.

<figure id="fig-026" class="fractus-figure" aria-labelledby="fig-026-label">
<img src="assets/figures/v7/fig-026.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Fractal Edge" />
<figcaption><span id="fig-026-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 026</span>Fractal Edge</span> A contracting single map and the two-map Cantor construction give different limiting sets. These examples show the mathematics of iteration independently of any confinement mechanism.</figcaption>
</figure>

That answer has a trap in it. If the crease is the way it is because only what closes survives, the claim can explain anything after the fact, and so it explains nothing. The way out is that closure must rule things out. A set of Moebius moves has to pass strict tests to form a clean, discrete pattern, and most sets fail them. Closure is then a filter with definite answers. The question that does not dodge is whether the sets that pass line up with what is observed: three generations, eight gluons, the counts the catalog already holds. If they do, closure is doing work. If they do not, it was a dodge. The question is left open, with that test as how it would be decided. Appendix D, task 37, records it.

The honest boundary must be firm. Fractal creases are a picture, not yet a mathematics. What established science does supply, and it supplies more than one might expect, is a set of ingredients: rigorous definitions of fractional dimension, real theories in which the effective dimension of spacetime changes with scale, the standard machinery by which repeating a simple map generates fractional-dimensional structure, and one striking identity in which the mathematics of relativity turns out to belong to precisely the family of maps whose repetition is already known to produce fractals. Those ingredients are named properly in the appendices. What no one has done is assemble them into the chain this framework proposes. That chain is the conjecture, and it is the thing that would have to be built.

## Inward and outward, and the windfold of the strong force

The atomic shell picture invites a distinction worth stating plainly, because it marks exactly where this framework rhymes with established physics and where it departs.

In the established four-dimensional construction, the geometry is fixed. It does not grow as you climb the shells. Each shell is a richer set of vibration patterns drawn on the same sphere, so complexity increases outward, by adding overtones to a geometry of constant size.

This framework runs the same flavor of mathematics in the opposite direction: not more patterns on a fixed geometry, but the same pattern at deeper and deeper levels of one recursive structure, complexity increasing inward by windfold.

The shells grow more intricate going up, by adding overtones outward. The substrate grows more intricate going down, by windfold inward. Same self-similar character, opposite direction of travel. Naming that inversion is what keeps the analogy honest rather than loose.

Read this way, the object underneath the electron shells is a recursive four-dimensional harmonic structure. That is not a metaphor imported from outside. In the established construction the electron states really are the vibration patterns of a four-dimensional sphere. The round orbital is the fundamental, the most symmetric note. The lobed one is the first overtone. The cloverleaf ones are deeper overtones, more intricate and more easily disturbed, which is exactly why they fill later and why their electrons are the first ones shared or lost in chemistry. The outer overtones are the loosest.

**Strain as harmonic breakdown.** Electrons are not slow. In hydrogen an inner electron moves at roughly one percent of light speed, but in the innermost shells of a heavy element the speed climbs to somewhere between a half and four fifths of light speed. Established relativistic quantum mechanics predicts the resulting contraction precisely, but treats it as a mechanical correction. It says what happens without saying why the geometry distorts in that particular way, or whether the distortion connects to anything deeper.

This framework offers the deeper reading: the clean self-similar pattern holds only in the gentle regime, and under relativistic load the geometry itself strains and the pattern deforms. The counting rule does not stop applying. The underlying four-dimensional object is being bent. The same word, strain, does real work at the atomic scale here and at the cosmic scale elsewhere in this document, and the framework proposes they are the same phenomenon at different depths. Standard physics makes no such claim.

**Where the pattern frays, and where it briefly holds.** The periodic table does not simply stop. It frays. Adding protons increases electrical repulsion until it strains against the strong force, the inner electrons contract, outer shells overlap, half-lives shorten, and the atom becomes a briefly held configuration rather than a stable thing.

But the fraying is punctuated. The nucleus has its own shell structure, with certain special numbers of protons or neutrons at which a shell closes and the configuration briefly restabilizes. Nuclear physicists expect this to recur once more in a predicted island of stability among the superheavy elements.

In this framework those special numbers are points where a return condition is met and the configuration settles into a metastable equilibrium, holding briefly before the next layer of complexity loads it past its limit. The established name for them, shell closure, is kept, and it is a different use of the word from the protected closure defined earlier. The climb is therefore not smooth but spiral, a pattern that completes a shell, holds, strains, and completes the next until it can no longer hold at all.

**Two forces, one grammar.** The electron shells are governed by electromagnetism. The nuclear shells are governed by the strong force, an entirely different interaction, far stronger and far shorter in reach. Yet both produce shell structures that close at special numbers, and both are described by the same class of harmonic mathematics.

This framework reads that not as coincidence but as one grammar appearing at two depths: the four-dimensional harmonic organization is not a property of electromagnetism specifically, but of how stable configurations arrange themselves at any depth of the recursive geometry, whichever channel they ride.

The parallel extends to how they release energy. Atomic electronic and nuclear transitions can both emit light, though nuclear photons are commonly far more energetic. The electromagnetic messenger is shared. The binding is different: electrons bind electromagnetically, while nuclear structure depends on the residual interaction between nucleons, including the pion exchange described below. Neither a shared messenger nor shared angular-momentum rules alone establish a common fold.

Standard cosmic history does not treat these two forces as the closest pair. That distinction belongs to electromagnetism and the weak force, whose unification is confirmed. Electromagnetism and the strong force are more distant relatives whose unification remains conjectural. But they are the two that produce harmonic shell structure, and that shared behavior is the connection this framework draws.

**The windfold conjecture.** Now the sharp version of the question. Why does one force yield a tidy four-dimensional symmetry and the other does not?

The conjecture offered here: the strong force is the same channel system carried by windfold into a higher-dimensional, more tightly wound structure. The electron case is the unfolded, symmetry-clean version. The nuclear case is the deeper, symmetry-broken one. The reason nobody has found a tidy four-dimensional geometry for the nucleus would then be not that it is absent but that windfold carries it into higher dimensions where the symmetry is harder to see.

An established model organizes collective nuclear spectra using groups larger than the atom's rotation group. That gives the conjecture something concrete to compare with. Those groups describe effective collective modes; their size is not evidence for extra spatial dimensions or a fold. A prediction would have to recover a spectral feature that ordinary nuclear models do not already supply. Task 9a leaves that test open.

The energy scales carry a clue worth keeping separate from a proof. Atomic transitions commonly cost electron-volts; nuclear transitions can cost millions of electron-volts. That rough million-fold energy jump is the step from atom to nucleus. The structure inside a nucleon is a further level down. The framework asks whether windfold relates these levels; the size of the jump alone does not show it.

**Three levels, not two.** There are three levels here, not two. The atom is loosely bound. The nucleus is bound more tightly, but its nucleons move fairly slowly and binding changes their mass by only about one percent. Inside each nucleon, nearly all the mass comes from the confined strong-force dynamics itself. Where the windfold sits among these three is open. Appendix A, 'Atom, nucleus and nucleon,' gives representative energy, motion and mass scales.

<figure id="fig-027" class="fractus-figure" aria-labelledby="fig-027-label">
<img src="assets/figures/v7/fig-027.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Binding Scales" />
<figcaption><span id="fig-027-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 027</span>Binding Scales</span> Representative energies at the atomic, nuclear and nucleon levels. The three labels refer to distinct physical quantities.</figcaption>
</figure>

[Compare valence quarks, dressed constituents and two nucleons](qcd/review.html#matter)

The shell-windfold conjecture concerns the nucleus. The cinch-fraction idea concerns the mass built inside a nucleon. They stay as separate open questions, with a third question alongside them: how the levels connect. A large mass carried into the nucleus by each nucleon does not by itself explain the nuclear shell structure.

**The weave between nucleons.** The nucleus is held together by something that reaches out from each nucleon without anything colored escaping. At longer range, standard physics describes this force through pion exchange, involving the lightest ripple of the medium that grips the quarks. This document reads it as the weave: the nucleon's own confined structure showing past its edge, tying its neighbors to it. The force is still the force. The proposal is only about what it physically is. Appendix A, 'The weave and the nuclear force,' separates that interpretation from the established description.

Whether the weave between nucleons is a crease extending outward, a record left by one, or something else is open. This may help distinguish the descriptions of the crease in task 33. No new names are assigned to the three levels, because naming an answer before finding it would close the question too soon.

**The honest boundary.** Established: most nucleon mass arises from confined QCD dynamics; nuclear binding removes a small fraction of the combined nucleon mass; atomic and nuclear spectra show shell structure; and the longer-range force between nucleons involves pion exchange. Conjecture: that the nuclear shell structure is related to the atomic symmetry by windfold, that the cinch fraction tracks windfold, and that the weave is a physical trace of deeper confined order. Where the windfold sits and how these levels connect remain to be found.

**An open question, recorded.** The electron energy ladder is analytically clean, its gaps following a simple formula to extraordinary precision. Nuclear spectroscopy maps many levels, with completeness and precision varying by nucleus. There is no single hydrogen-like formula for all those spectra. The two ladders therefore cannot be laid over each other to find a constant ratio.

The unsolved problem is whether the atomic and nuclear ladders can be related by a physical transformation that deserves the name windfold. Their shared selection rules constrain that question but do not answer it. A useful transformation would have to predict something beyond a fitted rescaling or an existing symmetry model. Whether such a relationship exists remains open.

## Bonding, and the edges of the pattern

Fock’s sphere gave me a way to see the symmetry of one electron bound to one nucleus. Bring a second nucleus close. Can I still describe the electron by a pattern around either center alone? A molecular orbital can extend across both. I’d like to know how far the picture of two harmonics settling into one shared pattern can take us.

<figure id="fig-028" class="fractus-figure" aria-labelledby="fig-028-label">
<img src="assets/figures/v7/fig-028.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Two Centers" />
<figcaption><span id="fig-028-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 028</span>Two Centers</span> Equipotential contours in a plane around one source and around two equal sources. The two-center field visibly breaks the circular symmetry of the one-center slice.</figcaption>
</figure>

A stable molecule is then a configuration where the combined pattern completes cleanly across the two centers, and a non-bonding arrangement is one where it cannot. This casts bonding in the same shell language used for the nuclear numbers, a gentle version of the same condition. Standard chemistry computes bond energies accurately but does not explain, in a deep geometric sense, why sharing lowers the energy. The completion reading offers a candidate answer: sharing completes a pattern that neither atom could complete alone.

Read this way, bonding and screening and the ignition of fusion may be one phenomenon at three intensities, the progressive deformation of the same structure. Gentle deformation is a chemical bond. Stronger deformation is screening, the reshaping of the electron cloud that changes how closely two nuclei can approach. Extreme deformation is the regime where the structure is strained so far that the nuclei it held apart are permitted to meet. One continuous parameter rather than three separate stories.

A point of precision belongs here. A second nucleus breaks the full hidden symmetry of the ideal one-center atom. Yet the simplest two-center system keeps an extra conserved quantity. There is surviving order to follow, even though the original symmetry is reduced. Appendix A, 'The surviving two-center integral,' states how that quantity connects the limiting cases.

The reconciliation with the windfold language is the same move made for the nucleus. A broken-symmetry system is described cleanly again not by dropping to a lower dimension but by embedding it in a larger structure, one big enough to hold both centers and the deformation between them. Lower symmetry, larger embedding. The two statements are not in tension, and together they are the proposed windfold.

The familiar one-center descriptions reappear when the nuclei coincide or are taken far apart. The bond lies between those limits, where the surviving two-center quantity still supplies order. Chemical correlation diagrams track connections between states as separation changes. Reading this deformation as a windfold is the framework's proposal, rather than an implication of the diagrams alone.

The different bond types then read as completion at different numbers of centers. The cleanest case is two comparable atoms whose patterns merge into one that completes symmetrically across both. The opposite case is two independent patterns that never merged, where one atom simply takes the electron so each completes its own shell and afterward they are held by plain charge attraction. The striking case is metal, where the outer patterns complete on no single atom or pair at all but spread across the entire lattice, a shared set of modes spanning the whole crystal. Fainter contacts between molecules are not completions at all but patterns leaning gently on one another.

The same completion resolves at one center, at two, and at the scale of an entire crystal, which is itself a self-similar statement. The exotic hadrons described later in this document pose the identical question one depth down, whether a bound state completes at one center or two, and that parallel is drawn there.

Energy makes the picture concrete. A completed shared pattern sits in an energy valley. The completion and the valley are two different facts, the first about the pattern and the second about its persistence, and they are easy to run together under one word. When two patterns find a shared completion, the combined arrangement sits lower in energy than two atoms failing to complete around each other, and the difference is released as the bond energy, exactly what must be paid back to break it. Bonding is downhill. Breaking is climbing back out. The depth of the valley marks the regime: shallow valleys are chemistry, gentle and reversible. Loading energy into a shared lattice-wide pattern is screening, straining the pattern and storing potential. Dumping in enough energy strains the pattern so far past its completion that the configuration reorganizes at the nuclear scale and releases the vastly larger nuclear energy. One ledger, wildly different depths.

The caveat here must be firmer than elsewhere. Bonding as completion is a clean conceptual extension. The fusion end of the continuum, however, touches contested experimental territory. Hot fusion is settled physics, but there the electrons are stripped away entirely and screening is a correction rather than the mechanism. Low-energy, lattice-based, screening-assisted fusion is new and disputed science. Some of it is peer-reviewed while the broader interpretation is not established, and the researchers themselves describe the results as strange and not fully understood. This extension is therefore recorded as a speculative bridge and explicitly not as support for the framework. Nothing here should be read as endorsing a particular account of what happens in those experiments. Its only value is that the extremes, where behavior turns strange, mark the edges of the pattern, and the edges are where the reach and the limits of the recursive picture would become visible.

## The carriers, and the three stories usually told as one

The established facts first, with the framework's reading marked after.

<figure id="fig-029" class="fractus-figure" aria-labelledby="fig-029-label">
<img src="assets/figures/v7/fig-029.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Three Mechanisms" />
<figcaption><span id="fig-029-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 029</span>Three Mechanisms</span> The photon, gluon, and weak carriers play distinct roles. The Higgs is shown separately as a scalar excitation.</figcaption>
</figure>

Established: the force carriers are the photon, the gluon, the W, and the Z. The photon carries electromagnetism over unlimited range. The eight gluons carry color themselves and interact with one another. That self-interaction is an essential part of QCD. How confinement emerges from the dynamics is a deeper question. The W and Z carry the weak force and are heavy, the W about eighty-six times the mass of a proton and the Z about ninety-seven, which is exactly why the weak force reaches only a very short distance.

The W is the distinctive one. It changes one kind of particle into another. It mediates charged-current transitions, such as neutron beta decay and the dominant leptonic and hadronic tau decay modes. At those energies the exchange is virtual. A W produced on shell can itself decay, with a different set of branching fractions. The Z is its electrically neutral cousin, mediating weak interactions that leave identity unchanged.

One clarification that is easy to get wrong: the gluon is a force carrier in exactly the same family as the photon, the W, and the Z. It is not a matter particle.

**Three mechanisms, kept apart.** The phrase "the bosons and the Higgs" blurs three different things, and keeping them separate matters for everything that follows.

The first is that the force carriers exist because of symmetry, as the opening section described. They are what the geometry must contain for its internal orientation to be free at every point. Pure symmetry forbids them any mass.

The second is that the Higgs vacuum breaks one of those symmetries. The weak carriers are heavy, and symmetry alone forbids that. The resolution is a vacuum that holds a nonzero resting value, the way a magnet keeps a preferred direction with no outside field applied. That resting value picks a direction in the internal space, and the symmetry that would have rotated it is no longer a symmetry of the ground state. It remains a symmetry of the equations. It is broken only in the vacuum. When that happens, three of the four electroweak carriers absorb three of the four components of the Higgs field and become heavy. The fourth component is the Higgs particle. The photon is the one combination the resting value leaves untouched, which is why it stays massless. This is the established example of exactly the move this document calls the first lean: symmetric equations whose lowest-energy state is not symmetric.

The third is that fermion mass enters through couplings to the Higgs field, which after symmetry breaking couple the chiral components. This is not an alternating population clock. The framework reads the measured fermion masses as phase rates and asks whether a physical hidden overturn underlies them. There is one measured coupling for each massive Dirac fermion in that construction, but the framework has not derived their values.

There is a fourth story, for quarks only, and the Higgs does not tell it. The strong force builds a grip of its own out of its own vacuum. At low momentum that grip changes how the light quarks move far more than their Higgs share does. It is described in the overturn section.

**The W and Z, left open.** The W and Z are different from the other carriers in a way worth naming, and this document leaves their depth mechanism open for now. Every matter particle has partners in all three generations. The W and the Z do not come in generations at all. There is one of each. So if generations are depths, the carriers live on a different axis entirely. Whether the W and Z masses come from a windfold of their own, or from something closer to the standard account of absorbing the vacuum's resting value, is pinned as open. The question of how a carrier that carries no generation can set the mass of knots that do is part of what the overturn exploration is for.

::: {.section .draft-insert aria-labelledby="z-hinge-insert"}
#### What would make the Z a hinge? {#z-hinge-insert}

Draw the Z on the centerline of a family diagram and the picture shows a neutral carrier shared across the families. The centerline comes from the layout. In the electroweak theory the Z is a neutral partner of the W, with generation-independent couplings for fermions of the same electroweak charges and chirality at tree level. The proposed Fractus hinge would need a separate prediction, for example a derived relation between carrier masses or a specified correction to a Z partial width. The invisible width already limits extra light neutrinos with ordinary couplings. [LEP electroweak measurements](https://arxiv.org/abs/hep-ex/0509008) · [Z hinge analysis](evidence/z-manifold.html)

The heavier Z′ in a left-right model offers a different test. In specified triplet and doublet benchmarks its mass relative to the right-handed W depends on how the right-handed symmetry is broken and on the couplings at that scale. The ratio bears on the field representation. A Majorana mass can arise in either representation by different operators. [Appendix J · Assumptions and branch tests](#mirror-branch-evidence)
:::

**The W at the boundary.** In this framework the gluon is read as the tide made visible where it is trapped along a tight crease. The W is the carrier involved when a matter pattern changes type through a charged weak interaction. The author asks whether these changes mark boundaries between recursive structures. The carrier is not itself the conduit: conduit remains the word for a crease. The CKM matrix specifies the measured quark-sector couplings that such a reading must recover.

That boundary-crossing role, one self-similar structure passing into another, remains the most promising thread in this section, with the tau's dual decay as the anchoring established example. Appendix D, task 12, sets out that work.

<figure id="atlas-w-decay" class="fractus-figure">
<a href="decay.html#cutaway"><img src="assets/tau-inset.png" loading="lazy" decoding="async" width="1566" height="884" alt="Mirrored tau decay diagrams, each branching into a hadronic route, a muon route and an electron route" /></a>
<figcaption>The inset uses the archived inclusive shares of about 64.8% hadronic, 17.4% muonic and 17.8% electronic. Every branch carries a tau-flavor neutrino or antineutrino. Each leptonic branch also carries the light lepton’s neutral partner. The channel shares are inputs. The curls and placement illustrate the proposed Fractus geometry. <a href="decay.html#schematic">Follow the parent W in the decay schematic</a> · <a href="decay.html#cutaway">Compare the diagram with the 3D cutaway</a> · <a href="decay.html#weak">Trace W exchange in ordinary matter</a></figcaption>
</figure>

**The Higgs, reframed.** The overturn section takes up this work. It reads the Higgs boson as the resting state ringing and the Higgs coupling as a kind of grip. Whether the measured couplings are the rates of a physical overturn remains the interpretation. What remains is the bridge between the established statement that the Higgs gives the fundamental particles mass and the framework's conjecture that a hidden overturn lies beneath the mass-related phase, and it is still recorded as a task rather than a claim.

## The quark ladder and the zoo

Established facts first, framework reading marked after.

There are six quarks in three generations, echoing the three lepton generations. Up and down are the light, stable pair that build protons and neutrons and all ordinary matter. Charm and strange are a heavier repeat. Top and bottom are heavier still. The charge pattern repeats exactly across the three generations. Only the mass changes. Quarks bind in two main ways: three of them make a baryon, such as a proton or neutron, and a quark paired with an antiquark makes a meson.

Which of the heavy ones actually bind is the interesting part. The strange quark binds readily into a family of heavier cousins of the proton, which live a fraction of a nanosecond, long enough to fly a measurable distance through a detector. Charm and bottom bind too, giving their own families of particles, the bottom ones living about a picosecond.

[Compare hadron masses, lifetimes and decay widths](qcd/review.html#spectrum)

The exception is the top quark. It falls apart in roughly ten to the minus twenty-five seconds, far faster than the strong force can even dress it, so it never forms a bound particle of any kind. It exists only as a fleeting bare quark. Its coupling to the Higgs is close to one, the only one of the twelve that is of natural size, which in this document's language makes the top the one knot whose grip is not suppressed at all.

**How the strong grip fades.** The Higgs coupling gives a light quark a small mass. The strong force changes how that quark moves. At low momentum the change is large, and at high momentum it fades. Models of hadrons capture some of that effect by treating a light quark as if it carried a mass of roughly three hundred million electron-volts. That number belongs to the model. The mass of the whole hadron includes the energy of the fields and their interactions.

<figure id="fig-030" class="fractus-figure" aria-labelledby="fig-030-label">
<img src="assets/figures/v7/fig-030.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Quark Dressing" />
<figcaption><span id="fig-030-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 030</span>Quark Dressing</span> Light-quark mass functions from the private run-2 MT and QC rainbow calculations. These are model curves under the documented PDG-anchored convention.</figcaption>
</figure>

The effect matters most for the light quarks. For the heavier quarks the Higgs share already dominates, and the top quark decays before the strong force can act on it at all.

No lepton shows a change of this size. The electron's mass shifts only slightly across accessible scales. And since a quark is never free, the phase rhythm that counts is the whole hadron's, binding included.

**Two ladders roughly in step.** Lay the down-type quarks beside the charged leptons and they climb roughly together. The down quark sits at about five MeV beside the electron at half an MeV. The strange sits at about ninety-five beside the muon at 106. The bottom sits at about 4.2 GeV beside the tau at 1.78. The up-type ladder is steeper, and the top is the outlier.

Some unification models make a sharper claim. At the unification scale they set the bottom equal to the tau, the strange to a third of the muon, and the down to three times the electron. The factor of three comes from color. The color force lifts quark masses relative to lepton masses as energy falls, which is how bottom and tau can match at high energy and differ here. The fit is rough, and it is model-building, not a law.

**The framework's reading.** The quarks are a second recursive ladder running parallel to the leptons, the same three-generation structure at increasing depths, but living in the confined, folded nuclear topology rather than the open one.

Two rhymes across the two ladders are worth holding.

First, at the deepest level, binding fails in both families. The tau is too deep to form an atom. The top is too deep to form a hadron. Binding fails at maximum depth in both, exactly as this framework would predict. In this document's vocabulary that is a failure of persistence, not of protected identity. The top keeps its charge. It simply decays before anything can hold it.

Second, and this is the finer detail, the failure is not a clean cutoff. There is an asymmetry inside the last generation. The bottom quark is a pattern at a deep level that still just barely binds. Its partner the top is one depth past that, where binding fails entirely.

**Thin and rich.** I used to hurry past the lepton side of this comparison. I was counting the ingredients and missing what they could do together.

[Positronium](#light-atom) has two very different ways of inhabiting its lowest orbital. Move up a rung and we can measure [the transition between its first two S levels](https://doi.org/10.1103/PhysRevA.48.192). Put two electrons and two positrons together and there is even a molecule, [dipositronium, produced by Cassidy and Mills](https://www.nature.com/articles/nature06094). That's a good deal of physics to hide in the word “pair.”

There is a more revealing comparison. Supply about 6.8 electron-volts to ground-state positronium and you can separate the two charges. Pull a heavy quark and antiquark far enough apart in ordinary QCD and the color field can make another pair. You can end up holding two color-neutral hadrons. The spectra, thresholds and lifetimes give us something to compare.

Confinement is essential to the second story. Interpreting it as folded geometry is a further question.

**Heavy quarkonium, the strong-force atom.** The gluons do not care which quark they are binding. They see only color charge. So the glue holding a heavy quark to its antiquark is the same narrow string and the same confinement as in an ordinary proton. Same conduit, heavier occupants.

Heavy quark-antiquark pairs move slowly and behave almost like a strong-force version of the hydrogen atom. Their energy levels are measured in fine detail and are fit by a potential that is measured, not assumed. At short distance it falls off like the electrical force. At large distance it rises in a straight line, which is the string again, the strong force switching from spreading to confining as depth changes. Studying these levels is one of the cleanest windows anyone has onto the actual shape of the confining string, which is to say onto the crease itself.

**The exotic frontier.** Particles that cannot be three quarks or a quark-antiquark pair are now established. The modern search for them began in 2003, with a state whose nature is still debated. Five-quark states were confirmed in 2015 and resolved into several narrow states in 2019. A doubly charmed four-quark state with a lifetime long enough to be striking was found in 2021. A candidate made of four charm quarks was seen in 2020.

What these states are is not settled, and here the catalog hands this framework a question it already asked in another section. One view holds the exotics are compact objects, four or five quarks bound in a single bag. Another holds they are molecules, two ordinary hadrons loosely bound the way two atoms bind. A third holds that some are the binding field itself carrying structure, a hybrid in which the gluons contribute their own excitation. What would settle it is the pattern of masses and decay widths across a full family, and that family is still being filled in.

That is the bonding section's question one depth down. Does a bound state complete at one center or at two? The compact bag is completion at one center. The molecule is two completions leaning on each other. In this framework's language the parallel is exact, and it means the chemistry section and the exotic section are describing the same condition at two depths.

**The glueball as the hinge case.** The strong field is expected to form bound objects of its own. One candidate, X(2370), now has substantial evidence behind it, but its composition remains disputed. It gives the framework an important comparison, with the identification still open. Appendix A separates this candidate from the scalar states predicted in a theory with no quarks.

<figure id="fig-031" class="fractus-figure" aria-labelledby="fig-031-label">
<img src="assets/figures/v7/fig-031.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Hadron Families" />
<figcaption><span id="fig-031-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 031</span>Hadron Families</span> Schematic constituent categories for hadrons. Exotic assignments and gluonic candidates carry their own experimental and interpretation questions.</figcaption>
</figure>

In a pure-glue theory, that would be mass from cinch alone, and two readings are open. In the first, a glueball is cinch with no knot: held winding energy, no protected count, no overturn. If so, mass can exist without a knot, and the overturn reading of mass holds only for matter knots. In the second, a glueball is a knot made of crease, cinch that has closed on itself. Faddeev and Niemi studied stable knots in a field. Later, with Wiedner, they explored whether a glueball could be a closed tube of gluonic flux. The identification is conjectural. If so, knot and cinch are one thing at different tightness, which would support the one-grip leaning.

Real glueball candidates are expected to decay quickly into ordinary hadrons, which weighs against the second reading in its strict form. One established caution keeps that from settling it. In a world of pure glue with no quarks, the lightest glueball would be completely stable, because there would be nothing lighter for it to fall into. Its stability there would come from having nothing below it, not from protection. In full QCD, mixing and lighter hadronic final states change the decay possibilities; a heavier glueball can also have gluonic decay channels in the pure-gauge theory.

The glueball bears on the electron too. If a glueball is all cinch and the electron is all knot, and the two are one mechanism, the electron's overturn would have to be a very shallow cinch. The electron looks point-like down to about a billionth of a billionth of a meter, so any such cinch would have to hide below that scale. A glueball identification alone would not show whether some cycle is present inside it or absent.

[Compare pure-gauge glueball masses and experimental candidates](qcd-boundry/review.html#glueballs)

These states are almost entirely products of high-energy collisions at the largest accelerators. The collision energy does two jobs: it materializes the heavy quarks out of pure energy, and then the strong force assembles them into fleeting states that fall apart almost at once. Experimenters rarely see the particle at all. They reconstruct it from its debris, as a statistical bump in the wreckage.

This fits the framework's recurring through-line that configurations at deeper levels cost more energy to reach. The everyday unfolded shapes are cheap and stable. The deep folded tangles are expensive and fleeting.

There is an image worth developing here. A squishy elastic shape struck so hard that its outer walls and inner nooks can be briefly inferred from how the energy bounces back, rather than being seen directly. The high energy is the relativistic strain, and the strain is what ties the folded nature of these states together.

## Tension and response: the dark sector

Two of the largest unknowns in cosmology are dark energy and dark matter. In this framework they are conjectured to come from a common property of the substrate.

Dark energy behaves as the resting tension of the shape. Think of a stretched drumhead, or a folded sheet of metal that never fully relaxes. Even at rest it holds a tension, a stored push built into the material itself. Spread that across all of space and it pushes outward everywhere at once, which is what we see the universe doing as its expansion speeds up. Recent large-scale surveys have hinted that dark energy may not be constant but may change over cosmic time. If that hint holds up, it would correspond here to the substrate's resting tension varying along cosmic history. The framework would then have to calculate the direction, size, and shape of that variation rather than simply assuming that settling means weakening.

**Shape memory.** A sharper image than the drumhead is a shape-memory alloy, a metal that returns to a set shape after it has been bent. The substrate may hold something similar: a preferred natural state it is drawn toward. Whether it is still easing toward that state, or has settled into a held tension short of it, is open. A settled tension could look like a constant push. Ongoing easing could make the push change over cosmic time, and the direction of that change needs a law this document does not yet have. Appendix A states what an account of density and pressure would need to supply.

The idea has a precedent. Bucher and Spergel modeled a cosmic component as an elastic solid whose tension is comparable to its energy density. In general relativity, sufficiently negative pressure can make expansion accelerate. That does not mean any stretched medium does the job. The next step is to specify the substrate's density and pressure and test its expansion history and perturbations. The clumping mode needed for dark matter has to be recovered separately.

Dark matter is harder, and here the framework has to set aside a tempting reading.

Dark matter cannot be merely the geometry's instantaneous response to visible matter. To satisfy what we know about the early universe, the substrate must have an independent mode of its own: something that clumps on its own before the first light escaped, that shapes the gravitational wells galaxies later fall into, and that barely resists compression at all. Whatever that mode is, it has to behave in practice like a cold, collisionless component. Naming it geometric does not exempt it from that requirement.

**A speculative reading, recorded as such.** The word instantaneous leaves one door open. Dark matter could begin as the substrate's response to concentrated energy in the early universe, not only mass but energy of any kind, since gravity answers to both. Under that load the substrate would develop disturbances that wind into curled, inward dimensions, where they cannot interact the way ordinary matter does and still carry weight. Once wound, the disturbance would persist and act as a source in its own right. It would be born as a reaction and live on as a cause. That would let it clump first and leave hot gas behind in colliding clusters, which a response that only tracks present matter could not do. This is speculation, and it is not developed here.

<figure id="fig-032" class="fractus-figure" aria-labelledby="fig-032-label">
<img src="assets/figures/v7/fig-032.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Dark Response" />
<figcaption><span id="fig-032-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 032</span>Dark Response</span> An artistic comparison of a response near a concentrated source and a more diffuse geometry. Both are Fractus hypotheses rather than inferred mass distributions.</figcaption>
</figure>

**An unanchored knot as a candidate.** The first lean section left a gap open: in the standard seesaw nothing sits between the visible neutrino and its enormously heavy hidden partner. If something does sit in that gap, it may be exactly what the dark sector needs, and the idea is mainstream rather than fringe.

A sterile neutrino, a right-chiral partner that mixes only faintly with the ordinary ones, is unstable if it is heavy. At the seesaw scale it would decay in a fraction of a second after the Big Bang, and leptogenesis requires that it does. But a lighter one, in the range of a few thousand electron-volts, is a different story. Its mixing can be so faint that its lifetime exceeds the age of the universe. It would still decay, very slowly, into an ordinary neutrino plus a photon, which gives it a specific X-ray signature. It interacts through nothing else. No charge, no color, no ordinary weak force. It would pass through every detector ever built as if it were not there.

A knot like that is a serious dark matter candidate. It clumps cold enough, it is collisionless, and it anchors to nothing. Cosmology sets a floor on its mass, because anything lighter than a few thousand electron-volts moves too fast and smears out the small galaxies we observe. X-ray searches set a ceiling on how strongly it can mix. A window remains between the two. A claimed X-ray line in galaxy clusters, reported around 2014, sits inside that window and is still disputed.

In this framework's language this is the cleanest version of the dark sector yet proposed: the unbranched knot, so loosely anchored it grips nothing, filling the space between galaxies. It would come out of the neutrino argument rather than being added by hand. It is recorded as an unknown. It has not been found, the window is narrowing, and whether it would account for all of the dark matter or only part is open.

**The acceleration scale.** The framework aims at a striking coincidence. There is a particular acceleration scale below which galaxy rotation stops matching Newtonian expectation, and there is a completely separate acceleration scale associated with the expansion of the universe as a whole. These two numbers have no business being related, and they come out close to each other. It is as if the deep ocean and the upper atmosphere happened to share a pressure.

In this picture the galactic and cosmic acceleration scales might be readings of one substrate property. To make a prediction, the framework must select a definite cosmic quantity, derive the relation and fix its coefficient independently. A law tied to the changing expansion rate differs from one tied to a constant cosmic background. Neither is selected here; any redshift dependence has to follow from the chosen law, not the analogy.

One further honesty. There is a notorious problem here, often called the worst prediction in physics. When you add up the energy that empty space should contain according to our best theory of the small, the answer comes out larger than what we measure by a factor with more than a hundred zeros after it. Something is clearly being counted that nature does not count. Saying the calculation adds up the wrong scale points in a direction, but it does not solve anything. The framework would eventually have to explain what actually removes the fine contributions, and why a small residual tension survives.

## A place to test the idea

A picture earns respect by exposing itself to falsification. The sharpest astrophysical test available is a collision between galaxy clusters.

When two clusters collide, the hot gas, which makes up most of the ordinary matter, slams together and lags behind, while anything collisionless sails straight through with the galaxies. Gravitational lensing then shows where the mass actually is. In the famous cases, the mass has gone through with the galaxies, not stayed with the gas. That is the strongest evidence that dark matter is a collisionless component.

<figure id="fig-033" class="fractus-figure" aria-labelledby="fig-033-label">
<img src="assets/figures/v7/fig-033.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Cluster Offset" />
<figcaption><span id="fig-033-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 033</span>Cluster Offset</span> A schematic cluster merger. The X-ray gas lags closer to the collision region while the galaxies and lensing mass pass through. Positions are illustrative. Source: Chandra Bullet Cluster overview. <a href="https://www.chandra.harvard.edu/graphics/resources/handouts/lithos/bullet_lithos.pdf">Chandra overview</a>.</figcaption>
</figure>

The merger test applies to a candidate that already behaves as an independently clumping, nearly collisionless component. A persistent substrate disturbance and a long-lived sterile neutrino are two proposals for supplying such a component. In that regime the gravitating component would pass through with the galaxies while the gas lags. Contested and anomalous cases in the literature remain contested observations, and this framework declines to build custom machinery to explain them.

Declining to build on a contested case is not the same as closing it. Some reconstructions of Abell 520 infer a central concentration of mass near the stalled gas with little galaxy light; others do not establish that excess. Its existence and interpretation remain disputed. It is a complicated merger, so line-of-sight structure and reconstruction uncertainty matter. The framework records a question about multi-group mergers without predicting a different response to them.

Either candidate must reproduce the observed offsets consistently as a collisionless component. At this level it must behave almost exactly like standard cold dark matter. The framework's novelty would lie in deriving that behavior from the geometry and connecting it to the vacuum tension, not in predicting some dramatically different collision.

## The oldest light, and the question of a beginning

The faint glow left over from the early universe is the most severe constraint any cosmological model faces, because its pattern of hot and cold spots has been measured to extraordinary precision and encodes the whole content of the early universe.

In this framework the ordinary matter and light supply the sound waves visible in that pattern, while the substrate supplies the additional cold clumping mode that establishes and deepens the gravitational wells. A highly connected substrate might well support wave modes of its own. But reproducing the observed pattern requires deriving the full coupled behavior of both components, and matching the measured ratio of dark matter to ordinary matter, which is about five and a half to one, along with the positions and relative heights of the peaks. That is a hard quantitative bar and it has not been cleared.

<figure id="fig-034" class="fractus-figure" aria-labelledby="fig-034-label">
<img src="assets/figures/v7/fig-034.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Acoustic Peaks" />
<figcaption><span id="fig-034-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 034</span>Acoustic Peaks</span> Planck 2018 binned temperature power measurements with supplied per-bin uncertainties, via NASA LAMBDA. The peak locations and relative heights constrain any proposed cosmological model. <a href="https://lambda.gsfc.nasa.gov/education/lambda_graphics/more/tt_spectrum_source.html">NASA LAMBDA data source</a>.</figcaption>
</figure>

Then the oldest question. If the grammar is recursive, where does the universe begin?

The honest answer is that you cannot put your finger on it. If the proposed substrate keeps recurring without a smallest scale, its recursion can extend beyond the particular levels that sustain a particle. Whether recursion has a cutoff and why a given family has a finite ladder are separate questions. Follow it down and you find only finer folds, and finer again.

But infinite recursive depth does not automatically abolish a beginning. There are real technical questions about whether such a geometry can be extended indefinitely into the past, and this framework does not answer them. The Big Bang may simply mark a horizon of legibility, the boundary beyond which ordinary spacetime language stops being an adequate description, rather than proving either an absolute beginning or an eternal past.

This is the point where the picture shades into open questions, and it is left as one rather than resolved.

------------------------------------------------------------------------

To state it once more, plainly.

This is a thought experiment. It proposes a geometry, not a finished physics. Its whole burden is to eventually produce at least one correct number without disturbing the things we already know, above all the exact constancy of the speed of light.

What it offers today is a single organizing image. The physics we see is one way of building, read at many depths, echoing without repeating. Beneath all of it the substrate is never still. Between one depth and the next there may be a windfold, and along a windfold a crease, with the weave naming the connective whole. Some patterns close, and their identity cannot be undone under the allowed changes. A pattern can come back on itself in more than one way, and the ways may be what we read as particle properties. The neutrino may be the one place where a particle and its mirror still fit together, and charge may be the signed label that holds that seam open everywhere else. Mass gives a pattern a phase rhythm. Fractus asks whether that rhythm has a physical turning beneath it. Its calibrated count follows proper time; what makes it turn remains open. Light gives the shape its connections, and mass gives it its scale. Time and distance are both counts, compared where strands meet.

The depth was always there, folded and waiting, and every gamma ray is a question asked of it.

<figure id="fig-035" class="fractus-figure" aria-labelledby="fig-035-label">
<img src="assets/figures/v7/fig-035.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Further Inward" />
<figcaption><span id="fig-035-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 035</span>Further Inward</span> Conceptual closing artwork. Nested structure continues beyond the visible detail. Geometrical depth by itself gives no chronology of the universe.</figcaption>
</figure>

------------------------------------------------------------------------

# Part II: Technical appendices

Appendix A translates the plain language back into the correct scientific terminology, section by section, so that a reader who wants to check the claims or follow them further knows exactly what to search for. Appendix B gives the framework's own vocabulary alongside the established terms. Appendix C holds the failure conditions, Appendix D the research program, Appendix E the source literature. Appendix F carries one conjecture held apart from the main argument. Appendix G is the full particle catalog in table form, with a symmetry inventory. Appendix H holds side notes and open threads that do not yet have a home in the body. Appendix I holds worked checks on the continuous-shape proposal. Appendix J asks whether one background can fix the heavy neutrino's mass, the open question of task 47, and records the routes tried so far. [Appendix K](#appendix-k-flavor-wall) records conditional flavor-wall mass, mixing and weak-current checks. [Appendix L](#light-notes) follows the experiments with light and the tests that failed.

## Appendix A: The technical names behind the plain language

Each entry gives a phrase reference, then the established scientific name. Quotation marks identify wording that matches the main text exactly. Italics without quotation marks identify a paraphrase. Nothing in the body had to carry notation.

**On the shape itself.**

*The same way of building, working at every scale* is structural self-similarity, as distinct from exact self-similarity. [Steven Carlip](https://arxiv.org/abs/1705.05417) reviews hints from several approaches to quantum gravity that an effective dimension can approach two at very short distances. The definition of dimension matters. Whether physical spacetime behaves this way is open, as is any connection to folding. Calcagni's multifractional spacetimes build field theory on a dimension that varies with scale. Wilson's renormalization group is the mathematics of one set of rules flowing across scales.

*A fluid, flowing topology rather than a grid of quantized cells* is the continuous substrate proposed here. A return condition can restrict the available modes of a continuous system. For instance, the ends of a stretched string restrict its standing wavelengths. A classical string still permits a continuous range of amplitudes. Getting a list of allowed patterns leaves us with the question of why energy is exchanged in quanta.

*"The weave"* and *"the channels"* correspond to the connective structure represented in standard calculations by propagators. A propagator is a mathematical object, not evidence for a material fabric. Between nucleons the longer-range force is described by pion exchange; the framework's physical reading is given in 'The weave and the nuclear force' below. *A knot tied in the shape* denotes a proposed topologically protected localized configuration, or topological soliton.

*The finest, most energetic depths* is the ultraviolet regime. *The broadest collective behavior* is the infrared regime. *The surface light rides on* is an emergent, symmetry-protected null propagation sector. *The resting tension of the shape* is the vacuum energy of the ground state. *How the shape resists being loaded* is called Stiffness in this framework and is identified with an inverse compliance in a linear response relation, connected to entanglement susceptibility, to induced gravity, and to the quantum Fisher information metric.

**On closure, persistence, and the new vocabulary.**

*"The tide"* has no established counterpart. It is the framework's name for an intrinsic, never-static dynamics of the substrate. The iterated map of the fold section is read as a picture of it.

*A whole-number count that cannot be smoothly undone* is a topological invariant, also called a topological charge. The standard candidates are the winding number, for a field whose values lie on a circle, the degree of a map, for point-like configurations, and the Hopf invariant, for fields whose values lie on a sphere in three-dimensional space. The Hopf invariant equals the linking number of the field's preimage curves, which is why the main text says the count can show up as linked lines. None of these is yet assigned to the substrate. The choice depends on the field space and boundary conditions, which are not yet specified.

*An orientation at every point* is an order-parameter field. *Arrow-like* means its values lie on a sphere, so reversing a value gives a different state, as with magnetic spins. *A plain axis with no head and no tail* means its values lie on the real projective plane, as with the molecules of a nematic liquid crystal. The two choices allow different protected structures. Arrow-like fields have no protected line defects in three dimensions but allow signed point charges and knotted textures. Axis-like fields allow line defects protected only in pairs, around which the field returns flipped, and lose the sign of point charges. The arrow space covers the axis space twice.

*"Returning on itself is not enough"* refers to the established fact that a bound quantum system with a discrete spectrum evolves as a sum of stationary states, each returning identically up to a phase. *The return condition* is the framework's name for a quantization condition, such as the single-valuedness of a wavefunction around a closed path. *"More than one way to return"* proposes that distinct solutions meeting the same quantization condition can differ in properties such as the sign of an effective mass coefficient. Appendix I.3 gives a periodic example in which one return condition admits both equal and opposite signs, and shows that a definite sign follows when the local coefficient keeps one sign. *"A neutral particle with a distinct antiparticle"* includes the neutron and a Dirac neutrino. Electric neutrality permits a Majorana mass but does not imply self-conjugacy.

*"Derrick's theorem"* (1964) shows that in a broad class of scalar field theories in three or more space dimensions, no static, finite-energy localized solution is stable against rescaling. *A second ingredient that resists shrinking* is the higher-derivative term introduced by Skyrme and used in the Faddeev-Niemi model, which balances against the gradient energy to fix a size.

*Metastable equilibrium* is the standard term for a state at a local minimum of energy, stable against small disturbances, from which escape is possible over or through a barrier.

*Kelvin's knotted vortex rings* is the vortex atom theory of William Thomson, Lord Kelvin (1867). *How tangled the swirling lines are is conserved* is the conservation of fluid helicity in an ideal fluid, interpreted topologically by Moffatt (1969) as a measure of the linking of vortex lines. It is broken by viscosity and reconnection.

*Stable because nothing lies below it* is kinematic stability, the absence of a lighter state with the same conserved quantum numbers. *Stable because its identity is protected* is topological stability.

*"The cinch"* has no single established name. Its established content is the energy stored in a confining gluon field, which in the flux-tube picture is the string tension times the tube's length. *"The harness"* is a bound state, such as an atom.

*The Z invisible width measures the effective number of ordinarily coupled light neutrino species.* The result at LEP is close to three. The interpretation uses the Standard Model coupling and phase space for a light neutrino species. [Combined LEP electroweak measurements](https://arxiv.org/abs/hep-ex/0509008).

**On the carriers and the symmetry that requires them.**

*A requirement that the equations must not change if you rotate an internal label differently at every point* is local gauge invariance, and the compensating field it forces is the gauge boson. The gauge groups are U(1) for hypercharge, SU(2) for the weak isospin sector, and SU(3) for color. The number of carriers is the dimension of each group: one, three, and eight. *The strengths of the three forces change with energy* is the running of the coupling constants, and *"they come close but do not quite meet"* is the statement that gauge coupling unification fails in the Standard Model alone and can succeed in supersymmetric or other extensions.

*A vacuum that holds a nonzero resting value* is the Higgs vacuum expectation value, about 246 GeV. *Three of the four carriers absorb three of the four components* is the Higgs mechanism, in which the Goldstone modes become the longitudinal polarizations of the W plus, W minus, and Z. *Symmetric equations whose lowest-energy state is not symmetric* is spontaneous symmetry breaking.

*Two of the four are rotated into each other by a single angle* is electroweak mixing, with the weak mixing angle, also called the Weinberg angle, whose sine squared, $\sin^2\theta_W$, is about 0.23. The Z and photon are the two orthogonal combinations of the neutral weak field and the hypercharge field.

*Eight gluons that carry the very charge they mediate* refers to the direct self-interactions of the non-Abelian SU(3) gauge field. The Abelian U(1) Maxwell term has no corresponding photon vertex. Charged-particle loops mediate light-by-light scattering.

**On the first lean and the unbranched knot.**

*"The charged weak interaction selects the left-chiral matter fields and their conjugates"* is maximal parity violation in the charged current, with its vector-minus-axial structure. The neutral current couples to both chiralities with different strengths. *An experiment on the decay of cobalt-60* is the Wu experiment of 1957. *"The mirror is broken twice"* is CP violation, first seen in neutral kaon decay by Christenson, Cronin, Fitch, and Turlay in 1964, and later in B mesons. *"The combination of all three mirror operations"* is CPT symmetry, protected by the CPT theorem.

*The three conditions any account must meet* are the Sakharov conditions: baryon number violation, C and CP violation, and departure from thermal equilibrium. *"The measured CP violation is far too small"* refers to the Jarlskog invariant of the CKM matrix being many orders of magnitude short of what electroweak baryogenesis would need.

*What the double-beta search can establish.* Electric neutrality permits Dirac and Majorana mass constructions; it does not choose between them. Neutrinoless double beta decay violates lepton number by two units. Under the usual local quantum-field-theory assumptions of the black-box argument, a detection implies a Majorana mass contribution. It need not be dominated by light-neutrino exchange and does not identify Fractus branch reconnection. For standard three-light-neutrino exchange, the effective mass and the inverse half-life are $$m_{\beta\beta} = \Big|\sum_i U_{ei}^2\, m_i\Big|, \qquad \big(T^{0\nu}_{1/2}\big)^{-1} = G_{0\nu}\, g_A^4\, \big|M_{0\nu}\big|^2 \left|\frac{m_{\beta\beta}}{m_e}\right|^2.$$ Phases can cancel contributions, especially in normal ordering. Null searches constrain mechanisms and parameter domains. The framework has not derived a positive minimum rate after allowed cancellations and nuclear uncertainties. Appendix I.1 gives the three-light-neutrino band for each ordering, the normal-ordering cancellation interval, and the floors that follow if a seam condition restricts the relative phases.

The simplest one-generation type I seesaw, for a heavy right-chiral Majorana partner and a Dirac mass much smaller than its mass, gives

$$m_\nu \approx \frac{m_D^2}{M_R}, \qquad m_D = \frac{y\,v}{\sqrt{2}}.$$

Here $y$ is the Yukawa coupling and $v$ is about 246 GeV. For $y$ near one, a partner scale of order $10^{14}$ to $10^{15}$ GeV gives light masses around the observed sub-eV scale; about $6\times10^{14}$ GeV gives 0.05 eV. A smaller coupling and a smaller partner mass can give the same light mass. The light mass alone does not fix the partner scale. At fixed $M_R$ the light mass scales as $m_D^2$. The 173 GeV input used below is an illustrative estimate, not a running Dirac mass evaluated at the breaking scale. *Versions where the heavy partner sits much lower* include low-scale seesaw variants and resonant leptogenesis. *Resonant leptogenesis* (Pilaftsis and Underwood 2004) enhances the decay asymmetry when two heavy Majorana neutrinos have a mass difference comparable to their decay widths; the essay's question about a near-equal heavy pair refers to this condition. *Leptogenesis* is the Fukugita and Yanagida proposal of 1986. *A known process that converts an excess of leptons into an excess of quarks* is the electroweak sphaleron, which violates baryon plus lepton number while conserving their difference.

*The electron can never turn over into its mirror mid-flight* restates exact conservation of electric charge, which forbids a Majorana mass term for any charged fermion.

**On the fourth color and the seam.**

*"One generation is a package"* refers to gauge anomaly cancellation within each Standard Model generation, including the mixed gravitational condition that the hypercharges sum to zero. *"The Standard Model assigns the charges"* refers to the hypercharge assignments, which are inputs fixed by these conditions and by the observed representations, not derived from a deeper principle. With $N_c$ quark colors and the anomaly conditions imposed, the charges come out as $Q_u = \tfrac12(1 + 1/N_c)$ and $Q_d = \tfrac12(-1 + 1/N_c)$. Three colors give thirds. Four quark colors would give eighths, $+5/8$ and $-3/8$, not quarters. This bears on task 43.

**The fourth color and its charge rule.** *"The lepton is the same particle in a fourth color"* is the Pati-Salam model (1974), with gauge group $\mathrm{SU}(4)_C\times\mathrm{SU}(2)_L\times\mathrm{SU}(2)_R$. *Fifteen carriers* is the dimension of $\mathrm{SU}(4)$. Under $\mathrm{SU}(3)_C\times\mathrm{U}(1)_{B-L}$ the adjoint decomposes as $15 = 8 + 3 + \bar 3 + 1$: the gluons, the vector leptoquarks, and the $B-L$ generator. $\mathrm{SO}(10)$ contains the Pati-Salam group. The charge rule is $$Q = T_{3L} + T_{3R} + \tfrac12(B-L),$$ with left-chiral fields carrying $T_{3L} = \pm\tfrac12$ and right-chiral fields carrying $T_{3R} = \pm\tfrac12$. Equivalently, hypercharge is $Y/2 = T_{3R} + (B-L)/2$.

  Particle     Isospin          Half of B minus L   Charge
  ------------ ---------------- ------------------- -----------------
  up quark     plus one half    plus one sixth      plus two thirds
  down quark   minus one half   plus one sixth      minus one third
  neutrino     plus one half    minus one half      zero
  electron     minus one half   minus one half      minus one

The table's output is established, because it reproduces the Standard Model hypercharges. The reading of hypercharge as $B-L$ plus right-chiral isospin is the Pati-Salam explanation.

*"Rare kaon decays push the four-color breaking scale"* refers chiefly to the limit on $K_L \to \mu e$, which bounds the vector leptoquark mass at the $10^3$ TeV scale in conventional models. With freedom in the quark-lepton mixing matrices that the model leaves open, other rare meson decays dominate and the bound falls to tens or around a hundred TeV. *"The mirror force's charged carrier"* is the $W_R$ of left-right symmetric models. Searches in the two-lepton, two-jet channel exclude it below roughly 5 TeV generally, and up to about 6.4 TeV for light right-chiral neutrinos (CMS 2022, ATLAS 2023). *"The proton's lifetime exceeds about ten to the thirty-fourth years"* refers to Super-Kamiokande limits in the $p\to e^+\pi^0$ channel. Minimal non-supersymmetric $\mathrm{SU}(5)$ is excluded by these limits.

*"A candidate for a deeper lean"* refers to the left-right symmetric model of Mohapatra and Pati and of Senjanovic and Mohapatra (1975), in which parity is spontaneously broken by an $\mathrm{SU}(2)_R$ triplet vacuum value $v_R$ well above the electroweak scale. Low-energy right-chiral charged-current amplitudes are suppressed by $(M_{W_L}/M_{W_R})^2$.

*"One field does several jobs"* refers to minimal Pati-Salam breaking by a field in the $(10,1,3)$ representation, whose vacuum value breaks $\mathrm{SU}(4)_C\times\mathrm{SU}(2)_R$ to $\mathrm{SU}(3)_C\times\mathrm{U}(1)_Y$ and gives the right-chiral neutrino the Majorana mass $M_N = f\,v_R$. That mass violates lepton number, and so $B-L$, by two units. *"A single term suppressed by a very large energy scale"* is the dimension-five Weinberg operator (1979), the unique lowest-dimension Standard Model operator giving neutrino mass. *"Minimal versions expect its Dirac mass to match the up-type quark"* is the Pati-Salam Yukawa relation $m_D^\nu = m_u$ at the unification scale for couplings to a single bidoublet. Realistic models modify it. With $m_D \approx 173$ GeV and $m_\nu \approx 0.05$ eV the seesaw gives $M_N \approx 6\times10^{14}$ GeV.

*"What stays the same across the split"* is a generator test. A generator $G$ remains unbroken by a background $\Phi$ when $G\Phi = 0$. The neutral component of the $(10,1,3)$ field that takes the vacuum value has $T_{3R} = \pm1$ and $B-L = \mp2$, so $T_{3R} + (B-L)/2 = 0$. Hypercharge survives, while $T_{3R}$ and $B-L$ are broken separately. *"The theory lets that second coupling take any value"* refers to the independent parameters in $M_{W_R} \simeq g_R v_R$, leptoquark masses of order $g_4 v_R$, and $M_N = f v_R$, with normalization factors of order one that depend on conventions. The ratio $M_N/M_{W_R} \simeq f/g_R$ is not fixed by the Pati-Salam symmetry. Appendix I.3 states the separate mode test for self-conjugacy, $\mathcal{C}u = e^{i\alpha}u$, and why sharing a background does not tie the couplings. Appendix I.1 to I.3 give the experimental envelope, the phase-energy example and the spatial overlap.

*"The seam,"* *"no before and after,"* *"charge is the seam held open,"* *"the leak and the jagged edge"* and *"the magnet image"* are the author's conjectures and have no established counterparts. The established hooks are the ones named: the Majorana mass as the symmetry-breaking vacuum value times a coupling, $B-L$ inside electric charge, CP violation residing in the mixing-matrix phases, and leptogenesis. *The magnet image* illustrates spontaneous symmetry breaking. Nambu drew on BCS superconductivity. In [his Nobel lecture](https://www.nobelprize.org/uploads/2018/06/higgs-lecture.pdf#page=2), Peter Higgs describes the work of Nambu and Goldstone, Anderson’s argument about a superconductor and the problem of evading the Goldstone theorem in a relativistic gauge theory.

**On overturn, the Higgs, and the other turnings.**

**The held chord: weights, amplitudes and clocks.** The Dirac mass term couples left- and right-chiral components. For a free positive-energy momentum component of definite helicity $\eta = \pm 1$ in a fixed frame, their normalized weights are $P_L = (1 - \eta v/c)/2$ and $P_R = (1 + \eta v/c)/2$. At fixed momentum these weights are steady, not fractions of time. At rest helicity is undefined; a spin direction must instead be specified. General wave packets and interactions need their own analysis. Chirality, helicity and zitterbewegung are distinct concepts.

**The small neutrino component and the double-beta test.** For such a definite-helicity component, the smaller weight is $\tfrac12\big[1 - \sqrt{1 - (mc^2/E)^2}\,\big]$. At $E \gg mc^2$ it is approximately $(mc^2/2E)^2$; its amplitude is approximately $mc^2/2E$. The amplitude is of order $m/E$ in natural units, while the weight is of order $(m/E)^2$. Neither is a time fraction. These external-state weights do not by themselves derive the internal Majorana-exchange decay amplitude. The double-beta process does not require a completed physical turn from one chiral face to the other.

*"A rate every mass already has"* is the Compton phase relation. At rest its angular rate is $mc^2/\hbar$ and its cycle rate is $mc^2/h$. For the electron these are about $7.76\times10^{20}$ radians per second and $1.24\times10^{20}$ cycles per second. The conventional rest-energy-gap zitterbewegung scale is twice these values: $1.55\times10^{21}$ radians per second, or $2.47\times10^{20}$ cycles per second. Angular rates must not be called cycles per second. The conventional trembling requires state and observable qualifications, including interference between energy sectors in the usual free Dirac treatment; a stationary positive-energy component has no universal trembling or alternating chiral weights. A spinor phase and a frame rotating at twice its rate also have different return counts. No one of these is established as Fractus's physical overturn.

*"Overturn"* names the author's proposed steady turning through a hidden dimensional order. Its relation to the mass-related phase and to interactions selecting a chiral component is conjecture. Chirality flip, helicity flip and zitterbewegung are not interchangeable established names for it. Whether the overturn and the spinor double cover are the same object remains open.

*"Circulation"* in a cinch corresponds in field theory to a conserved current along a closed string loop, as in vortons. *Breathing* corresponds to long-lived localized oscillations, called oscillons, and to their adiabatic invariants. *A breathing configuration can be described as a rotating one* refers to the derivation of real-field oscillons from effective complex-field Q-balls in one space dimension at leading nonlinear order. A Q-ball is a localized lump whose internal phase rotates at a fixed frequency, stabilized by a conserved charge.

*The Higgs boson is a splash* restates that every Standard Model particle is a quantum of its field. *The resting state ringing* is the framework's reading of the Higgs boson as an excitation about the vacuum expectation value. Its mass, 125 GeV, and its decay channels are from the ATLAS and CMS discoveries of 2012. The measured fermion mass parameters correspond to the Yukawa couplings of the six quarks and the three charged leptons, plus the neutrino couplings if Dirac. The top quark's Yukawa coupling is about one.

*"Most of the mass of ordinary matter"* refers to confined QCD dynamics inside nucleons, including quark and gluon contributions. There is no universal one-percent or few-percent Higgs share. The sum of current valence-quark masses, scalar sigma terms, a change of Higgs background and the binding deficit of a nucleus are different quantities. Any numerical share must specify the operator decomposition, scale and comparison. Nuclear binding is a separate mass deficit, about one percent in many well-bound nuclei. The [Clay problem](https://www.claymath.org/millennium/yang-mills-the-maths-gap/) asks for both existence of a nontrivial quantum Yang–Mills theory in four dimensions and a positive mass gap. See [what the November constructions address](#open-forces). *A mass scale emerging from confinement* refers to dimensional transmutation, not a derivation of nuclear shell geometry.

**Atom, nucleus and nucleon.** These are representative scales, not three universal constants or identical definitions of binding.

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Level             Representative energy                                                                    Motion                                                                                                          Mass accounting
  ----------------- ---------------------------------------------------------------------------------------- --------------------------------------------------------------------------------------------------------------- -------------------------------------------------------------------------------------------------------
  Atom              Electron binding or excitation on an eV scale for light atoms and outer electrons        Hydrogen ground-state characteristic speed about $0.007c$; inner electrons in heavy atoms can be relativistic   Hydrogen binding deficit about $1.45\times10^{-8}$ of atomic mass; other atoms differ

  Nucleus           About 8 MeV binding per nucleon in many well-bound nuclei                                Characteristic nucleon speeds can be near $0.25c$, depending on nucleus and state                               Binding removes roughly 1% of combined free-nucleon mass

  Nucleon           Excitations hundreds of MeV above the ground state; not a free-quark binding threshold   Relativistic quark and gluon dynamics; no unique measured quark speed                                           Most rest mass arises from confined QCD dynamics, with decomposition-dependent quark and gluon shares
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

The rough million-fold comparison is between eV atomic and MeV nuclear energy scales, not a measured geometric fold ratio. Nucleon excitation gaps are not a binding deficit measured against isolated free quarks.

**The weave and the nuclear force.** The longer-range interaction between color-neutral nucleons includes one-pion exchange, with exponential falloff scale $\hbar/(m_\pi c)$, about 1.4 fm, rather than a sharp boundary. Yukawa proposed massive meson exchange in 1935, before the pion was discovered. Pions are pseudo-Goldstone modes of spontaneously broken chiral symmetry; their small nonzero masses also depend on explicit breaking by the light-quark masses. The condensate-ripple image is a conceptual door, not the complete mass derivation. Chiral effective descriptions include one- and multi-pion exchange and local short-distance interactions. Heavier-meson exchange is a conventional shorter-range model, not a unique microscopic explanation of a repulsive core. This residual force remains a consequence of QCD. Reading it as the weave, a physical trace of higher order within the confined nucleon, is the framework's conjecture. It does not yet identify an extending crease or a record left by one.

**Mixing as alignment.** In a standard convention $V_{\mathrm{CKM}} = U_{uL}^\dagger U_{dL}$ and $U_{\mathrm{PMNS}} = U_{eL}^\dagger U_\nu$. Their physical content concerns relative sector bases; it is not an intrinsic mixing strength of one particle. Charged-lepton flavor-changing decay limits constrain different amplitudes. The empirical Gatto-Sartori-Tonin pattern $\sin\theta_C \approx \sqrt{m_d/m_s}$ concerns the leading quark angle and consistently defined running masses; it is not a general mass-to-mixing law. Some flavor textures reproduce it under additional assumptions. Oscillations measure squared mass differences, not the absolute neutrino mass ratios; a lightest mass near zero remains possible. Consequently the full neutrino hierarchy cannot be declared milder than the charged-lepton hierarchy. Electrical neutrality permits Majorana masses and seesaw constructions but does not select a unique mechanism. Anchor matching is the author's proposed relationship, with no quantitative selector for the relative bases or mass ladders yet derived.

*Four kinds of handle* are the quantum numbers mass, electric charge, color charge, and spin. *Why different kinds of matter fall alike* refers to the universality of free fall for test bodies under gravity alone. *"Why charge comes only in fixed units"* is charge quantization, for which the established candidate explanations include Dirac's magnetic monopole argument and grand unification.

**On the two grips and the four-dimensional split.**

*"Mass is a comparison"* uses phase-count ratios at equal proper time: $N_a/N_b = m_a/m_b$ for free definite-mass modes. It keeps the reference and interval explicit. The Page-Wootters construction is a separate precedent for relational time, not a proof of a hidden overturn or of the phase clock's physical realization.

*A medium the strong force builds out of quarks themselves* is the chiral quark condensate, the vacuum expectation value of a scalar quark bilinear. The [1961 model of Nambu and Jona-Lasinio](https://doi.org/10.1103/PhysRev.122.345) developed a mechanism for spontaneous chiral symmetry breaking using nucleons. Its application to quarks came later. *About three hundred million electron-volts to every light quark* is the constituent quark mass. *Melts at a temperature about a thousand times lower* compares the QCD crossover near 155 MeV with the electroweak crossover near 160 GeV. *Superconductivity first described with a field written down by hand* is Ginzburg-Landau theory (1950), later explained as a Cooper-pair condensate by Bardeen, Cooper, and Schrieffer (1957). *Composite Higgs models* include the programs of Georgi and Kaplan, of Agashe, Contino, and Pomarol, and top condensation (Bardeen, Hill, and Lindner).

*Rotations in four dimensions split into two independent halves* refers to $\mathrm{Spin}(4) \cong \mathrm{SU}(2)\times\mathrm{SU}(2)$ in Euclidean signature. Lorentzian chiral spinors instead use the complex-conjugate representations associated with $\mathrm{SL}(2,\mathbb{C})$. A Dirac mass couples those components without requiring alternating chiral weights. Instantons are Euclidean self-dual Yang-Mills configurations; index relations connect specified gauge topology to chiral zero modes. The eta-prime mass supports anomalous singlet dynamics through the Witten-Veneziano relation; it does not select an instanton gas, an individual-particle overturn or a sign of cosmic matter asymmetry. ADHM constructs the relevant instanton solutions; Donaldson applies gauge theory to smooth four-manifold topology. These are distinct mathematical roles. A Euclidean propagator has a Compton decay length, not a demonstrated physical overturn.

*"The gluon field can twist"* refers to the instanton of Belavin, Polyakov, Schwartz and Tyupkin (1975), a self-dual solution of the Euclidean Yang-Mills equations. *"A whole number of times"* is the topological charge, also called the Pontryagin index or winding number. *"A theorem ties winding to chirality"* is the Atiyah-Singer index theorem together with the axial anomaly of Adler, Bell and Jackiw. *"A special state of almost no energy"* is a fermion zero mode of the Dirac operator in the twist's background. *"A second established result"* is the Banks-Casher relation. *"Sheets, strings and fractional lumps"* are center vortices, monopoles and dyons. *"Models built from twists alone"* are the instanton liquid models of Shuryak and of Diakonov and Petrov. *"Filtered out the near-zero quark states"* is low-mode removal from the valence quark propagators used to compute hadron correlators, with the gauge configurations unchanged (Lang and Schrock 2011, Glozman, Lang and Schrock 2012).

**The twist: count, cost and shape.** In Euclidean four dimensions, with the dual field strength $\tilde F^a_{\mu\nu} = \tfrac12\,\epsilon_{\mu\nu\rho\sigma}F^a_{\rho\sigma}$, the topological charge and the action satisfy $$Q = \frac{g^2}{32\pi^2}\int d^4x\; F^a_{\mu\nu}\tilde F^a_{\mu\nu} \in \mathbb{Z}, \qquad S = \frac14\int d^4x\; F^a_{\mu\nu}F^a_{\mu\nu} \;\ge\; \frac{8\pi^2}{g^2}\,|Q|.$$ The bound is met only by self-dual or anti-self-dual fields, $F = \pm\tilde F$. The unit-charge solution centered at $x_0$ with size $\rho$ is $$A^a_\mu(x) = \frac{2}{g}\,\frac{\eta^a_{\mu\nu}\,(x-x_0)_\nu}{(x-x_0)^2+\rho^2},$$ where $\eta^a_{\mu\nu}$ are the 't Hooft symbols. Classically $\rho$ is free. A single twist contributes to amplitudes with weight $e^{-8\pi^2/g^2}$, which has no expansion in powers of $g$. A self-dual field lies wholly in one factor of $\mathrm{Spin}(4)\cong\mathrm{SU}(2)\times\mathrm{SU}(2)$; an anti-self-dual field lies in the other.

<figure id="fig-036" class="fractus-figure" aria-labelledby="fig-036-label">
<img src="assets/figures/v7/fig-036.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Topological Sectors" />
<figcaption><span id="fig-036-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 036</span>Topological Sectors</span> Topological charge, exact chiral zero modes, and the near-zero spectral density play different roles in the Euclidean discussion.</figcaption>
</figure>

**The twist and chirality.** For $N_f$ massless flavors the axial current is anomalous: $$\partial_\mu J^5_\mu = 2N_f\,\frac{g^2}{32\pi^2}\,F^a_{\mu\nu}\tilde F^a_{\mu\nu} \quad\Longrightarrow\quad \Delta Q_5 = 2N_f\,Q.$$ The index theorem states the same fact mode by mode. In a background of charge $Q$ each flavor has zero modes of the Dirac operator with $n_+ - n_- = \pm Q$, where $n_\pm$ count modes of each chirality and the overall sign is a convention. Integrating the quarks out leaves the 't Hooft vertex, an interaction among $2N_f$ quarks, $$\mathcal{L}_{\text{'t Hooft}} \;\propto\; \det_{f f'}\big[\,\bar q_{fR}\, q_{f'L}\,\big] + \text{h.c.}$$ It is a four-quark interaction for two flavors and a six-quark interaction for three. It respects $\mathrm{SU}(N_f)_L\times\mathrm{SU}(N_f)_R$ and breaks the axial $\mathrm{U}(1)$. A single vertex therefore does not by itself break chiral symmetry spontaneously. That requires an ensemble.

**From twists to the condensate.** The Banks-Casher relation is $$\langle\bar q q\rangle = -\pi\,\rho_D(0),$$ where $\rho_D(\lambda)$ is the spectral density of the Dirac operator per unit four-volume, taken first to infinite volume and then to zero quark mass. It holds whatever produces the near-zero modes. In the instanton liquid, zero modes of neighboring twists and anti-twists mix into a band near zero. With a density $n \approx 1\ \mathrm{fm}^{-4}$ and mean size $\bar\rho \approx \tfrac13\ \mathrm{fm}$ mean-field treatments of the liquid give a condensate close to the lattice value, which is scheme and scale dependent (Schafer and Shuryak review these calculations). The density and size are phenomenological inputs, later supported by lattice cooling studies. The density is per unit of four-dimensional volume, not per unit of space. The twists fill only a few percent of that volume. The dilute semiclassical size distribution, $$\frac{dn}{d\rho} \;\propto\; \rho^{-5}\Big(\frac{8\pi^2}{g^2(\rho)}\Big)^{2N_c} e^{-8\pi^2/g^2(\rho)} \;\sim\; \rho^{\,b-5}, \qquad b = \tfrac{11}{3}N_c - \tfrac23 N_f,$$ grows without bound at large $\rho$. The dilute calculation fails there, and the liquid's $\bar\rho$ is taken from phenomenology and lattice studies. Classical scale invariance is broken by the running of $g$.

**The dressed quark and the mass function.** In Landau gauge the dressed Euclidean quark propagator is written $$S(p) = \frac{Z(p^2)}{i\gamma\!\cdot\! p + M(p^2)}.$$ *"The strong grip fades over a characteristic range of momentum"* refers to the mass function $M(p^2)$. In the chiral limit it is purely dynamical, roughly 300 to 400 MeV at small momentum, falling at large momentum as $M_\chi(p^2) \propto -\langle\bar q q\rangle/p^2$ up to logarithms. With a nonzero quark mass it approaches the running current mass instead. The function is gauge dependent, and any subtraction of a bare part is scheme dependent. A dressed-minus-bare curve must state its gauge, scheme and scale. *"About three hundred million electron-volts"* is the constituent quark mass of hadron models, a related but distinct quantity. The electron's mass runs only logarithmically and by a few percent across accessible scales. Current mass, the dressed mass function and constituent mass are three different quantities. Subtracting a current mass from a constituent mass does not measure the strong grip's contribution.

**The topological lift of the eta-prime.** The Witten-Veneziano relation, $$m_{\eta'}^2 + m_\eta^2 - 2m_K^2 \;\approx\; \frac{2N_f}{f_\pi^2}\,\chi_{\mathrm{top}}, \qquad \chi_{\mathrm{top}} = \frac{\langle Q^2\rangle}{V}\Big|_{\text{pure glue}},$$ needs a pure-glue susceptibility near $(180\ \mathrm{MeV})^4$ with $f_\pi \approx 92$ MeV. Lattice calculations give values in the range of roughly $(180$ to $190\ \mathrm{MeV})^4$, depending on how the scale is set. It shows that topological fluctuations are physical. It does not show that they come as dilute, countable twists.

**The vacuum angle.** Because configurations fall into sectors of different $Q$, the vacuum carries an angle: $|\theta\rangle = \sum_n e^{in\theta}|n\rangle$, equivalent to a term $\theta\,\frac{g^2}{32\pi^2}F\tilde F$ in the Lagrangian. The neutron electric dipole moment bounds $|\bar\theta| \lesssim 10^{-10}$. The strong CP problem of Appendix G exists because the twists exist.

**The weak twist and the sphaleron.** The weak $\mathrm{SU}(2)$ field has the same winding. It couples only to left-chiral doublets, so its anomaly sits in baryon and lepton number, not in the axial current: $$\Delta B = \Delta L = N_{\mathrm{gen}}\,\Delta N_{\mathrm{CS}}, \qquad \Delta(B-L) = 0.$$ The tunneling rate carries $e^{-16\pi^2/g_2^2} = e^{-4\pi/\alpha_W}$, of order $10^{-160}$ or smaller. The barrier between neighboring vacua has height $E_{\mathrm{sph}} \sim 4\pi v/g_2$ times a factor of order one, about 9 TeV, and the saddle point at its top is the sphaleron of Klinkhamer and Manton. At temperatures above the electroweak crossover the crossing is unsuppressed. Neither process has been observed.

**What the twist account does not establish.** Twists are Euclidean configurations describing tunneling. They are not real-time motions and cannot be identified with a Compton phase or a proposed overturn. The instanton liquid yields no area law and no confinement. Low-mode removal on the lattice restores chiral symmetry in the hadron spectrum while hadrons other than the pion survive as heavy states, which the authors read as confinement persisting without the condensate. In QCD the chiral crossover sits near 156 MeV, where deconfinement also sets in, but in a theory with quarks in the adjoint representation the two temperatures separate widely. Center-vortex removal on the lattice is reported to remove both confinement and chiral symmetry breaking. The H1 search at HERA found no instanton-induced events and set limits that begin to challenge the predicted rate. Searches at the LHC were still inconclusive when checked in November 2026. Reading the twist as kin to closure, and the two grips as differing by depth, is the framework's interpretation.

[]{#self-dual-comparison}**What is being split?** In four Euclidean dimensions, the field strength of a gauge field splits into self-dual and anti-self-dual parts. For a [classical instanton or anti-instanton](https://arxiv.org/pdf/hep-ph/9610451#page=32), one of those parts vanishes. The choice of sign is tied to the chirality of the corresponding fermion zero modes. The electron’s Higgs coupling links left- and right-chiral fields. That coupling by itself gives no reason to place the proposed overturn in either half.

In the chiral formulations of general relativity associated with Plebański and Ashtekar, one can choose variables from one half of a related split and still describe the full theory. That choice does not force the physical spacetime curvature to occupy just one half. In Lorentzian spacetime the self-dual variables are complex and one needs reality conditions to recover a real metric. See [Krasnov’s account of Plebański’s formulation](https://arxiv.org/abs/0904.0423). The open step in [grip and drag](#grip-and-drag) is to give a physical law connecting the matter fields and the geometry.

Spacetime spinor structure and weak internal symmetry have distinct roles. Coleman–Mandula constrains their combination under specific scattering assumptions. [Haag, Łopuszański and Sohnius](https://inspirehep.net/literature/90850) studied graded extensions that allow supersymmetry. A proposal that actually mixes spacetime and internal symmetries must specify the generators and check the hypotheses. A resemblance between groups alone does not require supersymmetry. Euclidean constructions must recover Lorentzian reality conditions and measured couplings. The Higgs and condensate grips must reproduce universal gravitational coupling to total energy, including hadron binding. Whole-hadron phase calibration alone does not derive the equivalence principle.

**What moves in a gravitational wave?** General relativity describes a propagating change in curvature. Reading it as the collective motion of a substrate is the additional Fractus proposal. Collective motion can also admit a quantum description, as sound does through phonons. Whether the proposed gravitational behavior of the substrate admits or requires such a description remains unresolved in this framework.

**On spin.**

*Turned through two complete revolutions before it returns* is the SU(2) double cover, and the property that half-integer spin vectors in the quantum state space acquire a minus sign at 360 degrees and return at 720 degrees. A path around a proposed internal dimension is a different operation from rotating the system in space. To connect them, the model has to derive the response to a spatial rotation. *The two particles with the same spin and wildly different lifetimes* are the Delta baryon, which decays in about ten to the minus twenty-three seconds, and the Omega-minus, which lives about ten to the minus ten seconds because strangeness conservation blocks its strong decay. Both are spin three-halves.

**On light.**

The polarization of a plane wave involves two transverse components with a relative amplitude and phase. In geometric optics in vacuum, rays follow null geodesics. No rest frame can be assigned to a photon.

*"The oldest light"* is the cosmic microwave background, and the moment it was released is recombination.

A free on-shell electron cannot absorb a single real photon in isolation and remain on shell. Compton scattering allows a final photon. The leading nonrelativistic recoil energy is the squared photon momentum divided by twice the recoiling mass. The Mössbauer effect involves recoil-free resonant emission and absorption in the zero-phonon channel. Internal conversion transfers nuclear excitation directly to an atomic electron.

**On time and on entanglement.**

**Compton phase and proper time.** For a free definite-rest-mass mode along an inertial timelike trajectory, $$\Delta\phi = -\frac{mc^2\,\Delta\tau}{\hbar}, \qquad N = \frac{|\Delta\phi|}{2\pi} = \frac{mc^2\,\Delta\tau}{h}.$$ The analogous leading eikonal relation on a supplied curved spacetime has its own propagation assumptions. The relation applies to scalar and spinor states, elementary or composite; a mass superposition has several phase rates. Different masses require different count-to-time calibrations. An isolated global phase is not an operational clock: relative-phase measurements and a physical clock construction remain necessary. This correspondence does not derive the metric or gravitational redshift from the substrate. Proper time along a null path vanishes, and a photon has no rest frame. The absence of a shared now is relativity of simultaneity; summing clock counts across a region requires a covariant construction rather than an assumed preferred slice.

**Which readings can be compared?** [Müller, Peters and Chu](https://doi.org/10.1038/nature08776) interpreted an atom interferometer as a gravitational redshift measurement at the Compton frequency. [Wolf and colleagues](https://arxiv.org/abs/1012.1194) challenged that interpretation. [Lan and colleagues](https://pubmed.ncbi.nlm.nih.gov/23306441/) linked a clock frequency to an atomic mass through recoil measurements. For each experiment, identify the paths, the reference and the observable difference before calling anything a tick.

**The coil, the links and the sky.** *"One full turn for every fixed stretch of the thing's own path"* follows from the Compton phase relation above: the count along a timelike path is $N = c\,\Delta\tau/\lambda_C$, with Compton wavelength $\lambda_C = h/(mc)$. For the electron $\lambda_C \approx 2.43\times10^{-12}$ m. The coil is this phase drawn as a shape; it belongs to every definite-mass state, scalar or spinor, elementary or composite.

*"Light pairs the turns"* is Bondi's k-calculus. For two inertial observers separating along a line, ticks sent at proper interval $T$ arrive at proper interval $kT$, with $$k = \sqrt{\frac{1+\beta}{1-\beta}} = e^{\chi},$$ where $\beta = v/c$ and $\chi$ is the rapidity. Collinear factors compose by multiplication, $k_{AC} = k_{AB}\,k_{BC}$, and time dilation, velocity addition and the twin result follow from this alone. Gravitational redshift is the corresponding tick ratio between clocks at different places in a static curved spacetime. *"The routes light could take"* are the null cones, which exist whether or not light is present.

*"Distance from the same links"* is radar distance: on an observer's own clock, $d = c\,(\tau_{\text{return}} - \tau_{\text{send}})/2$. Since 1983 the SI metre has been defined through the speed of light and the second. Only round-trip light speed is measurable without a synchronization convention; the one-way speed depends on Reichenbach's synchronization parameter, conventionally set by Einstein synchronization.

*"Two established results from the 1970s"* are Hawking, King and McCarthy (1976) and Malament (1977). For spacetimes with suitable causal behavior, the causal relations determine the topology, the differential structure and the metric up to a conformal factor. That factor, a local scale or volume element, is not fixed by causal structure. Free Maxwell theory is conformally invariant, so light by itself carries no length. Massless-quark QCD nevertheless acquires a scale through the trace anomaly (dimensional transmutation), which is why the text says "light by itself" rather than "massless physics." Causal set theory makes the same move discretely, under the slogan "order plus number equals geometry."

*"Your sky"* is the celestial sphere of null directions at an event. Proper orthochronous Lorentz transformations act on it as orientation-preserving Moebius maps, $$\zeta \mapsto \frac{a\zeta + b}{c\zeta + d}, \qquad ad - bc = 1,$$ which send circles to circles (Penrose 1959; Terrell rotation). In a stereographic coordinate with its poles along a boost axis, a boost of rapidity $\chi$ acts as $\zeta \mapsto e^{\pm\chi}\zeta$, the sign depending on which pole is placed at the origin. The multiplier is the Bondi factor, which is the precise sense of *"the sky's stretch and the coils' mismatch are one quantity."* The equivalent aberration law is $\tan(\theta'/2) = e^{-\chi}\tan(\theta/2)$, with $\theta$ measured from the direction of motion.

*"A single stretch plus a small leftover turn"* is the Wigner rotation: the composition of two non-collinear boosts is a boost followed by a rotation. For a particle on a curved trajectory it accumulates as Thomas precession (Thomas 1926), which accounts for the factor of one half in the spin-orbit coupling of atomic fine structure. *"The overturn is proposed at the knot's own scale"* contrasts the Thomas rate, set by the orbit, with the Compton rate, set by the mass and many orders of magnitude faster.

*"Curvature is exactly that leftover, collected by going around"* is holonomy: parallel transport around a small closed loop returns a Lorentz transformation whose generator is the Riemann tensor contracted with the loop's area element. *"Arrives squashed into an oval"* is shear in the optical scalar equations of a null congruence (Sachs 1961), sourced by the Weyl part of the curvature; weak gravitational lensing measures it. Holonomy and tidal shear are two readings of the same Riemann tensor. *"Round trips do not close the way a flat triangle would"* refers to the curvature dependence of radar-measured separations, expressible through Synge's world function.

*"A set of Moebius moves has to pass strict tests"* includes Jorgensen's inequality: if $A$ and $B$ generate a non-elementary discrete subgroup of $\mathrm{SL}(2,\mathbb{C})$, then $$\big|\operatorname{tr}^2 A - 4\big| + \big|\operatorname{tr}(ABA^{-1}B^{-1}) - 2\big| \ge 1$$ (Jorgensen 1976). It is a necessary condition for discreteness, not a sufficient one, and discreteness alone does not guarantee a fractal limit set of the kind the crease picture needs. *"Relating spacetime points to families of light rays"* refers to twistor theory (Penrose 1967), in which a point of complexified Minkowski space corresponds to a line in twistor space through the incidence relation.

*"Whether the shape grows as outcomes happen"* refers to the growing-block view, set against the static block of eternalism. No measurement distinguishes them. *"That unpredictability is part of why entanglement cannot carry a signal"* refers to the established link between the no-signaling property of quantum correlations that violate Bell inequalities and the impossibility of predicting individual outcomes.

*Correlation without communication* is quantum entanglement under the no-signaling theorem, also called the no-communication theorem, which guarantees that no local measurement on one half of an entangled pair can transmit information to the other. *Influence takes time* refers to retarded propagators, which carry interaction at or below the speed of light. *Collapse* is the measurement postulate, whose status as a physical process is interpretation-dependent. The [EPR paper of 1935](https://doi.org/10.1103/PhysRev.47.777) challenged the completeness of the quantum description. Einstein used the phrase *spooky action at a distance* in his [letter to Max Born of 3 March 1947](https://ocw.mit.edu/courses/sts-042-einstein-oppenheimer-feynman-physics-in-the-20th-century-fall-2020/mitsts_042j_f20_lec12.pdf#page=15). Violations of Bell inequalities rule out explanations satisfying both Bell locality and the usual statistical independence of the measurement settings from the hidden variables. A common preparation is perfectly compatible with entanglement.

Appendix I.7 gives a joint-probability comparison law with the no-signaling property and its CHSH values. Appendix I.8 gives the travel-time residual for a small fractional speed difference.

**On the bottom of the well.**

*Once collapse has gone far enough, a singularity is very hard to avoid* is the Penrose singularity theorem (1965), with the trapped surface as its condition. *"Past the horizon, the inward direction behaves like time"* is the statement that the Schwarzschild radial coordinate is timelike inside the horizon. *"A distant watcher sees the falling clock slow and freeze"* is the infinite gravitational redshift of signals from the horizon as seen from outside. The infalling observer's proper time to cross the horizon is finite. *"a simple one-particle account may fail"* refers to the breakdown of a unique particle concept in quantum field theory on curved spacetime when curvature becomes significant on the Compton scale. *"Concentrated radiation can source strong gravity even without rest mass"* includes the proposed kugelblitz, collapse sourced by concentrated radiation.

*Collapse bounces at the highest possible density* is the loop quantum gravity bounce, with the Planck star (Rovelli and Vidotto) as the point of maximal compression and a black-to-white-hole transition as its continuation. *Each internal state is a horizon-sized tangle with its own shape* is the fuzzball proposal of Mathur, developed as the microstate geometry program. *A smooth region of vacuum energy joined to the outside by a thin shell* is the gravitational vacuum condensate star, or gravastar, of Mazur and Mottola, with a de Sitter interior. In [one slowly rotating model](https://arxiv.org/abs/2107.00762), regularity at the matching surface gives an exterior metric that agrees with Kerr through second order in rotation. The calculation leaves higher orders and the response to disturbances to be tested separately.

**On the leptons, mixing, and the native ringing.**

*"Each one is a blend of three underlying states"* is neutrino flavor oscillation, with the mixing encoded in the PMNS matrix, named for Pontecorvo, Maki, Nakagawa, and Sakata. *"What travels is the three mass states"* is the statement that mass eigenstates propagate with definite phases while flavor eigenstates are defined by the charged-current interaction. *"Flavor conservation was never built into the theory"* refers to the individual lepton flavor numbers being accidental symmetries of the Standard Model, broken by neutrino masses. *The quark mixing matrix* is the CKM matrix, named for Cabibbo, Kobayashi, and Maskawa. Both are three-by-three unitary matrices parameterized by three angles and one CP-violating phase, with two additional Majorana phases in the PMNS case if the neutrino is Majorana. *One mixing angle near forty-five degrees* is the atmospheric angle, $\theta_{23}$. *The largest quark angle, about thirteen degrees,* is the Cabibbo angle.

*A muon turning into an electron and a photon* is the charged lepton flavor violating decay of the muon to an electron and a photon. *Limits it to below about one and a half in ten trillion decays* refers to the MEG II result of 2025, an upper limit on the branching ratio of one and a half times ten to the minus thirteen at ninety percent confidence. A null search sets an upper limit. It does not establish exact conservation. Neutral-meson oscillations are observed in kaons, D mesons and B mesons. They depend on weak-interaction amplitudes but are not themselves the definition of CKM basis misalignment.

*"The native ringing"* is the name for the proposed explanation of the CKM/PMNS contrast through anchor matching. A simple monotonic anchor-count rule does not work. Relative alignment, the different kinds of flavor-changing observable, and the unknown absolute neutrino mass hierarchy are treated under 'Mixing as alignment.'

*"Same structure, different tilt"* uses representative standard-parameterization values. The CKM angles are $\theta_{12}\approx 13.0^\circ$, $\theta_{23}\approx 2.4^\circ$ and $\theta_{13}\approx 0.2^\circ$, with $|V_{us}|^2\approx 0.05$. The PMNS angles are $\theta_{12}\approx 33^\circ$, $\theta_{23}$ between about $42^\circ$ and $49^\circ$ depending on octant, and $\theta_{13}\approx 8.6^\circ$. *"One number measures it"* is the Jarlskog invariant (1985), $J = c_{12}c_{23}c_{13}^2 s_{12}s_{23}s_{13}\sin\delta$, which vanishes if any angle or the phase is zero. For quarks $J\approx 3\times10^{-5}$. *"Early measurements hint at a large phase"* refers chiefly to T2K (Nature 580, 339, 2020) and its combination with NOvA. The leptonic Dirac phase is not yet measured at discovery significance. *"Three generations is the smallest number that can carry such a phase"* is the Kobayashi-Maskawa observation (1973): an $n\times n$ unitary mixing matrix has $(n-1)(n-2)/2$ physical phases of the oscillation type. Majorana neutrinos add $n-1$ further phases that do not enter oscillations. Appendix I.4 compares the invariant across the two sectors at equal phase and gives an inverse seesaw exercise on alignment and heavy scales. *"3-3-1 models"* are the $\mathrm{SU}(3)_C\times\mathrm{SU}(3)_L\times\mathrm{U}(1)_X$ models of Pisano and Pleitez and of Frampton (1992), where anomaly cancellation across generations requires the number of families to be a multiple of the number of colors.

*"Color forbids a Majorana mass"* restates that a Majorana mass term requires a field to be neutral under every unbroken gauge charge, so colored and electrically charged fermions cannot carry one. *"Some models do produce large neutrino mixing this way"* refers to seesaw constructions in which the structure of the heavy Majorana mass matrix enhances light-neutrino mixing relative to the Dirac-sector mixing. No such construction is accepted as the explanation.

*An unexplained number* is Koide’s empirical relation $K=(m_e+m_\mu+m_\tau)/(\sqrt{m_e}+\sqrt{m_\mu}+\sqrt{m_\tau})^2\approx 2/3$. The striking numerical agreement uses pole masses. Running masses evaluated at a common scale generally give a poorer match. [Sumino](https://arxiv.org/abs/0903.3640) proposed a mechanism to cancel a radiative correction that would otherwise spoil the agreement. The origin of the relation is open.

**On what chaos forgets.**

*"In 1984 Bohigas, Giannoni and Schmit proposed"* is the BGS conjecture: quantum systems with chaotic (mixing) classical limits have the spectral fluctuations of the random-matrix ensemble in their symmetry class. *"One of three families"* are the Gaussian orthogonal, unitary and symplectic ensembles, selected by behavior under time reversal and rotation. *"An argument built from the system's closed orbits"* is the semiclassical periodic-orbit derivation: Berry's diagonal approximation (1985), the Sieber-Richter orbit pairs (2001), and the full two-point function of Muller, Heusler, Braun, Haake and Altland (2004). *"Proven outright only for quantum graphs"* refers to Gnutzmann and Altland (2004) for the two-point function and to Pluhar and Weidenmuller, who proved the conjecture in its general form for time-reversal-invariant graphs (2014) and for graphs with unitary symmetry. *"A kind of chaos tied to number theory"* is arithmetic chaos, such as quantized cat maps and arithmetic surfaces, whose near-Poisson statistics come from exponentially large degeneracies of periodic-orbit lengths. *"A 2024 study"* is Magan and Wu, whose numerics converge to a k-local Hamiltonian with eigenvector chaos, in the sense of eigenstate thermalization, but without random-matrix spectral statistics.

*"The zeros of the Riemann zeta function are spaced like the eigenvalues of a random matrix"* is the Montgomery pair-correlation conjecture (1973), linked to the unitary ensemble by Dyson and confirmed numerically by Odlyzko. *"The formula that builds the primes from those zeros"* is the explicit formula of prime number theory, whose structure parallels the Gutzwiller trace formula. *"The primes predict exactly how"* refers to the long-range deviations from random-matrix statistics computed from the primes by Berry and by Bogomolny and Keating.

*"The classical gluon field was shown in the early 1980s to be chaotic"* refers to the classical Yang-Mills mechanics of Matinyan, Savvidy and Ter-Arutyunyan-Savvidy and of Chirikov and Shepelyansky (1981). *"Set by how densely the quark field's near-zero states are packed"* is the Banks-Casher relation. *"Random-matrix statistics of a chiral kind"* is chiral random matrix theory (Shuryak and Verbaarschot 1993). *"The number of colors picks the family"* is Verbaarschot's threefold way (1994): for the continuum Dirac operator, fundamental quarks with two colors give the chiral orthogonal ensemble, three or more colors give the chiral unitary ensemble, and adjoint quarks give the chiral symplectic ensemble. Staggered lattice fermions exchange the first and last assignments. Chiral random-matrix behavior holds only below the Thouless energy, set by the pion decay constant, the condensate and the box size. Above it the specific dynamics show. That boundary is the subject of task 45. Appendix I.5 gives a stability example for the buried regime, and I.6 the ordinary four-volume scaling of the crossover, which serves as the control.

*"A pattern called tribimaximal mixing"* is the Harrison-Perkins-Scott ansatz (2002), with $\sin^2\theta_{12} = 1/3$, $\sin^2\theta_{23} = 1/2$ and $\theta_{13} = 0$, often derived from discrete flavor symmetries such as $A_4$. *"It broke in 2012"* refers to the measurement of nonzero $\theta_{13}$ by Daya Bay and RENO. *"About twenty-five orders of magnitude"* compares a light neutrino near 0.05 eV with a partner near $6\times10^{14}$ GeV.

**On the atom.**

*The counting rule* is the Madelung or Klechkowski rule. Order subshells by increasing $n+\ell$, then by increasing $n$ for ties. This places 4s before 3d. It is an empirical guide with exceptions. [The history of the rule, §1.5.4](https://lirias.kuleuven.be/retrieve/3db74cd2-e24c-4e06-9c18-346bda042f77#page=77), discusses Karapetoff, Janet, Madelung and subsequent rediscoveries.

*The symmetry of hydrogen* concerns the bound states of the nonrelativistic Coulomb problem. Energy depends only on the principal quantum number $n$. Angular momentum and a suitably rescaled Runge–Lenz vector generate the hidden $\mathrm{SO}(4)$ symmetry. [Pauli’s 1926 calculation](https://arxiv.org/abs/quant-ph/0212010) used the conserved quantities. Fock’s 1935 construction uses stereographic projection from momentum space to the three-sphere. [Bargmann connected the two descriptions in 1936](https://www.physics.smu.edu/scalise/P6335fa21/notes/AccidentalDegeneracy.pdf#page=3).

<figure id="fig-037" class="fractus-figure" aria-labelledby="fig-037-label">
<img src="assets/figures/v7/fig-037.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Projection Key" />
<figcaption><span id="fig-037-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 037</span>Projection Key</span> Technical cross-reference to Fig. 025. The momentum-to-sphere map precedes the choice of display projection.</figcaption>
</figure>

*An even larger symmetry group with operators that step between shells* is the noninvariance dynamical group SO(4,2), extended by a spin factor to SO(4,2) times SU(2), in the work of Barut, Kibler, Ostrovsky and others. This is also the largest group leaving Maxwell's equations invariant. The distinction that matters to this framework is between an invariance group, which acts within one energy level, and a dynamical or noninvariance group, whose ladder operators step between levels.

*The round one, the lobed one, the cloverleaf ones* are the s, p, d and f orbitals. *The two numbers added together* is the $n + l$ sum, and the operator this framework is looking for is a diagonal ladder operator in the larger algebra.

**The surviving two-center integral.** The one-center Coulomb problem has a Laplace-Runge-Lenz vector and SO(4) bound-state symmetry. A second center breaks that full symmetry, while the fixed-nuclei one-electron problem retains an extra conserved scalar. In a specified normalization it tends to $L^2$ at the united-atom endpoint. Near a separated nucleus, an energy-subtracted, shifted and rescaled form tends locally to an axial Runge-Lenz component. The raw midpoint operator has no finite global dissociation limit. This result is for H2+ with fixed nuclei, not a proof for every many-electron bond. Diatomic correlation diagrams track state connections; Woodward-Hoffmann rules have a particular concerted-reaction scope.

**On the nucleus and the hadrons.**

*Special numbers at which a shell closes* are the nuclear magic numbers at 2, 8, 20, 28, 50, 82, and 126, among the shell closures explained by strong spin–orbit coupling in the nuclear shell model. Maria Goeppert Mayer and, independently, [Haxel, Jensen and Suess](https://doi.org/10.1103/PhysRev.75.1766.2) developed that explanation in 1949. See [Jensen’s account](https://www.nobelprize.org/uploads/2018/06/jensen-lecture.pdf#page=8). Shell closure is the established term. *A predicted island of stability* sits near atomic number 114 to 126.

*An established model that fits nuclear spectra using higher-dimensional groups* is the interacting boson model, using U(6) and its subgroups SO(6) and SO(5), which are larger structures than the atom's SO(4).

*A simple formula the electron ladder follows* is the Rydberg formula: ideal Coulomb energies relative to threshold scale as $-1/n^2$, and adjacent spacings asymptotically as $1/n^3$. A finite table of levels has Hausdorff and box dimension zero. The ideal infinite level set, including its accumulation point, has box dimension $1/3$ but Hausdorff dimension zero. Thus fractional box dimension alone is not a windfold diagnostic. Task 9a needs a specified spectral object, limiting procedure and prediction that controlled ordinary dynamics would not already produce. Angular-momentum selection rules and nuclear gamma spectroscopy supply separate information, not an automatic dimension test.

*The hadrons were sorted into families by symmetry alone in 1961* is the Eightfold Way of Gell-Mann and Ne'eman, based on flavor SU(3), with the Omega-minus as the predicted and then discovered member of the decuplet.

*Spin against mass squared* gives the Chew–Frautschi plot. In several hadron families the points lie close to straight Regge trajectories. For an [ideal rotating open string](https://www2.physik.uni-muenchen.de/lehre/vorlesungen/wise_19_20/TD1_-String-Theory-I/arutyunov_notes.pdf#page=29) with massless ends and tension $T$, the slope in units with $\hbar=c=1$ is $\alpha'=1/(2\pi T)$. Real trajectories need not have identical slopes.

*A potential that falls off like the electrical force at short distance and rises in a straight line at large distance* is the Cornell potential fitted to heavy quarkonium spectra.

*"The modern search for them began in 2003, with a state whose nature is still debated"* is the X(3872), now called chi-c1(3872), seen by Belle. *"Five-quark states"* are the pentaquarks observed by LHCb in 2015 and resolved in 2019. *"A doubly charmed four-quark state"* is the T-cc-plus seen by LHCb in 2021. *"A candidate made of four charm quarks"* is the structure near 6900 MeV in the J/psi pair spectrum. *Compact objects, molecules, or hybrids* are the tetraquark, hadronic molecule, and hybrid interpretations.

**The glueball candidate and its interpretation.** Pure Yang-Mills theory predicts gluonic bound states. BESIII assigned pseudoscalar quantum numbers to X(2370) in 2024 and argued in a July 2026 preprint for a dominant pseudoscalar glueball component, presented at ICHEP on 5 August 2026. Later phenomenological studies dispute that inference. A mixed full-QCD candidate is distinct from an uncontested pure-glue identification. *A scalar glueball mass around 1.5 to 1.75 GeV* refers to quenched lattice QCD predictions for the scalar glueball. *Stable knots in a field* refers to Faddeev and Niemi’s model with a Hopf charge. The subsequent link to Yang–Mills theory and the proposed interpretation of glueballs as closed tubes of flux are separate steps, credited in Appendix E. *Closed loops of glue* is the flux-tube model of Isgur and Paton, in which glueballs are closed flux loops. In a pure-glue model with a lightest massive particle and no lighter decay products, that particle is stable by energy conservation. A mass gap is the separation in energy between the vacuum and the onset of excitations. Establishing one rigorously remains open for four-dimensional Yang–Mills theory.

*"Some unification models make a sharper claim"* refers to the Georgi-Jarlskog relations (1979): $m_b = m_\tau$, $m_s = m_\mu/3$ and $m_d = 3m_e$ at the unification scale, the factor of three arising from a color Clebsch-Gordan coefficient. They hold roughly after renormalization-group running and are a model relation, not an observed law. *"The color force lifts quark masses relative to lepton masses as energy falls"* is the QCD running of the quark mass parameters.

*The top quark falls apart before the strong force can dress it* is the statement that the top width, about 1.4 GeV, exceeds the hadronization scale.

**On the fold and the crease.**

This is where the framework's central image meets the established mathematics that would have to carry it, and the list is worth reading in full, because each ingredient is real even though the chain assembling them is not.

Fractional dimension is rigorously defined through the Hausdorff and box-counting dimensions. Iterated function systems are the rigorous statement that recursion generates fractional dimension, with the attractor's dimension fixed by the contraction ratios. Renormalization group flow is recursion producing dimensional change inside physics itself. The MERA tensor network realizes depth of iteration as an emergent dimension. Dimensional regularization treats dimension as a continuous parameter as ordinary daily practice. Group contraction and deformation supply the machinery for one symmetry group passing gracefully into another as a parameter slides, with relativity itself as the textbook case: the Lorentz group deforms into the Galilean group as the speed of light is taken to infinity. The question this framework poses in that language is whether SO(4) deforms into SO(5) and SO(6) with energy density driving the deformation. Kaluza-Klein compactification is the established template for dimensions that are wound up, with the energy cost of winding appearing as mass.

And one identity deserves particular attention, because it is the single most suggestive established fact in this entire document.

The proper orthochronous Lorentz group $\mathrm{SO}^+(3,1)$ is isomorphic to $\mathrm{PSL}(2,\mathbb{C})$, the group of orientation-preserving Moebius transformations of the sphere; $\mathrm{SL}(2,\mathbb{C})$ is its double cover. Boosts and rotations act on null directions through this correspondence. It is not a claim that every Moebius transformation is a pure boost, or that parity and time reversal belong to this connected group.

A single cyclic Moebius action is elementary. A loxodromic map approaches its attracting fixed point for generic forward iterates and has two group limit points; a parabolic map has one. Elliptic orbits need not converge. Non-elementary discrete Kleinian groups require at least two generators with suitably distinct fixed-point structure; discreteness and further properties of the group matter. Even several distinct moves do not guarantee the desired fractal edge. Selected groups have fractal limit sets, which need not be boundary curves. An actual tide law must select the moves, their order and a map from null-direction geometry to a spatial path, its energy and its width.

This correspondence supplies a possible mathematical toolbox, not an established crease. The physical construction remains open.

The proposed scale distinction is physical, not a change of the Lorentz-Moebius mathematics. The tide is pictured as supplying moves and confinement as keeping them from escaping. Bounded repetition alone does not produce the required non-elementary group or a fractal. A tide law must select suitable distinct generators and their sequence. Whether the resulting structure belongs inside the nucleon, between nucleons or across both remains open.

A suitable dynamical system may approach an invariant set under specified rules; a general Kleinian group action is not automatically an attracting spiral. An invariant set can motivate a picture of return, but topological closure needs a protected count that the limit set alone does not supply. No instability of heavy nuclei has been derived from failure of such a set.

The confined color flux tube is a physical target for the crease proposal. Its identification with a path selected by the tide, and the gluon with the tide made visible, remains the framework's interpretation. The group correspondence supplies no energy, width or spatial channel without a further physical map. The photon has no corresponding color flux tube, but that difference alone does not establish folded or unfolded geometry.

**On the dark sector and cosmology.**

Whether substrate relaxation is ongoing or complete is unknown. A settled tension corresponds to a cosmological constant only with constant density and the appropriate pressure relation; unspecified static tension alone is insufficient. An ongoing relaxation law must map the state to density and pressure before the direction or size of observable evolution can be predicted.

*The acceleration scale below which galaxy rotation stops matching Newtonian expectation* comes from Milgrom's 1983 work. Whether the cosmological scale that matches it should be written as $cH(z)$, as $c^2\sqrt{\Lambda}$ (c squared times the square root of the cosmological constant), or as a quantity derived from the substrate is exactly what the framework must specify. If it ties to $H(z)$ it predicts explicit evolution with redshift, which distinguishes it cleanly from fixed-constant modified-gravity models.

*A shape-memory alloy* is a metal such as nickel-titanium that recovers a set shape after deformation, usually on heating. *An elastic solid whose tension is comparable to its energy density* is the solid or elastic dark energy model of Bucher and Spergel (1999), developed further by Battye and collaborators, in which tension is negative pressure and rigidity stabilizes the medium. *"Recent large-scale surveys have hinted"* refers chiefly to the DESI baryon acoustic oscillation results of 2024 and 2025.

*A sterile neutrino in the range of a few thousand electron-volts* is keV sterile neutrino dark matter, produced in the early universe through the Dodelson-Widrow mechanism or variants. *A floor on its mass* comes from Lyman-alpha forest and small-scale structure constraints on warm dark matter. *A ceiling on how strongly it can mix* comes from X-ray searches for the radiative decay line. *A claimed X-ray line reported around 2014* is the 3.5 keV line reported by Bulbul and collaborators and by Boyarsky and collaborators, disputed in later observations.

*The naive calculation of the vacuum's energy* is the cosmological constant problem. *The measured ratio of dark matter to ordinary matter* is approximately 5.4, from Planck. *The pattern of hot and cold spots* is the acoustic peak structure of the cosmic microwave background. *Something that clumps on its own and barely resists compression* is a component with near-zero effective sound speed, operationally a collisionless geometric condensate. *Collisions between galaxy clusters* refers to the Bullet Cluster and its relatives. *A cluster called Abell 520* is the merging system whose disputed dark core is discussed by Mahdavi, Jee, and Clowe and collaborators.

**On the formal program.**

**Weak chirality on a discrete substrate.** MERA and PEPS are candidate representations, not a derived substrate theory. For four-dimensional weak chirality, lattice fermion doubling is the closer diagnostic: Nielsen-Ninomiya-type results depend on specified locality, regularity, spectrum and chiral-symmetry assumptions. Domain-wall and overlap/Ginsparg-Wilson constructions alter the realization or assumptions. In a common normalization the latter use $\gamma_5 D + D\gamma_5 = a\, D\gamma_5 D$. Known vector-like or anomaly-free Abelian constructions do not alone construct the full interacting weak sector. Separately, Dubail-Read constrains particular chiral tensor states and short-range quadratic parent Hamiltonians under its own hypotheses; it is not a universal prohibition on a four-dimensional chiral gauge theory. Holographic area/entropy and entanglement-first-law results also have specific backgrounds and state assumptions. No universal Newton/stiffness relation follows for an unspecified Fractus state.

## Appendix B: The framework's vocabulary, beside the established terms

This framework deliberately gives one recurring name to phenomena that established science treats under separate, rigorous headings. The established terms are better for calculation and should always be used when speaking to physicists or chemists. The unifying word is what lets a reader see the single pattern across scales. Both are given here side by side so the translation is explicit and nothing is mistaken for a claim that the standard names are wrong.

<figure id="fig-038" class="fractus-figure" aria-labelledby="fig-038-label">
<img src="assets/figures/v7/fig-038.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Geometry Key" />
<figcaption><span id="fig-038-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 038</span>Geometry Key</span> Tide names the substrate's restlessness, windfold its passage between depths, crease the trace, and knot the returning configuration.</figcaption>
</figure>

The intrinsic, never-static dynamics of the substrate, for which established science has no counterpart, is here the **tide**: always winding in or out, driven by nothing outside it. The iterated maps of the fold section are a way of picturing it.

A configuration carrying a topological invariant, established as topological protection, is here a **closure**: a pattern whose identity cannot be smoothly undone. It is not used for an energy minimum or for a pattern merely landing on itself. The established nuclear and atomic term shell closure is kept in its own sense.

The requirement that a pattern come back on itself, established as a quantization condition, is here the **return condition**. A continuous shape may meet it in more than one way, and the different ways are proposed to appear as particle properties. Which way a lasting configuration takes is a question of persistence, not of return.

A pattern that comes back onto its own mirror image, rather than onto itself beside a distinct partner, is here a **mirror return**. It is the self-mirrored target of the overturn read as a return. Its established counterpart is a field that charge conjugation maps to itself, a Majorana field. Appendix J tests whether a mirror return can tie the heavy neutrino's mass to the heavy carriers' masses.

The family of modes that share one way of coming back around a closed direction, established as a boundary-condition sector, is here a **return sector**. Periodic modes come back unchanged after one lap. Antiperiodic modes come back with their sign flipped.

A pattern that must go around twice before it returns to itself, established as a mode on a double cover, is here a **double circuit**. It is the same two-lap return as the spin double cover. The term has nothing to do with its electrical meaning, two circuits carried on one line.

A state that is stable against small disturbances but can be escaped, established as a metastable equilibrium, keeps its established name here. It is how this framework describes **persistence**: what keeps a configuration at a finite size and depth for a while.

The field that is proposed to carry a closure's count, related to the established order-parameter field, is here the substrate's **orientation**: a direction at every point telling which way the tide winds there. It is arrow-like at least where charge lives. Whether it is arrow-like or axis-like elsewhere, and what the crease keeps of it, is open.

The energy minimum of a bond, established as a potential energy well with a depth called the bond dissociation energy, is here a metastable equilibrium of a **completed shared pattern**.

The combining of atomic orbitals into bonding and antibonding states, established as molecular orbital theory, is here the **merging of two harmonics into a shared completion**.

The exact loss of single-atom symmetry when a second center appears, established as symmetry breaking, together with its recovery by embedding in a larger group, is here the proposed **windfold**.

Connections between electronic states as nuclei move are represented by **correlation diagrams**. The framework reads these as a possible graceful deformation between completions. The surviving integral in fixed-nuclei H2+ is a precise special case; Woodward-Hoffmann rules constrain particular concerted reactions rather than every bonding process.

The hidden SO(4) symmetry of ideal hydrogen, particularly clear in Fock’s representation on a three-sphere, is here the **clean four-dimensional harmonic**.

The higher group structure fitting nuclear spectra, established as the interacting boson model with U(6), SO(6) and SO(5), is here the **harmonic at greater depth**.

The tight color string between quarks, described by a flux tube in the confining regime and used to model the approximate slopes of Regge trajectories, is here the **conduit**, and in the language of the main text, the **crease**. Here the crease is only the path a windfold traces and the record it leaves. The energy the string holds, established as string tension times length, is the **cinch**. Whether the crease is also the core of the orientation field is open.

The stable pattern a relativistic iteration converges onto, established as the limit set of a Kleinian group, is here the **anchored shape**. It is a picture of return. The word **knot** names any configuration that reaches closure, defined by role rather than by material, so a knot may be made of crease.

A bound system such as an atom, established as a bound state, is here the **harness**: what the electron is strapped into. Absorption and emission belong to the harness, not to the rider.

The passage of the substrate from one dimensional order into a higher one, for which established science supplies ingredients under dimensional flow, group deformation, and the limit sets of iterated conformal maps, but no single name, is here the **windfold**: the tide winding in across a dimensional order. It is not a step but a convergence. The geometry approaches the higher order across many windings rather than arriving at it in one move. Confinement does not drive it. It only keeps the windings from escaping, so they build. The windfold's record in the lower order is the crease, and what it converges onto is a knot. This entry differs from the others above in an important way: the rest of this table translates an established term into the framework's language, while here there is no established term to translate, because established science does not assert that these ingredients compose into one mechanism. That composition is the conjecture, and the windfold is its name.

A note on the name, recorded because it marks a deliberate choice rather than an accident. The faithful name for this mechanism would be **advoluplication**, built from the Latin *advolvere*, to roll toward, and *plicare*, to fold. That compound says precisely what the mechanism does, winding toward and folding, with nothing left implied. It is set aside here in favour of the plain term on the same principle that governs the rest of this document: a word a reader must decode before it means anything is a tax charged on every appearance, and accessibility is not a concession but the point. The etymology is recorded so the reasoning behind the mechanism is visible even where the shorter word is used.

Discrete levels at which one protected count can close, established in part as the three generations of matter, are here **depths**. Depth is discrete and selected by a rule not yet known. **Size** is continuous and set within a depth by persistence. The two are kept apart.

The author's proposed steady hidden turning is here the **overturn**, performed within a single depth and distinct from the **windfold**, the passage between depths. Its physical realization is open. The phase rhythm associated with a definite mass is established; identifying that phase with a hidden turning is not. Both chiral components can have steady weights in a free state. A force selecting one component is proposed as a possible way to reveal the turning, without changing the measured chiral selection rules. The Higgs coupling is read as grip in this vocabulary, but the framework must recover its quantitative physics. Each overturn is read as the knot meeting its return condition once. Its rate is the mass, and what it returns onto, a distinct partner or its own mirror, separates the Dirac and Majorana cases.

The Higgs boson, established as the quantum of the Higgs field, is here the **resonance of the resting state**: the unfolded seam ringing at its own frequency when struck, before settling into the nearest available configurations.

**Proper time** is the interval read by a clock carried along a path. Fractus proposes to read it through accumulated mass-related phase, calibrated by the object's mass. Calling that phase an overturn is an interpretation still to be connected to a physical turning. The phase belongs to massive scalar as well as spinor states, composite as well as elementary. Depth remains a separate label, and a regional clock remains an open construction.

The history of a massive knot, read as its mass phase laid out along its path, is here a **coil**: a strand carrying one turn per Compton wavelength of proper path, tighter for heavier knots. Time is the count of turns read from inside. Light's strand carries no turns. Reading each turn as an overturn is the conjecture.

The null directions connecting events, established as the light-cone or causal structure, are here the **links**. A link holds no turns of its own and pairs a turn on one coil with a turn on another; the mismatch across a link is relativistic time, and a coil's count during a light round trip is distance. The set of links arriving at one event, established as the celestial sphere, is that coil's **sky**. Changes of state reshuffle a sky by Moebius maps, and curvature is the Moebius map collected around a closed loop.

The connective structure between anchored patterns, represented in standard calculations by propagators and, between nucleons, by meson exchange, is here the **weave**: the fabric the creases make. **Crease** names an individual path, and **conduit** remains reserved for creases. Between nucleons the weave is read as a trace of each nucleon's confined structure; that reading is conjecture. Entanglement is kept distinct from transmitted influence. Interactions can create correlations, but the weave is not a channel for communicating Bell correlations or sending a signal through entanglement.

The properties a fundamental particle carries, established as the quantum numbers mass, charge, color, and spin, are here **turnings**, rotations on separate axes of the topology at different dimensional orders, and the count of them a knot carries is its number of **anchors**. The **overturn** is the proposed motion associated with rest mass. A theory of how the substrate responds to energy and stress must also account for light and binding energy.

Neutrino flavor, established as the label assigned by the charged-current interaction, is here a **relational label**: how the neutrino couples, not something it carries on its own. What travels unchanged is the set of mass modes.

**Grip** is the proposed internal mechanism behind a contribution to mass. The two examples that motivated it are the coupling to the Higgs vacuum and dynamical chiral symmetry breaking in QCD. **Drag** is the proposed response of the substrate to that activity. It implies no friction or loss of energy in uniform motion. A law relating the full distribution of energy, momentum and stress to curvature remains to be derived. [Could grip and drag be the same act?](#open-grip-drag)

A whole-number winding of a gauge field in the four-dimensional setting where time is treated as a direction of space, established as the instanton and counted by the topological charge, is here a **twist**. A twist is an event, not a lasting pattern, so it is kin to a **closure** without being one. Strong twists make a collective change of chiral face possible for the light quarks and are the leading candidate for what builds the strong grip. Weak twists cannot do that and change the count of matter particles instead. The established over-the-barrier crossing of the weak field, the sphaleron, keeps its established name. Whether the two grips are one mechanism at two depths or differ in nature by depth is open, and both leanings are recorded.

A neutrino that is its own antiparticle is a **Majorana fermion**. The framework reads this possibility as the **unbranched knot**, where the two halves of the first lean rejoin. That geometric interpretation remains conjectural even if neutrinoless double beta decay is detected. No minimum decay rate has yet been derived here.

The place where a particle and its antiparticle still fit together, for which established science has no term, is here the **seam**. The Majorana neutrino is read as the **closed seam**, the one knot that sits on it. Charged particles are read as the seam **held open**, with charge as a signed label whose contributions can cancel, as they do in the neutrino, rather than as a measure of distance. Mixing is read as the seam's **jagged edge**, the place the matter and antimatter imbalance leaks through. The regime the standard seesaw leaves empty between the visible neutrino and its heavy partner is here the **buried regime**, too strained to hold anything stable. It is a claim about persistence and is to be tested by stability, not by level spacing. All of these are the author's conjectures. Their hooks are the established and proposed physics named in the seam subsection.

The Pati-Salam reading of leptons as quarks of a fourth color keeps its established description, the **fourth color**, and is proposed theory. The breaking of four colors to three, in which leptoquarks become heavy and the surviving gluons cannot see the lepton, is summarized here as **the force splits, not the particle**. Reading that split as a difference of depth is this framework's interpretation.

The large measured lepton mixing compared with quark mixing motivates the term **native ringing**. Its proposed explanation is **anchor matching**: partner families with similar kinds of anchoring might line up more closely. A second candidate, **color forbids**, holds that only the uncolored fourth face can take a Majorana mass at the four-color break, flattening the neutrino mass ladder and allowing large angles. Color acts alike on the three quark families, so small quark angles still need a family-dependent alignment. Mixing belongs to a pair of sector bases, not an isolated knot. Neither the relative alignment nor the mass ladders have been derived from anchoring.

The essential honesty of this table is that each established term is real, rigorous, and independently accepted, and each describes its own domain without reference to the others. What this framework adds, and what has no established name because established science does not assert it, is that these are one recursive structure seen at different depths. The separate names are inherited and correct. The single word tying them together is the conjecture, and only that tie belongs to this framework.

## Appendix C: What would prove this wrong

To move from a thought experiment to a physical theory, this framework must survive these failure conditions. They are stated as conditions that would kill it, not as conditions it expects to pass.

<figure id="fig-039" class="fractus-figure" aria-labelledby="fig-039-label">
<img src="assets/figures/v7/fig-039.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Test Map" />
<figcaption><span id="fig-039-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 039</span>Test Map</span> From the proposed substrate to a testable output. The framework must specify its dynamics and produce a quantitative comparison.</figcaption>
</figure>

**Can it be built at all?**

1.  **Consistency.** Negative-energy excitations, instabilities, or an ill-posed initial-value problem would rule out the mathematical realization of the model.

2.  **The dark sector.** Failure to derive a mode with near-zero sound speed, one that clumps cold and independently, rules out this realization of the geometric dark matter proposal.

3.  [**Generations.** Failure to derive exactly three low-energy families with the correct properties, while avoiding extra light families, rules out the chosen structure. The present vortex benchmark supplies a mode count at specified winding. A dynamical selector and its light spectrum remain to be derived.]{#appendix-c-3}

    [Mode count and selection evidence](#generation-selection-evidence)

4.  **Light speed.** Derive the vacuum propagation speeds and compare any predicted dispersion with timing observations. If the underlying dynamics break Lorentz symmetry, show why quantum corrections keep the observable effects small. [Collins and colleagues](https://arxiv.org/abs/gr-qc/0403053) explain why a high energy scale alone can fail to protect low-energy physics. An unavoidable violation of experimental bounds rules out the proposed dynamics. A missing calculation leaves the test open.

5.  **Chirality.** Failure to realize a chiral sector in the substrate's formal construction rules out the model, because the weak force's maximal parity violation is established and must be reproduced.

**Does the universe agree?**

6.  **Precision gravity.** Unavoidable violations of equivalence-principle tests, solar-system measurements, binary-pulsar timing, or lensing constraints rule out the proposed large-scale limit.

    **If a gravity model proposes a massless spin-two quantum,** check whether it carries energy and momentum described by a conserved stress tensor with Lorentz-covariant physical matrix elements. Under those conditions the [Weinberg–Witten theorem](https://doi.org/10.1016/0370-2693(80)90212-9) obstructs the proposal. Identify precisely which assumption fails in any proposed escape. This conditional test leaves the nature of the substrate open.

7.  **The acceleration scale.** A specified shared-parameter law is ruled out if its independently derived coefficient or redshift dependence disagrees with observation over its stated domain and uncertainties. The cosmic quantity and coefficient have not yet been selected or derived here, so the scale coincidence alone is not a numerical prediction.

8.  **Cluster collisions.** Failure of the condensate to reproduce observed lensing offsets in cluster mergers rules out this dark sector realization.

9.  **Overturn and the Higgs.** If the framework's reading of a hidden overturn beneath matter mass predicts any departure from the measured mass-scaled Higgs decay branching ratios, or from the measured W to Z mass ratio, it is ruled out. The reading must reproduce the Higgs mechanism's numbers exactly.

10. ::: {#appendix-c-10}
    **Anchor matching.** A specified anchoring law is ruled out if its independently derived relation between the anchoring of partner families and their relative mixing disagrees with the measured quark and neutrino mixing matrices, using the same observable and allowed uncertainties. No such quantitative relation has yet been derived here.

    [Conditional light-matrix test](#solar-rule-evidence)
    :::

11. **The unbranched knot.** A specified realization is excluded if its independently derived decay rates, after allowed cancellations and nuclear uncertainties, are excluded over its entire stated parameter domain. This requires a positive minimum rate within that realization. No such minimum has yet been derived here, so present null results cannot by themselves exclude the general geometric reading.

12. **Signaling and Bell correlations.** A specified realization must reproduce the observed Bell correlations and keep each observer's local probabilities independent of the distant measurement setting. A model that predicts a detectable dependence fails the no-signaling requirement. Both properties need to follow from its rule for joint outcomes. Reading entanglement as an influence carried through the channels would predict such a dependence, so that reading is ruled out however the channel is described.

13. ::: {#appendix-c-13}
    **The phase-clock interpretation.** A specified physical clock model is ruled out if its calibrated predictions disagree with measured proper-time intervals or gravitational redshift, or imply composition dependence beyond allowed uncertainties. The ordinary mass-phase correspondence on a supplied metric is recovery, not a derived substrate clock. No independent substrate clock law or metric has yet been constructed here.

    [Clock controls](#clock-controls-evidence)
    :::

14. ::: {#appendix-c-14}
    **One grip at two depths.** The Higgs and strong grips may express a common structure at a deeper level. The question is which features they share and what produces their differences. A composite Higgs is one possible realization. It can be tested once a model specifies an observable effect and how large it should be. Elementary-like results that exclude the specified Higgs deviations or new-sector signals would rule out that realization. The precision and energy reach of the test depend on the model.

    [Thermal and quark-mass comparisons](#thermal-comparison-insert)
    :::

15. ::: {#appendix-c-15}
    **What builds the strong grip.** If controlled lattice comparisons show that instantons account for only a minor share of the near-zero quark states that sustain the condensate, the reading of twists as the main builder of the strong grip falls. The condensate itself would still stand. Finding those states clustered around topological structure would not settle the question alone, since instantons, vortices and dyons are all topological. Task 35e records why controlled comparisons are hard.

    **Depth versus scale.** For the proposed relation between the Higgs and strong grips, specify a gauge-invariant observable and predict how it changes when the nesting changes at fixed renormalized quark mass and momentum. If ordinary QCD reproduces the predicted difference within the stated precision, the proposed discriminator fails. The aligned dressing curves give a comparison across different quark masses in a gauge-fixed calculation. A model still has to specify the change of nesting and derive its observable effect. Keeping both leanings open changes what condition 14 stakes. Continued elementary-like Higgs behavior can exclude realizations with detectable compositeness. Testing the second leaning still requires an independent depth discriminator. That makes the mass story harder to rule out on this one test, and it is stated here so the reader can weigh it. The two leanings are kept because the aim is to find the underlying nature, not to protect a preferred answer.

    [Aligned dressing comparison](#strong-grip-insert) · [I.6 · Winding and spectral controls](#qcd-vortex-evidence)
    :::

16. ::: {#appendix-c-16}
    **The seam.** A seam realization is excluded if the measured ordering and mass constraints, together with its predicted phase relation and decay mechanism, imply rates that the experimental null results exclude throughout its allowed range. Inverted ordering gives a positive effective-mass floor in the three-light-Majorana exchange benchmark. The corresponding rate floor assumes light-exchange dominance and an isotope-specific range of nuclear inputs. Normal ordering allows complete cancellation in that benchmark, and the tilted mass-term example retains cancellation under individual oscillation angle bounds. A null search can exclude a realization only if its full rate stays above the experimental upper limit throughout its allowed domain, accounting for joint oscillation constraints, nuclear uncertainties and any other predicted decay amplitudes and their interference. The condition tests the self-mirrored seam through a specified decay mechanism and its allowed rates.

    [The seam passage](#seam-double-beta-insert) · [Appendix I.1 evidence](#seam-double-beta-evidence)
    :::

17. **The leak as a jagged edge.** The leak reading points to a large crack on the self-mirrored side. A small measured leptonic CP phase would weaken it. It becomes a failure condition only once the reading predicts a size for the phase, which it does not yet do. Derive an allowed interval for a CP-odd invariant and compare it with oscillation data. Use a separate decay and early-universe calculation if the same mechanism is proposed to account for the matter surplus.

## Appendix D: Where this could be pushed

The framework is designed to recover standard large-scale results. Its possible distinguishing claims still need construction: a shared-parameter acceleration law, a selector for three families, a physical turning beneath the mass-related phase, protected identity with separate persistence, and a formal action. The steps below record those tasks rather than quantitative predictions already obtained.

<figure id="fig-040" class="fractus-figure" aria-labelledby="fig-040-label">
<img src="assets/figures/v7/fig-040.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Research Dependencies" />
<figcaption><span id="fig-040-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 040</span>Research Dependencies</span> Selected research dependencies. Closure, symmetry and couplings must constrain the possible quantitative predictions.</figcaption>
</figure>

1.  **Define the action.** Specify the substrate's degrees of freedom, symmetries, state space, energy functional, and coarse-graining map, adopting the tensor-network dictionary explicitly.

2.  **Confront chirality.** Recover the weak interaction's measured chiral couplings. For any proposed discrete regulator, state its locality, spectrum and symmetry assumptions and compare the relevant lattice doubling theorems and domain-wall/overlap alternatives. Apply the separate chiral tensor-state obstruction only if the representation meets its hypotheses. Appendix A, 'Weak chirality on a discrete substrate,' gives the distinction. No working Fractus weak-sector construction has yet been supplied.

3.  **Construct the condensate.** Build a toy model to confirm whether a near-zero-sound-speed clumping mode can coexist with a massless sector. Test whether a keV-scale unanchored knot, the sterile neutrino of the dark sector section, can play this role within the allowed window.

4.  **Derive the coefficient.** Derive the exact number relating the galactic acceleration scale to the cosmological one.

5.  **Test against the oldest light.** Derive the perturbation equations for the condensate and test whether they reproduce the observed acoustic peaks quantitatively.

6.  **Recover the atomic symmetry.** Reconstruct Fock's projection until it can be pictured rather than merely cited. Establish, for this framework's own use, the distinction between an invariance group acting within one level and a dynamical group whose operators step between levels, since a generative grammar requires the latter. Then locate the diagonal ladder operator where the n plus l ordering originates, and ask whether the substrate admits its own counterpart. The decisive question is whether that ladder structure is recursively generative or merely hierarchical, because only the first earns the fractal language.

7.  **Test the windfold conjecture.** Determine whether nuclear shell structure is the atom's SO(4) symmetry carried by windfold into a higher-dimensional, symmetry-broken form. The concrete point of entry is the interacting boson model, whose accepted fits already use U(6), SO(6) and SO(5). The task is to test whether those can be derived as a windfold of SO(4) into a higher order, with the roughly million-fold energy jump read as the cost of the windfold.

8.  **Locate the windfold across the three levels.** Determine where the windfold sits among the atom, the nucleus, and the nucleon. The cinch that gives a nucleon most of its mass lives inside the nucleon. The shell structure the windfold conjecture describes lives one level up, in the nucleus. Ask whether the windfold belongs to the nucleus, to the nucleon, or across both. Ask how the confined structure inside each nucleon shapes the binding between nucleons, and what observation would distinguish these readings. Until a bridge is found, keep the shell-windfold conjecture and the cinch-fraction idea separate.

9.  **Correlate the two ladders.** Find the transformation carrying the clean electron energy ladder into the irregular nuclear one. Consistent with the windfold conjecture this should not be sought as two projections of a single four-dimensional set, since the nuclear side is posited to occupy a higher dimensional order. It is a cross-dimensional relationship, and the transformation is the windfold itself. Reading the selection rules on both sides as return conditions constrains the map from each end.

    Three open lines of inquiry follow. None is yet an independently derived windfold test.

    **9a.** Find a way to test whether the nuclear ladder carries the signature of windfold. Simple fractal dimension will not do it, since even the ideal hydrogen level set has fractional box dimension. A finite measured table has dimension zero. The test has to predict something controlled ordinary dynamics would not already produce; define the spectral object and limiting procedure before choosing a statistic.

    **9b.** Some families of Kleinian groups have sharp changes of limit-set behavior as parameters vary. No such family or confinement parameter has been selected here. If one is independently derived, ask whether its spectral consequences distinguish nuclear shape transitions from their established nuclear-structure explanations.

    **9c.** A vocabulary pin, to avoid reinventing existing language. The conformal group central to the holographic correspondence and to the conformal bootstrap is the same Moebius family, and it already appears in this document's sources. The existing language for dimension changing under conformal maps, and for conformal symmetry breaking, should be learned from that literature before any independent formalism is attempted.

10. **Relate the leptons to the core structures.** Develop rigorously how the lepton generations relate to nuclear and quark structure, treating the tau's hadronic decay, the only lepton decay crossing into strongly interacting matter, as the established anchor. Ask whether the three-generation limit follows from a depth cutoff.

11. **Explore the quark ladder as a parallel recursion.** Examine the heavier quarks as a single quark harmonic at candidate deeper levels. Explain the asymmetry in the last generation, the bottom just barely binding while the top decays before any bound state can form, as the fine structure of persistence failing at maximum depth.

12. **Understand the W at the boundary.** In [the muon comparison](#w-orientation) the ordinary weak current already transfers the orientation that our proposed reorganization must preserve. Find an observable that forces a difference. For the tau, calculate how strongly the proposed junction feeds the color-singlet quark current relative to the lepton route. The ordinary W has a universal gauge coupling. If we allow [additional local interactions](https://arxiv.org/abs/2112.02087), their strengths can change the hadronic fraction even at fixed masses. The geometry has to fix or exclude them. Opening a decay route by itself leaves the [fourth-state question](#generations-insert) open.

13. **Overturn and cinch: one grip or two.** Decide whether a lone knot's overturn and a hadron's cinch are one mechanism at two depths, as the overturn section leans, or two mechanisms that must be kept apart. Keep the overturn wording scoped to matter knots until this is settled. If one, show how the electron's mass can be read as a very shallow cinch hidden below the scale at which the electron looks point-like, how the Yukawa hierarchy emerges from it, and which cycle a cinch carries: circulation, breathing, or something else. If two, keep the mechanisms apart throughout. The glueball is the hinge case. Its identification alone would not show that a cycle is absent, so the task includes naming observables that would distinguish one grip from two. An explicit change of description, or a limiting relation, is needed before claiming one grip. The strong side now supplies a second discriminator. Twist-only models give the grip without the cinch, and lattice low-mode removal gives the cinch without the grip, so the task must treat the strong grip and the cinch as separable but possibly related, and say which holds: one causes the other, both share a deeper origin, or they only coincide. Failure condition 14 gives one test: a composite Higgs.

14. []{#turning-question}**Extrapolate the overturn to the other turnings.** The [two-circle calculation](#light-charge) links electric charge and the rotation sign only after an interaction and a level have been supplied. What would select both? Treat mass, charge, color, and spin as rotations on separate axes of the topology at different dimensional orders, and ask the following. Can the four be ordered by dimensional order? Do charge quantization and the three values of color fall out as return conditions on continuous rotations? Are the overturn and the spinor double cover one object? How are the distinct charged- and neutral-current chiral couplings recovered? Can one loading law recover the equivalence principle for elementary mass, binding and motion without assuming that every massive state has the same physical turning?

15. **The W and Z.** Decide whether the masses of the W and Z come from a windfold of their own or from something closer to the standard account of absorbing the vacuum's resting value. The carriers do not come in generations, so they live on a different axis from the matter ladder, and the framework must say what that axis is.

16. ::: {#appendix-d-16}
    **Mixing as alignment.** Explore anchor matching rather than anchor counting: can a law for the anchoring of the up/down families and charged-lepton/neutrino families determine their relative bases? Link this to the mass-ratio and profile-selection questions in task 29. Define a comparable CKM/PMNS observable and retain charged-lepton flavor-changing decay limits as separate constraints. The weak mixing angle is a separate gauge-sector quantity; any proposed common origin must be derived. Recover the mixing angles and CP phases without fitting the desired alignment into an undefined anchor rule. This remains an open deep-dive thread, not a selected quantitative model. Task 39 holds the rival candidate, color forbids.

    [Light texture evidence](#solar-rule-evidence)
    :::

17. **The unbranched knot and leptogenesis.** Follow the neutrinoless double beta decay searches and the measurements of CP violation in neutrino mixing. If the neutrino is Majorana, develop the reading that charge is what branches the shape and that the neutrino is where the branches rejoin. Then ask whether leptogenesis, with the heavy seam-sitting partner as the deepest configuration, can be stated in the framework's language as the mechanism that pays the first lean's debt. Tasks 40 to 43 carry the seam conjectures built on this reading, and task 46 the experiments that bear on them.

18. **The first number.** Attempt the Koide relation among the three charged lepton masses from depth. Specify the mass convention before comparing with the pole-mass benchmark. Explain how the relation survives radiative corrections. Record every failed attempt.

19. **Probe the tangle of conduits.** Study heavy quark-antiquark spectroscopy as the cleanest established window onto the confining string, and the four-quark, five-quark, and pure-field states as the open frontier where the binding field may itself be taking on structure. Ask whether the compact-versus-molecular debate is the bonding section's one-center-versus-two-center completion question at one depth down.

20. **Keep observational comparisons dated.** Higgs-to-muon decays have evidence-level measurements; measurement is not the same as a five-sigma observation or a direct image of an overturn. Higgs data constrain the trilinear self-coupling, but a nonzero value is not established in the checked fits, and the constraints depend on other coupling assumptions. The muon magnetic-moment comparison depends on the chosen theory prediction and hadronic inputs. Preserve those dependencies, the cancellation and nuclear assumptions in double-beta searches, and composition uncertainty for glueball and exotic candidates. Refresh primary results before a later publication. None tests a Fractus number that has not been independently derived.

**A pinned question on the naming of the mechanism.** Fold remains the general image. Depth labels the discrete level. Windfold names the passage between depths, the tide winding in across a dimensional order. Overturn names the proposed turning within one depth. Whether **advolution**, from *advolvere*, should replace windfold remains open. It carries the winding-toward sense more directly, at the cost of the plain word's immediate meaning.

**A pinned question on what the oscillation really is.** The triad-and-ringing image raises a question worth holding: is neutrino oscillation literally a multidimensional ringing of one object through its own modes, rather than merely like one? In this framework, where a particle is a standing pattern in a folded geometry, the mass states would be the true vibrational modes of that pattern and the flavors would be particular combinations of them, which would make the musical analogy not a teaching aid but a close description. The overturn section sharpens this: the mass states would have distinct phase evolutions; a physical overturn beneath them remains conjectural. Two pictures must be kept apart. In the first, three fixed mass modes are superposed throughout, and only their phases change. In the second, the neutrino jumps from depth to depth in sequence. The established physics is the first. A successful model would have to reproduce both the phase evolution and the coupling strengths between each mass mode and each charged lepton, and ask whether the slight mass differences that set the ringing rate fall out of depth. Flagged as a pin, not a claim.

21. **Entanglement, if and when it earns its place.** The entanglement-and-geometry program is corroborating company for this framework's suspicion that geometry is woven from something more basic, and it is the natural home for the Stiffness idea, read as local entanglement density. It is recorded here as kinship, not as support, and deliberately not built into the main argument. Its status, in three tiers, so that it is never overstated.

Shown as mathematics, in holographic model universes with a negative cosmological constant: the entanglement across a boundary region equals the area of a minimal surface hanging into the bulk. Dialing down the entanglement between two halves of the boundary stretches and then pinches the bulk space connecting them. Small changes in entanglement matching small changes in energy reproduce Einstein's equations to linear order. A version of that last result exists without holography, treating gravity as thermodynamics on local horizons.

Conjectured: that any of it applies to our universe, which has a positive cosmological constant and no working holographic dictionary. The proposal that entangled particles are joined by tiny wormholes is a slogan with supporting calculations, not a theorem. The tensor network picture, where depth of the network is the extra dimension, is a demonstration that it can work, not a proof that nature does it.

Not shown at all: that entanglement explains the distance between two ordinary electrons. The area law is about fields across a surface, not about two knots.

The honest line: established physics has shown that connectivity of state can be geometry. It has not shown that it is geometry here. For this framework the relevant consequence is the guard drawn in the knots section. Entanglement belongs to the shape, never to the channels.

22. **What distance is.** If a calibrated mass-related phase reads proper time, distance still needs its own account. Ask what surface a photon reads, whether it is what the entanglement program calls connectivity of state, and whether the interval can be derived rather than supplied. Comparing phase counts assumes a way to compare paths; this assumption is a debt, not a solution. The time section's radar reading supplies one answer: distance is the count a coil makes while light goes out and comes back. What remains is why the links take their pattern, which task 36 sets out.

23. **The slicing problem.** The mass-related phase gives a single-state correspondence with proper time after calibration. Gravity needs a regional description, and relativity forbids a preferred global slice along which to sum counts. Make the author's instinct about intrinsic relativistic structure into a construction: obtain a covariant regional quantity from local clocks, or revise the interpretation. How far a clock reading can be carried deep inside a black hole remains part of this regional-clock question. The coil picture compares counts only where strands meet, which needs no preferred slice for the comparisons themselves. A covariant regional quantity is still owed.

24. **The emission pass.** The recoil subsection ran absorption in detail and emission by reversal. Run emission in the same detail, in particular the question the author raised: that the photon is emitted by the harness and not by the electron, and whether the harness's reorganization has a structure of its own in the framework's language that the absorption account does not reveal.

25. **The bottom of the well.** Test the proposed loss of organized turning in strong curvature before assuming any cascade or ordering of species. A Compton length is not automatically a knot size, and failure of a one-particle description does not establish a stopped clock or lost rest mass. If a consistent model yields an unwinding threshold, derive its energy accounting and any dependence on what fell in. Compare with the gravastar, bounce and fuzzball pictures while keeping their different assumptions distinct. No interior-clock law is yet supplied.

26. **Five dark matter strands, kept separate.** The author wants these held apart until there is reason to join them.

    1.  **The unanchored knot.** The keV sterile neutrino of the dark sector section. Cosmic.
    2.  **The persistent response.** Early-universe energy wound into the substrate, born as a reaction and living on as a source. Cosmic. Speculation, recorded in the dark sector section.
    3.  **The core condensate.** Dark matter changing phase at extreme density to stop a collapse and keep the density finite. About black hole interiors. No published version of a dark matter core of this kind has been found. The closest mainstream models, gravastars, have vacuum-energy cores that behave like dark energy, not dark matter. It must remain cold and collisionless on large scales, so any phase change would happen at extreme density only.
    4.  **The imprint.** Knots that lose their organized turning deep inside leave their energy imprinted on the substrate, permanent, no longer turning, still carrying weight. The author's image is a tattoo on the substrate. The crease is already the record of a fold, and an imprint is the same kind of record left by a knot that unwound. It may connect to strand 2 as an imprint made in the early universe instead.
    5.  **The edge.** An alternative to 3 and 4: the bottom of the well is not stored energy at all but the substrate's own curled-back boundary, pure shape with no before or after.

    Strands 1 and 2 describe dark matter in space. Strands 3, 4, and 5 describe the bottom of a black hole. Whether they meet is the open question. The suggestion that dark energy and dark matter meet at the core, with the resting tension peaking there, belongs here as a question. Any imprint version must clump cold and early and move with galaxies when clusters collide.

27. **Abell 520 and the multi-merger question.** Could the substrate respond differently in a collision of several groups at once? Abell 520 shows a disputed dark clump left behind with the gas. Most collisions show the opposite. The framework neither builds on this case nor dismisses it. A cleaner lensing map of Abell 520, or another multi-group merger showing the same pattern, would settle whether it is an artifact or a real exception.

28. **Merging black holes and the cascading condensate.** When galaxies merge, their central black holes pair and combine. Each merger would press two condensate cores together, and the condensate might cascade into deeper layers that reshape the surrounding substrate. The mechanism is unknown. The established context: pulsar timing data show evidence for a background of low-frequency gravitational waves consistent with supermassive black hole pairs, and pairs tend to stall about a parsec apart, the final parsec problem. A 2024 calculation found that self-interacting dark matter can carry pairs through the stall where collisionless dark matter cannot. Others say no exotic physics is required, and future pulsar timing data could decide. The tension for this framework is that colliding clusters cap how strongly dark matter can scatter off itself, so a condensate that grips itself only in extreme cores is the version that might fit.

29. ::: {#appendix-d-29}
    **The proportion question.** The gap the opening's reading of discreteness leaves is not why there are jumps. In a self-similar shape the real question is why each copy is the size it is compared with the last. Several unexplained proportions sit side by side: the Koide two-thirds among the charged lepton masses, the blend recipes of the three neutrino flavors, the much smaller quark mixing, and the fermion mass ratios and phase rates. Standard physics measures each and has no reason for any of them. They are all mixes and ratios of the same kind, which suggests something intrinsic underneath. The caution: patterns can line up by chance, and the real test is predicting one before it is measured. The specific open thread is anchor matching: what jointly selects the mass ladders and the relative alignment of partner families? Coordinate it with task 16; neither a simple anchor count nor a fitted mass pattern supplies that law.

    [Flavor wall holdouts](#appendix-k-flavor-wall)
    :::

30. ::: {#appendix-d-30}
    **What exactly is protected.** A charge label is not the whole configuration. Specify the field space and its boundary conditions before naming any invariant. Then ask which invariant that space allows: a winding number, a degree, a Hopf charge, or something else. Carry the pinned choice with it: whether the orientation is arrow-like only where charge lives or everywhere, and what the crease keeps of its direction. The current statement is only that signed charge requires an arrow-like orientation at some depth.

    [Fixed-charge and winding checks](#generation-selection-evidence)
    :::

31. ::: {#appendix-d-31}
    **What persistence requires.** Compare the proposed balance roles, two inward and two outward, against what can be exactly conserved and what only approximately. When a configuration is squeezed, what is held fixed: spatial winding, a conserved flow, or an approximately conserved oscillation? Each gives a different response and a different way to fail. State whether every configuration in the framework is metastable or only the ones considered so far, since some model solutions are stable outright. And state, as the author's choice, whether the resting state of the substrate is a static shape or a preferred stationary organization of the restless tide.

    [Stationarity and persistence checks](#generation-selection-evidence)
    :::

32. ::: {#appendix-d-32}
    **What selects depth.** Gather prior art on discrete mode selection at a fixed protected identity, kept separate from the selection of geometric size. Test a two-stage hypothesis. First derive a return condition and determine which patterns it allows. Then determine which allowed patterns persist and how they appear in the low-energy spectrum and the weak current. Test whether the self-similar proportions in task 29 follow from those dynamics. The model must recover the three observed light families and account for the masses and weak couplings of any further states.

    Draft evidence for D.30--D.32
    **Protection and mode count.** In the one-scalar Abelian Higgs vortex with Jackiw--Rossi coupling, winding 1--4 gives the corresponding number of real chiral zero modes. The multi-unit cases have comparable binding preferences near critical coupling. At winding three the radial probe gives two equal response eigenvalues. The mirror-related full-line replicas have zero net chirality. A physical three-family construction still needs flux selection, a check of additional low-lying massive modes, and a gauge and anomaly embedding. [Vortex checks](evidence/vortex-benchmark-report.html) · [Replica check](evidence/common-background-report.html)

    **Persistence at fixed charge.** A separate Hopf calculation gives a stationary 151³ field with independently checked geometric charge. Its comparison number remains stencil-dependent. Charge-two tests also show finite-box and grid effects. Stationarity addresses the configuration at fixed charge. A decay width or a selector requires its own calculation. [CALC-001](availability.html#research-archive) · [Charge-two audit](evidence/charge-two-stability-audit.html) · [I.5 · Persistence example](#i.5.-stability-in-a-continuous-depth-coordinate)

    **Accessibility.** The charged result is a partial width for an assumed mass and current. In the separate two-pin loop, three identical translated contacts leave at least 13.38% of their average squared overlap above mode three. That bound includes the whole higher tower. The propagation comparison varies the fourth phase separately and also compares with a conditional three-mode projection. These controls use a toy vacuum evolution and leave detector rates open. [Charged pole and threshold](evidence/fourth-charged-fold-results.html) · [Neutral overlap and phase checks](evidence/seam-contact-results.html)

    [Back to Three generations](#generations-insert) · [C.3 · Failure condition](#appendix-c-3)

    [Three families and a fourth state](#generations-insert) · [Compare fourth-mode propagation](fourth-neutral.html)
    :::

33. **The two descriptions of the crease.** The crease is described as the path a windfold traces and the record it leaves in the lower order. It is also proposed as the visible core of the orientation field that carries a protected count. Specify how one object can be both, or decide that they are two things that coincide only in some cases. Both descriptions are kept until then. The weave between nucleons adds a possible discriminator: is it the crease extending outward, a record left by one, or something else? This example supplements rather than replaces the path/record versus orientation-field-core question.

34. **Circulation, breathing, and shared dynamics.** Follow the vorton and oscillon literature in Appendix E. Ask whether one tide dynamics could produce protected spatial organization and long-lived cycling as distinct aspects, and whether the known approximate correspondence between breathing and rotating configurations has a counterpart in three dimensions. Agreement with an established equation would count as recovery. A claim to explain its parameters would need a further result.

35. ::: {#appendix-d-35}
    **What builds the strong grip.** Read 't Hooft's 1976 papers and Schafer and Shuryak's review before drafting further. Then six questions.

    [Matched projection and spectral comparisons](#qcd-vortex-evidence) · [Gauge-group, twist and Fisher-zero research controls](qcd/review.html#confinement-study)

    **35a. The curve.** For each quark, take the dressed mass across resolution and subtract the bare part, leaving only the dynamical part. State the gauge, the scheme and the scale, and say whether the chiral limit was used. Use the dressed mass function, not constituent masses from hadron models. Look at the shapes side by side without assuming what they mean. The author's first numerical pass, in November 2026, found the light-quark dressing consistent with established dynamical chiral symmetry breaking and no quantitative evidence for a further mechanism. That result stands as the baseline.

    **35b. Where the twist lives.** Twists exist only in the setting where time is a direction of space. Is that setting the hidden order the overturn is proposed to turn through, or only the same mathematics used twice? Any argument built there must survive the return to ordinary spacetime, where the two parts of the split are conjugates.

    **35c. Depth or scale.** State what would distinguish two grips that differ by depth, taken as a dimension in its own right, from two grips that differ by scale alone. Name an observable or drop the distinction. The range of momentum over which the strong grip fades is the first place to look. A scale at which the Higgs grip fades, if one exists, is the second.

    **35d. The size that gets chosen.** A classical twist costs the same at every size. The quantum theory selects one. Decide whether that belongs with the proportion question of task 29.

    **35e. The rivals.** Follow center vortices, monopoles and dyons far enough to know which of them, if it won, would change the picture here. The dyon programs matter most, because they aim at the grip and the cinch together. Controlled comparisons are hard. A method that identifies or suppresses instantons may also change vortices and dyons, and then a change in the condensate cannot say which structure was responsible. A test of failure condition 15 has to show that its method separates them.

    **35f. The two twists.** The strong twist makes a change of chiral face possible. The weak twist changes a count. Ask whether the lean alone accounts for that difference, and whether the strong sector's refusal to lean, recorded in Appendix G, follows from its twists touching both faces alike.
    :::

36. ::: {#appendix-d-36}
    **The pattern of the links.** The time section reads time as the turns light pairs between coils, and distance as a coil's count during a light round trip. Established relativity takes the pattern of those links as an input. Fractus would need it as an output. Six properties, each to be derived rather than assumed:

    **36a. The links combine by the Moebius rule.** Stretch factors along a line multiply, and non-collinear changes of state leave a rotation. Foothold: the Lorentz-Moebius identity and the crease's moves. Ask whether the crease's moves and the link rule are one structure.

    **36b. One speed for every link.** Can a single light cone follow from the dynamics? If a finer ripple resolves deeper, explain why the travel speed in vacuum stays the same within measurement limits. Check the stability of the answer under quantum corrections. See C.4 and [the travel-time estimate](#light-timing-test).

    **36c. Locally the same.** In any small region the cones look as they would without gravity. Grip-loading must tilt cones across a region without distorting the cone at any point.

    **36d. The tilt follows a law.** Einstein's equations tie the tilting to energy, motion and stress. State how the turns on nearby coils reshape the links between them. This is the gravity section's missing law in link terms, and the hardest of the six.

    **36e. One scale for every coil.** Electron, proton and atom coils, cinch included, must read one scale off the same links. Failure conditions 6 and 13.

    **36f. No hidden now.** The first branch of the grain must stay invisible to every link and comparison of coils. The second branch carries no such condition. Treat this as the first discriminator between the branches, not as a verdict.

    Two further threads belong here. Whether the Thomas turning and the overturn are an echo across depths, the same kind of turning made by combined changes of state at two scales. And whether motion and curvature, two ways of collecting the same Moebius moves, are two aspects of one thing in the fabric.

    [Clock calibration and counter checks](#clock-controls-evidence)
    :::

37. ::: {#appendix-d-37}
    **What picks out the crease's moves.** A fractal edge needs a fixed set of moves. Candidates: confinement, and closure read as confinement seen whole. Guard against the explanation that fits anything: closure must rule things out. Apply discreteness tests such as Jorgensen's inequality to candidate sets of moves, and ask whether the sets that pass line up with observed counts, such as three generations and eight gluons. Separately, give the physical reason the crease would follow these moves at all, since sharing a family of moves is not being the same thing, and state how a pattern on the skies becomes a channel in the shape. Twistor theory is precedent for the second question, not an answer.

    [Finite-window scaling control](#clock-controls-evidence)
    :::

38. **The fourth color in the channel picture.** Learn the Pati-Salam model and its SO(10) completions before laying a recursive reading over it. Then ask whether the force splitting, not the particle, can be stated as a windfold: the four-color channel read at coarse depth as eight gluons plus heavy leptoquarks. Say what the framework adds beyond renaming. Keep the constraints in view: leptoquark limits from rare kaon and B decays, the mirror carrier's collider limits, and proton decay. If pursued, check separately whether the one shared background can fix the ratio of the heavy neutrino and heavy carrier masses, task 47.

39. ::: {#appendix-d-39}
    **Color forbids.** Find one structure that produces the lepton angles, about 45, 33 and 9 degrees, and the quark angles, about 13, 2 and 0.2 degrees, together rather than as two separate fits. Compare it with anchor matching in task 16 and decide whether they are one idea seen from two ends. Color alone acts alike on the three quark families, so the structure must include a family-dependent alignment. Appendix I.4 gives the alignment exercise.

    [Relative orientation and CP holdouts](#appendix-k-flavor-wall)
    :::

40. **No before and after.** Give a reason, beyond preference, why the neutrino side is the root. Name something the inverted reading predicts that the standard reading does not. Until then the two readings are the same mathematics described in different orders. Appendix I.2 and I.3 show where a seam condition would enter.

41. **The buried regime.** Say why the regime between the self-mirrored neutrino and the stable strong-force structures can hold nothing stable. Predict a pattern in the mixing angles, or a feature at the edges of the seesaw gap, that a broken flavor symmetry would not also give. Coordinate with the proportion question, task 29. Test the claim through persistence, with mode lifetimes or a linear stability spectrum of the fold's resting solutions, not through level spacing. Appendix I.5 gives a continuous example.

42. **The size of the leak.** Say how a fluid transition fixes the size of the CP phase, and why the quark leak is so much smaller than the lepton leak appears to be. Appendix I.4 compares the invariant at equal phase.

43. **Charge as the seam held open.** Test the reading against the closure task, task 30. Can a signed label, built from contributions that can cancel, produce thirds for three colors and whole numbers for the fourth? Appendix A records the anomaly result that ties thirds to three colors, which any such account must recover rather than assume. Say why the closed seam is the neutrino and not some other neutral configuration. Ask whether color charge, also a branching, is a second seam at a different depth. Appendix I.2 and I.3 give the phase and overlap examples.

44. **The threes as symmetry-class selection.** The number of colors selects the chiral random-matrix family of the quark near-zero states. Ask whether the recurring threes, colors, generations and light neutrinos, are selections of this kind rather than counts to be derived one by one. Three generations give too few levels for spacing statistics, so the test must come from somewhere else.

45. **Where universality stops.** In QCD Dirac spectra, chiral random-matrix behavior holds only below the Thouless energy. Above it the specific dynamics show. That boundary, on real lattice data, is a place where the claim that the deviations carry the details can be checked rather than asserted. Appendix I.6 gives the ordinary four-volume scaling, which a depth residual must survive.

46. **Experiments that cut into the seam.** Track these, dated as task 20 requires. Neutrinoless double beta decay (LEGEND, KamLAND-Zen, nEXO) bears on the foundation of every seam reading. The leptonic CP phase (DUNE, Hyper-Kamiokande) bears on the leak. The mass ordering and absolute mass (JUNO, KATRIN, cosmology) set the double-beta target, and recent cosmological limits press close to the floor set by oscillations. Proton decay (Hyper-Kamiokande, DUNE) is the generic test of unification. Leptoquark and mirror-carrier searches at colliders, with rare kaon and B decays, test the four-color and left-right structure directly. Appendix I.1 gives the benchmark bands and the floors under seam-restricted phases.

47. ::: {#appendix-d-47}
    **Tie the two couplings.** In the one-background Pati-Salam benchmark, the same field gives mass to the heavy force carriers and the heavy neutrinos. Separate couplings leave their mass ratios free. Can one Fractus mechanism fix a ratio, or can the seam at least select a heavy-neutrino mass pattern? A permutation-symmetric seam, a member of the known S3 family of flavor symmetries, is a candidate for a nearly degenerate heavy pair, with a split light pair if the Dirac interaction breaks the symmetry. Why the seam would select that symmetry, and why the breaking would mostly enter through the Dirac interaction, remain open. If a near-equal pair is selected, compare its splitting with its decay widths, the condition for resonant leptogenesis. Every route tried so far is partial, and the task stays open. [Appendix J](#appendix-j-can-one-background-fix-the-heavy-neutrinos-mass-task-47) gives the benchmark, the worked tests, and the remaining questions.

    [Mirror scale and branch tests](#mirror-branch-evidence)
    :::

48. **More than one way to return.** State a rule that makes a charged pattern and its mirror distinct while letting a neutral matter pattern coincide with its mirror. Keep the three questions apart: zero charge, sameness with the mirror, and an allowed Majorana mass. The rule must also explain neutral particles with distinct antiparticles. Then ask whether the dynamics of a persistent seam enforce a definite sign on the relevant patterns, as Appendix I.3 frames it.

49. **The overturn as a return.** Develop the reading of each overturn as one completed return, with rate as mass and target as the Dirac or Majorana distinction. Keep it consistent with the held chord. Name something this reading predicts that the fallback, the overturn as a separate mechanism, does not. The neutrino mixing phases and the quark phase are the follow-on deep dive.

### Open questions {#open-questions toc-label="Open questions · living reading list"}

*Reading notes · Updated 21 December 2026 · Draft*

Sometimes the question I’ve been turning over for months has been sitting in somebody else’s paper for twenty years. I like finding out how far they got. Here are three questions I still can’t put down.

**Why do such different wavelengths of light keep pace in a vacuum?** If the fine ripple can feel detail the broad one misses, what keeps their speeds together? [What a difference in arrival times can tell us](#light-timing-test).

**How does confinement emerge as we move to larger distances?** I’d like to follow the field from the short distances where the coupling is weak to the narrow tube that forms between separated heavy sources. [What would three sources tell us?](#open-junction)

**How does continuous motion settle into such precise, discrete properties?** I can see why a loop might have to close after a whole number of turns. What fixes the size, charge and mass of the thing that survives? [What the simplest winding count missed](#one-charge-three-depths).

And then there’s [time](#time-and-the-phase-of-mass). The deeper I dig, the stranger I find those little clockwork dances. How can such compact symmetries describe so many different ways of moving? When I compare two ticks, what am I comparing if time itself is part of the shape? I don’t have an answer.

The eight reading notes below are places to keep looking. Dates refer to first arXiv submissions unless a revision or research release is specified. Each note ends with a test. For one that connects the light experiments, see [one current and three measurements](#light-rates).

#### Could one geometry give us different forces at different resolutions? {#open-forces}

Imagine going all the way round a small circle and finding that the directions you carried with you have turned relative to the ones you left behind. Some directions may come back unchanged. A field pointing along one of those directions can be constant around the circle. A field pointing another way may have to vary as it goes round. That variation costs energy. A low-energy experiment could then see only part of a larger family of fields.

There are two questions here. **What can the experiment resolve? What made the directions turn by that particular amount?** Changing the resolution can reveal a difference that was already there. I want to know how much of the difference the geometry itself can explain.

**Already done in models.** [Kawamura](https://arxiv.org/abs/hep-ph/0012125) showed how boundary conditions in a fifth dimension could leave the particles of a supersymmetric Standard Model on a four-dimensional wall. [Haba, Harada, Hosotani and Kawamura](https://arxiv.org/abs/hep-ph/0212035) studied how the turn around an extra dimension can itself be selected by the physics. In 2016, [Kojima, Takenaga and Yamashita](https://arxiv.org/abs/1608.05496) found choices of matter for which the lowest-energy state has the symmetry of the strong and electroweak interactions. Other choices leave other symmetries. Which outcome would our proposed fold select if we had to specify its contents before seeing the answer?

**A new way to arrange the same particles.** [Agrawal, Nee and Reig, *A New GUT*](https://arxiv.org/html/2611.24671v1) (18 November) asked whether a ratio governing the axion’s coupling to light had to be $E/N=8/3$ in the unifications they were studying. In [their acknowledgments](https://arxiv.org/pdf/2611.24671#page=5) they credit ChatGPT Astra with finding an arrangement giving $2/3$ instead. That counterexample gave them a new class of models. Their smallest example uses SU(12). It accommodates three generations with a different relationship between the forces. Their Figure 1 shows how extra particles affect where the couplings meet. Could a measurement distinguish two arrangements that agree on the familiar particles? The authors give one possibility in the predicted coupling of a hypothetical axion to light.

**What the OpenAI mathematics can check.** The [November manuscript](https://github.com/yang-mills-group/OpenAI-informal-20261115) presents three constructions covering pure gauge fields, massive quarks and a chiral SU(5) theory. The [pure Yang–Mills construction](https://github.com/yang-mills-group/OpenAI-YM-20261104) reports results on existence under specified conditions. It explicitly leaves the mass gap open. In [the SU(5) proposal](https://github.com/yang-mills-group/OpenAI-chiral-20261115/blob/main/CLAIM.md) the same construction has to support the particles, their interactions and a specified change in force strength across scales. It starts with a gauge group and three families. The [review group](https://github.com/yang-mills-group/chiral) still flags questions about the physical fields and possible unwanted mirror particles. Can we follow the same measurable interaction through every change of resolution, with no freedom to fit a new strength at each step?

**Where a wrong answer would show up.** [Deandrea and colleagues](https://arxiv.org/abs/2612.00232) (30 November) use boundary choices to pass from SO(10) to the fourth-color symmetry. [Koren, Martin and Sesma](https://arxiv.org/abs/2612.19036) (11 December) follow several unifications out to their different consequences for proton decay. If we propose a geometry that connects quarks to leptons, what keeps a proton alive? State the rule and calculate a decay limit before tuning the geometry.

**Still open in Fractus.** [The two circle comparisons](#who-chose-the-turn) agree on every single-link ratio. Can we fix the matter fields and their return conditions independently and then predict twelve light directions? The single SU(5) turn always leaves four independent diagonal directions. Color and electromagnetism together need only three. We still need another ingredient to give the W and Z mass while keeping the photon massless. The circle was held fixed and supplies no gravitational dynamics.

#### Does the fourth color give us the right weak interaction? {#open-fourth-color}

[Boyle and Vaibhav](https://arxiv.org/html/2612.27000v1) (16 December, Figures 2–5) place parts of a fermion field on the points, edges and higher-dimensional faces of a geometric structure. They make a case for the particle content of one fourth-color family, including a right-handed neutrino. In their discrete construction the chiral gauge interaction drops out. [Nathaniel Craig’s account](https://openai.com/index/step-toward-defining-the-standard-model/) (15 November) and [technical paper](https://arxiv.org/abs/2610.09093) approach the handedness problem through the phase assigned to fermions on a grid.

**Test.** After counting the particles, calculate how strongly a left-handed electron and a neutrino couple to the W. Repeat for the opposite handedness. Getting the charge table right is the first check.

#### Can a twist carry a charge? {#open-twist}

[Richard Battye](https://arxiv.org/abs/2611.37498) (27 November) describes the Higgs field using a direction on a sphere and a phase around a circle. He shows how a configuration can have interesting linking while the ordinary electroweak theory still obstructs a smooth isolated magnetic monopole of finite energy. [Triparno Bandyopadhyay](https://arxiv.org/abs/2612.00218) (30 November) asks what the particle states bound to an idealized magnetic core would tell us about the choice of hypercharge.

**Test.** Trace the electric flux through a surface around a proposed charged knot. Check whether the answer survives a change of phase convention. The linking of a field, magnetic charge and electric charge are three different things to calculate.

#### Why a staircase for charged particles and a blend for neutrinos? {#open-families}

[Kirill Krasnov](https://arxiv.org/abs/2612.05745) (3 December) constructs the members of one family as allowed wave patterns in an eight-dimensional internal geometry. Several choices of twist are needed. His [companion calculation](https://arxiv.org/abs/2612.07615) (4 December) shows how to check that the list of allowed zero modes is complete in two other geometries. For our wall in Appendix K, could we prove we had found every light mode, including any unwanted partner?

[Crivellin and King](https://arxiv.org/abs/2612.25295) (15 December) let a hierarchy pass from one Higgs field to its neighbor. The first and third fields can still affect one another through the middle. Does the direct gap proposed at the neutrino seam survive in the final mass matrix? [Xiang-Gan Liu](https://arxiv.org/abs/2611.37924) (27 November) gets a quark mixing phase from geometric parameters in a fitted model. Can a common choice of geometry predict a mixing angle or a phase we held back?

#### What crosses the W boundary? {#open-w}

[Chen, Si and Xu](https://arxiv.org/abs/2612.24399) (15 December) calculate how the spin of a top quark affects the directions of the decay products, including the way the strong interaction shifts that pattern. [Grabarczyk and Lester](https://arxiv.org/abs/2612.27204) (16 December) show how to estimate spin information in simulated collider data even when some events are missed.

**Test after D.12.** [Erasing the sideways correlation](#w-orientation) changes the angular distribution at fixed electron energy. A polarized carrier can also transfer a changed correlation. Predict an observable consequence of continuity that emission cannot copy. For example, does a specified internal evolution predict that the recoil distribution changes with the age of the muon? The survival curve alone would miss that distinction. The [two tau routes](#two-routes) give a comparison where a real intermediate can leave a record.

#### Do three quarks share one junction? {#open-junction}

[Zhao, Shi and Zhuang](https://arxiv.org/abs/2611.27014) (20 November) compare a Y-shaped junction with three pairwise links. The shared junction better fits their combination of measured two-body masses and simulated three-body excitation energies. The [OpenAI massive-QCD review](https://github.com/yang-mills-group/QCD) leaves confinement and the spectrum open.

**Test.** Set the parameters using the two-body data alone. How well does each geometry predict the three-body spacings we kept aside? I want to keep this separate from [the vortex comparison](#qcd-vortex-evidence). Tracking a connected network on a lattice and measuring how the energy of three heavy sources changes with their positions ask different questions. Seeing three lines meet in a drawing settles neither.

#### Can gravity come from the same structure? {#open-gravity}

[Frédéric Hélein](https://arxiv.org/abs/2611.30285) (23 November) studies conditions under which a geometry supporting both Einstein gravity and gauge fields follows from a single action. [Venkatesa Chandrasekaran](https://arxiv.org/abs/2611.34924) (25 November, revised 14 December) starts with intersecting light cones in empty spacetime and asks how to join quantum descriptions of neighboring regions.

**Test.** If the broadest ripple is gravity, show how it responds to the energy of light and to the energy bound in matter with the same gravitational strength. A common drawing of the two regions gives us no such guarantee.

#### Could grip and drag be the same act? {#open-grip-drag}

Give me two bodies of equal inertial mass. Change how much of that mass comes from nuclear binding. If the internal arrangements are so different, why should they fall alike? That’s the question behind [grip and drag](#grip-and-drag).

**Follow the mathematics.** What would have to pass from the proposed overturn to the geometry? Write down how the two chiral components of the electron couple. Then compare the role of [self-duality in a strong-interaction twist and in gravity](#self-dual-comparison). Can a single dynamical law connect them and account for the opposite twist too? If all we can match is the way we write the equations, we still owe the mechanism.

**Test.** Calculate the inertia of each body and its response to the same weak gravitational field without fitting a separate gravitational strength for each material. Do the accelerations agree when the contributions from quark masses, gluon fields and nuclear binding change? [MICROSCOPE](https://doi.org/10.1103/PhysRevLett.129.121102) compared titanium and platinum alloys and found no significant difference in free fall. That constrains composition dependence. A second calculation must show how the same law makes energy and stress, including those of light, source curvature.

*When I return to these questions, I want to keep the mistakes visible. If a calculation rules out a particular fold, the next entry should say which assumption failed and what question remains.*

## Appendix E: Sources and foundations

These are routes into the subject. Some entries were checked in the original papers or in selected technical passages. Others are bibliographic leads or depend on later accounts. The observational summaries reflect the material reviewed for this draft. Later results may change them.

You’ll find measurements, established theory, mathematical examples and contested proposals here. I’ve tried to say what I borrowed from each. Even when a piece of mathematics is exact, the connection I’m proposing to Fractus may be entirely conjectural.

[Carlip’s review of dimensional reduction](https://arxiv.org/abs/1705.05417) asks why several approaches to quantum gravity hint at an effective dimension near two at short distances. Examples include causal dynamical triangulations (Ambjørn, Jurkiewicz and Loll, Physical Review Letters 95, 171301, 2005) and asymptotically safe gravity (Lauscher and Reuter, JHEP 0510, 050, 2005). The models and the ways of measuring dimension matter. Nottale’s scale relativity and Calcagni’s multifractional spacetimes begin with proposals about scale dependence. Wilson’s renormalization group supplies tools for studying change with scale. For other ways to relate geometry to patterns of entanglement, see Van Raamsdonk, Swingle, and Ryu and Takayanagi. None of these establishes recursive folding in nature.

On gravity as shape rather than as a fundamental exchanged particle, the key works are Sakharov's induced gravity, Jacobson's derivation of Einstein's equations as a thermodynamic equation of state (Physical Review Letters 75, 1260, 1995), Verlinde's emergent gravity, and the analog gravity program (Barcelo, Liberati and Visser, Living Reviews in Relativity 14, 3, 2011). That general relativity is the correct large-scale limit is the effective field theory statement of Donoghue.

On particles as features of geometry, see Wheeler's geons, the topological solitons of Skyrme and of 't Hooft and Polyakov, and the braided states of Bilson-Thompson, Markopoulou and Smolin (Classical and Quantum Gravity 24, 3975, 2007), the closest existing proposal to particles as knots in quantized geometry. On spin, the standard results include the spin-statistics theorem and the SU(2) double cover geometry. Fractus asks whether an underlying motion could acquire this transformation law as the configuration forms. The reading of the spin ladder as a stability mechanism does not survive the Delta and Omega-minus lifetimes.

On protected identity and persistence, the oldest ancestor is Kelvin's theory of vortex atoms (Proceedings of the Royal Society of Edinburgh 6, 94, 1867), abandoned with the ether. The topological reading of fluid helicity as the linking of vortex lines is Moffatt (Journal of Fluid Mechanics 35, 117, 1969). The theorem that a protected count alone does not fix size in simple scalar models is Derrick (Journal of Mathematical Physics 5, 1252, 1964). Faddeev and Niemi found [stable knots in a classical field model](https://www.nature.com/articles/387058a0) in 1997 and proposed [a link to SU(2) Yang–Mills theory](https://doi.org/10.1103/PhysRevLett.82.1624) in 1999. For the specific glueball proposal see [Faddeev, Niemi and Wiedner](https://doi.org/10.1103/PhysRevD.70.114033), 2004. Localized lumps stabilized by a conserved charge, with a rotating internal phase, are Coleman's Q-balls (Nuclear Physics B 262, 263, 1985). The closed flux-loop picture of glueballs is the flux-tube model of Isgur and Paton (Physical Review D 31, 2910, 1985). The count of three light neutrino types from the Z boson's invisible width is in the combined LEP and SLD electroweak report (Physics Reports 427, 257, 2006).

On circulation and breathing, the precedents are these. Current- and charge-carrying closed loops, called vortons, were constructed by Battye and Sutcliffe (Nuclear Physics B 814, 180, 2009, arXiv 0812.3239). Their examples survived axial perturbations and broke under non-axial ones. Battye, Cotterill and Pearson found numerical evidence for stable gauged vortons in selected parameter regions (JHEP 04, 005, 2022, arXiv 2112.08066). Their model keeps string winding, condensate winding along the loop, and conserved charge distinct. Numerical stability over a tested evolution is not a proof of infinite lifetime. Long-lived breathing configurations and their approximate invariant are treated by Kawasaki, Takahashi and Takeda (Physical Review D 92, 105024, 2015, arXiv 1508.01028). Ibe, Kawasaki, Nakano and Sonomoto found instability bands for some exact solutions (Physical Review D 100, 125021, 2019, arXiv 1908.11103). The derivation of breathing oscillons from effective rotating Q-balls, in one space dimension at leading nonlinear order, is Blaschke, Romanczukiewicz, Slawinska and Wereszczynski (Physical Review Letters 134, 081601, 2025, arXiv 2410.24109), with a companion paper (Physical Review D 111, 036034, 2025, arXiv 2502.09136). An extension to some generalized models is da Hora and Simas (Chaos, Solitons and Fractals 213, 119366, 2026, arXiv 2603.15505).

The comparison below separates what each model demonstrates from the correspondence this framework proposes. The correspondences are proposals for comparison, not mechanisms the framework has adopted.

  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Model                  What it demonstrates                                                                                                    Possible correspondence (proposal)                                             Limits
  ---------------------- ----------------------------------------------------------------------------------------------------------------------- ------------------------------------------------------------------------------ ----------------------------------------------------------------------------------------------------------------------
  Hopf soliton           A knotted field configuration with a whole-number protected count, held at a finite size by an added stabilizing term   Closure carried by an orientation field. A glueball as a knot made of crease   A model. The stabilizing term is added by hand. No real particle is identified

  Q-ball                 A localized lump held together by a conserved charge, with an internal phase turning at a fixed rate                    A cycle that is a phase rotation. Persistence supported by a conserved flow    Not topological. Phase rotation is not chiral exchange

  Vorton                 A closed loop held open against its own tension by a circulating current and charge                                     Circulation in a cinch, one lap around a closed crease                         Early examples unstable. Later stability is numerical and in selected regimes. A loop need not carry Hopf protection

  Oscillon               Long-lived breathing without an exactly conserved charge, with an approximate invariant                                 Breathing in a cinch. Persistence as metastable equilibrium                    Approximate. Some exact solutions are fragile. A long life is not by itself a clock

  Oscillon from Q-ball   A breathing configuration described as an effective rotating one                                                        One tide dynamics showing different faces in different regimes                 One space dimension, leading order, not a three-dimensional particle model
  ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### Forces and particles {#sources-forces}

On the gauge origin of the force carriers, the foundational work is Yang and Mills (Physical Review 96, 191, 1954). On electroweak unification and the Higgs mechanism, see Glashow (Nuclear Physics 22, 579, 1961), Weinberg (Physical Review Letters 19, 1264, 1967), Salam (1968), and Higgs (Physical Review Letters 13, 508, 1964), with Englert and Brout (Physical Review Letters 13, 321, 1964). The Higgs boson discovery is ATLAS Collaboration (Physics Letters B 716, 1, 2012) and CMS Collaboration (Physics Letters B 716, 30, 2012). On zitterbewegung, the original is Schrodinger's 1930 analysis of the Dirac equation.

Gross and Wilczek and, independently, Politzer established asymptotic freedom in 1973 ([Physical Review Letters 30, 1343](https://doi.org/10.1103/PhysRevLett.30.1343) and [1346](https://doi.org/10.1103/PhysRevLett.30.1346)). The coupling weakens at short distances. This result alone does not prove confinement at large distances. [Wilson’s lattice formulation](https://doi.org/10.1103/PhysRevD.10.2445) provided a way to study the long-distance problem. Lattice observables can be calculated without assigning trajectories to virtual particles. The Fractus picture of connecting channels is an interpretation.

[Dürr and colleagues](https://pubmed.ncbi.nlm.nih.gov/19023076/) calculated the light hadron spectrum. For the separate question of how to divide up the proton’s mass, see [Ji’s operator analysis](https://doi.org/10.1103/PhysRevLett.74.1071) and [Yang and colleagues’ lattice calculation](https://doi.org/10.1103/PhysRevLett.121.212001). A numerical share needs a definition of the contributions and, where applicable, a renormalization scheme and scale.

On the two grips and the four-dimensional split, Nambu and Jona-Lasinio developed a nucleon model of spontaneous chiral symmetry breaking (Physical Review 122, 345, 1961). Banks and Casher connected the quark condensate in QCD to the density of near-zero Dirac modes (Nuclear Physics B 169, 103–125, 1980). The instanton is Belavin, Polyakov, Schwartz and Tyupkin (Physics Letters B 59, 85-87, 1975), its effect on the eta-prime and the vacuum is 't Hooft (Physical Review Letters 37, 8, 1976), the construction of every instanton is Atiyah, Hitchin, Drinfeld and Manin (Physics Letters A 65, 185-187, 1978), and Donaldson's application of gauge theory to smooth four-dimensional topology is in Journal of Differential Geometry 18, 279-315 (1983). The rule that spacetime and internal symmetry cannot merge is Coleman and Mandula (Physical Review 159, 1251, 1967). The superconducting precedent is Ginzburg and Landau (Zhurnal Eksperimental'noi i Teoreticheskoi Fiziki 20, 1064-1082, 1950) and Bardeen, Cooper and Schrieffer (Physical Review 108, 1175, 1957). The composite Higgs and top condensation programs include Kaplan and Georgi, SU(2) x U(1) breaking by vacuum misalignment (Physics Letters B 136, 183-186, 1984), Agashe, Contino and Pomarol (Nuclear Physics B 719, 165-187, 2005), and Bardeen, Hill and Lindner (Physical Review D 41, 1647, 1990). The chiral formulations of gravity are Plebanski (Journal of Mathematical Physics 18, 2511-2520, 1977), Ashtekar (Physical Review Letters 57, 2244, 1986), and Krasnov (Physical Review Letters 106, 251103, 2011). Relational time from one system clocking another is Page and Wootters (Physical Review D 27, 2885, 1983).

On the twists and the strong grip, the full computation of a twist's quantum effects, including the effective vertex through which it changes quark chirality, is 't Hooft (Physical Review D 14, 3432, 1976). The index theorem is Atiyah and Singer (Bulletin of the American Mathematical Society 69, 422, 1963), and the axial anomaly is Adler (Physical Review 177, 2426, 1969) and Bell and Jackiw (Il Nuovo Cimento A 60, 47, 1969). The layered vacuum and its angle are Callan, Dashen and Gross (Physics Letters B 63, 334, 1976) and Jackiw and Rebbi (Physical Review Letters 37, 172, 1976). A lattice determination of the pure-glue topological susceptibility is Del Debbio, Giusti and Pica (Physical Review Letters 94, 032003, 2005). [Witten](https://doi.org/10.1016/0550-3213(79)90031-2) and [Veneziano](https://doi.org/10.1016/0550-3213(79)90332-8) related the eta-prime mass to topological fluctuations using large-$N$ arguments in 1979. The relation needs no assumption of a dilute instanton gas. Which configurations dominate in physical QCD remains a separate question. The instanton liquid is Shuryak (Nuclear Physics B 203, 93, 1982) and Diakonov and Petrov (Nuclear Physics B 272, 457, 1986), reviewed by Schafer and Shuryak (Reviews of Modern Physics 70, 323, 1998, arXiv hep-ph/9610451). A lattice study that localizes instantons and estimates liquid properties is Athenodorou and collaborators (Journal of High Energy Physics 2018, 140). The six-quark form of the vertex is Kobayashi and Maskawa (Progress of Theoretical Physics 44, 1422, 1970). The fall of the dressed quark mass at high momentum is Politzer (Nuclear Physics B 117, 397, 1976), and a lattice calculation of the mass function is Bowman and collaborators (Physical Review D 71, 054507, 2005, arXiv hep-lat/0501019). The lattice removal of near-zero modes is Lang and Schrock (Physical Review D 84, 087704, 2011) and Glozman, Lang and Schrock (Physical Review D 86, 014507, 2012, arXiv 1205.4887). The vortex-removal result is de Forcrand and D'Elia (Physical Review Letters 82, 4582, 1999). The separation of the two transition temperatures with adjoint quarks is Karsch and Lutgemeier (Nuclear Physics B 550, 449, 1999), and the chiral crossover temperature is the HotQCD Collaboration (Physics Letters B 795, 15, 2019). The fractional constituents of a twist at finite temperature are Kraan and van Baal (Nuclear Physics B 533, 627, 1998) and Lee and Lu (Physical Review D 58, 025011, 1998). The collider search is the H1 Collaboration (European Physical Journal C 76, 381, 2016, arXiv 1603.05567). The sphaleron is Klinkhamer and Manton (Physical Review D 30, 2212, 1984), and its role in the hot early universe is Kuzmin, Rubakov and Shaposhnikov (Physics Letters B 155, 36, 1985). None of these sources identifies a twist with a Fractus closure or an overturn.

On the hadron zoo and its organization, the Eightfold Way is Gell-Mann (Caltech Synchrotron Laboratory Report CTSL-20, 1961) and Ne'eman (Nuclear Physics 26, 222, 1961). Regge trajectories are Chew and Frautschi (Physical Review Letters 7, 394, 1961). The exotic hadrons are the X(3872) from Belle (Physical Review Letters 91, 262001, 2003), the pentaquarks from LHCb (Physical Review Letters 115, 072001, 2015, and 122, 222001, 2019), the doubly charmed tetraquark from LHCb (Nature Physics 18, 751, 2022), and the fully charmed candidate from LHCb (Science Bulletin 65, 1983, 2020). The glueball candidate is BESIII (Physical Review Letters 132, 181901, 2024). The current catalog is the Particle Data Group review (Navas et al., Physical Review D 110, 030001, 2024).

On parity and CP violation, see Wu and collaborators (Physical Review 105, 1413, 1957) and Christenson, Cronin, Fitch and Turlay (Physical Review Letters 13, 138, 1964). The Sakharov conditions are from Sakharov (JETP Letters 5, 24, 1967). Quark mixing is Cabibbo (Physical Review Letters 10, 531, 1963) and Kobayashi and Maskawa (Progress of Theoretical Physics 49, 652, 1973). [Peccei and Quinn](https://doi.org/10.1103/PhysRevLett.38.1440) proposed a symmetry to address the strong CP problem in 1977. [Weinberg](https://doi.org/10.1103/PhysRevLett.40.223) and [Wilczek](https://doi.org/10.1103/PhysRevLett.40.220) identified the associated particle, the axion, in papers published in 1978.

On the neutrino sector, the Majorana construction is Majorana (Il Nuovo Cimento 14, 171, 1937). The seesaw mechanism appears in Minkowski (Physics Letters B 67, 421, 1977), Gell-Mann, Ramond and Slansky (1979), and Yanagida (1979). Leptogenesis is Fukugita and Yanagida (Physics Letters B 174, 45, 1986). Sterile neutrino dark matter is Dodelson and Widrow (Physical Review Letters 72, 17, 1994). The 3.5 keV line is Bulbul and collaborators (Astrophysical Journal 789, 13, 2014) and Boyarsky and collaborators (Physical Review Letters 113, 251301, 2014). The Koide relation is Koide (Lettere al Nuovo Cimento 34, 201, 1982). Neutrino oscillation, the fact that each flavor is a superposition of mass states that evolves as the neutrino propagates, is standard and well measured, encoded in the PMNS matrix. The search for a muon decaying to an electron and a photon has found nothing. The MEG II Collaboration reports an upper limit of one and a half in ten trillion decays at ninety percent confidence, from data taken in 2021 and 2022 ("New limit on the mu+ to e+ gamma decay with the MEG II experiment," European Physical Journal C, 2025, arXiv 2504.15711, DOI 10.1140/epjc/s10052-025-14906-3). A null search sets an upper limit. It does not prove exact flavor conservation, which neutrino oscillation already shows does not hold. The nested self-similar reading, the native ringing, and the unbranched knot are the conjecture. The oscillation itself is established physics.

### Light, time and gravity {#sources-light}

Magueijo and Smolin’s rainbow gravity is one proposal for an energy-dependent metric. [Abdo and colleagues](https://doi.org/10.1038/nature08574) used the arrival times of photons from GRB 090510 to test a speed change linear in photon energy. Under their emission assumptions the scale suppressing that effect must exceed about 1.2 times the Planck energy. That number describes the bound on the model parameter. The detected photons had far lower energies. A quadratic dependence requires a separate test.

On recoil and resonance, the recoil-free effect is Mossbauer (Zeitschrift fur Physik 151, 124, 1958). The standard treatments of the photoelectric effect, internal conversion, photodisintegration, and the giant dipole resonance are in any nuclear physics text, Krane's Introductory Nuclear Physics among them. Photon recoil as the basis of laser cooling is in the Nobel lectures of Chu, Cohen-Tannoudji, and Phillips (Reviews of Modern Physics 70, 685, 707 and 721, respectively, 1998).

On entanglement and signaling, the original is Einstein, Podolsky, and Rosen (Physical Review 47, 777, 1935), the constraints on locally causal explanations with independent settings follow from [Bell’s theorem](https://plato.stanford.edu/entries/bell-theorem/) (Bell, Physics 1, 195, 1964), and the no-signaling result in its modern form is Ghirardi, Rimini, and Weber (Lettere al Nuovo Cimento 27, 293, 1980). On entanglement as geometry, the area relation is Ryu and Takayanagi (Physical Review Letters 96, 181602, 2006), the pinching of space with loss of entanglement is Van Raamsdonk (General Relativity and Gravitation 42, 2323, 2010), the derivation of linearized Einstein equations from the entanglement first law is Faulkner, Guica, Hartman, Myers, and Van Raamsdonk (JHEP 2014, 51), and the wormhole proposal is Maldacena and Susskind (Fortschritte der Physik 61, 781, 2013). None of these results is established for a universe with a positive cosmological constant.

On time, de Broglie's 1924 thesis supplies the historical mass-related phase clock: its rest-frame cycle rate is $mc^2/h$, while its angular rate is $mc^2/\hbar$. The phase correspondence applies to definite-mass scalar and spinor states, not only matter knots. Fractus reads that phase as a possible physical overturn. It has not demonstrated such a turning, an operational clock made from an isolated overall phase, or a substrate derivation of the spacetime interval.

On time from links, the construction of special relativity from light signals and tick ratios is Bondi's k-calculus (Bondi, Relativity and Common Sense, 1964). The determination of spacetime geometry up to a conformal factor by causal structure is Hawking, King and McCarthy (Journal of Mathematical Physics 17, 174, 1976) and Malament (Journal of Mathematical Physics 18, 1399, 1977), and the discrete version is the causal set program (see [Joe Henson](https://arxiv.org/abs/gr-qc/0601121) and [Petros Wallden](https://arxiv.org/abs/1001.4041)). The action of Lorentz transformations on the celestial sphere as Moebius maps, with circles sent to circles, is Penrose (Proceedings of the Cambridge Philosophical Society 55, 137, 1959). Thomas precession is Thomas (Nature 117, 514, 1926). The optical scalars of a light congruence, including shear, are Sachs (Proceedings of the Royal Society A 264, 309, 1961). The discreteness inequality for Moebius groups is Jorgensen (American Journal of Mathematics 98, 739, 1976). Twistor theory is Penrose (Journal of Mathematical Physics 8, 345, 1967). None of these sources reads time as coil turns or the links as the shape of a fold.

On black hole interiors, the singularity theorem is Penrose (Physical Review Letters 14, 57, 1965), recognized with half of the 2020 Nobel Prize in Physics, and the interior structure is reviewed by Artemova and Novikov (arXiv astro-ph/0210545, 2002). The loop quantum gravity bounce and the Planck star are reviewed by Rovelli (Physics 11, 127, 2018). The fuzzball and microstate geometry program is reviewed by Bena, Martinec, Mathur and Warner (arXiv 2204.13113, 2022). The gravitational vacuum condensate star is reviewed by Mottola (arXiv 2302.09690, 2023). [Beltracchi, Gondolo and Mottola](https://arxiv.org/abs/2107.00762) found agreement with the Kerr exterior through second order in rotation for the slowly rotating gravastar they studied.

On gravitational waves, see [the observing campaign for GW170817](https://arxiv.org/abs/1710.05833) (Astrophysical Journal Letters 848, L12, 2017) and [the comparison with gamma-ray burst GRB 170817A](https://arxiv.org/abs/1710.05834) (L13) for the travel-speed limit. Searches for frequency-dependent dispersion also use the waveforms of compact binary mergers. The evidence for a background of nanohertz gravitational waves consistent with supermassive black hole binaries is the NANOGrav 15-year data set (arXiv 2306.16213, 2023). The self-interacting dark matter solution of the final parsec problem is Alonso-Alvarez, Cline and Dewar (Physical Review Letters 133, 021401, 2024).

On dark energy and its possible evolution, the acceleration was discovered through distant supernovae by Riess and by Perlmutter and collaborators in the late 1990s. DESI combinations give dataset- and parameterization-dependent hints, not a discovery of monotonic weakening; a quoted significance must name the combination and fitted model. The elastic solid precedent is Bucher and Spergel (Physical Review D 60, 043505, 1999). Milgrom's work (Astrophysical Journal 270, 365-370, 1983) supplies the galactic acceleration-scale comparison. The framework has not selected between a scale tied to $H(z)$, a constant background or a separately derived substrate quantity.

On the acoustic peaks of the microwave background, the standard pedagogical reference is Hu and Dodelson (Annual Review of Astronomy and Astrophysics 40, 171, 2002), and the precision measurements pinning the peak structure and the roughly 5.4 dark-to-baryon ratio come from the Planck mission.

On cluster collisions, the Bullet Cluster analysis of Clowe and collaborators (Astrophysical Journal 648, L109-L113, 2006) is a classic case. The disputed Abell 520 core appears in Mahdavi and collaborators (2007), Jee and collaborators (2012), and the contrasting reconstruction by Clowe and collaborators (2012). Harvey and collaborators (Science 347, 1462-1465, 2015) analyzed 72 substructures in 30 merging systems; Wittman and collaborators (2018) reanalyzed the offsets and weakened the inferred self-interaction constraint. The ensemble supports a near-collisionless account with substantial modeling uncertainties, not an exact-zero interaction measurement.

### Shells, flavor and worked examples {#sources-shells}

For the ideal hydrogen spectrum see Pauli’s 1926 algebraic calculation, Fock’s momentum-space construction (Zeitschrift für Physik 98, 145–154, 1935) and Bargmann’s connection between them (Zeitschrift für Physik 99, 576–582, 1936). For attempts to organize the many-electron periodic table by symmetry see Barut, Kibler and Ostrovsky. How much of that organization could follow from a single rule for the folds remains open.

On the weave between nucleons, Yukawa's original massive-exchange proposal is *On the Interaction of Elementary Particles. I*, Proceedings of the Physico-Mathematical Society of Japan 17, 48-57 (1935), [doi:10.11429/ppmsj1919.17.0_48](https://doi.org/10.11429/ppmsj1919.17.0_48). For the distinction between pion exchange and short-distance terms, see Epelbaum, Meissner and Gloeckle, *Nuclear forces in the chiral limit*, Nuclear Physics A714, 535-574 (2003), [arXiv:nucl-th/0207089](https://arxiv.org/abs/nucl-th/0207089). Neither source identifies the force with a Fractus crease.

On the mass and mixing comparison, the historical empirical lead is Gatto, Sartori and Tonin, *Weak self-masses, Cabibbo angle, and broken SU2 x SU2* (1968), [doi:10.1016/0370-2693(68)90150-0](https://doi.org/10.1016/0370-2693(68)90150-0). Its approximate mass-angle relation is not a universal hierarchy law. The measured oscillation parameters and the distinction between squared mass differences and absolute masses are reviewed in the Particle Data Group's [Neutrino Masses, Mixing, and Oscillations](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf).

On the fourth color and left-right symmetry, the original is Pati and Salam, *Lepton number as the fourth "color"* (Physical Review D 10, 275, 1974). Left-right symmetry is Mohapatra and Pati (Physical Review D 11, 566 and 2558, 1975) and Senjanovic and Mohapatra (Physical Review D 12, 1502, 1975). The first grand unified theory, whose minimal form is now excluded by proton decay limits, is Georgi and Glashow (Physical Review Letters 32, 438, 1974). The quark-lepton mass relations are Georgi and Jarlskog (Physics Letters B 86, 297, 1979). The dimension-five neutrino mass operator is Weinberg (Physical Review Letters 43, 1566, 1979), and the Pati-Salam seesaw with a right-chiral triplet is Mohapatra and Senjanovic (Physical Review Letters 44, 912, 1980). Generations tied to colors are Pisano and Pleitez (Physical Review D 46, 410, 1992) and Frampton (Physical Review Letters 69, 2889, 1992). Leptoquark limits from rare meson decays in conventional Pati-Salam models are discussed by Iguro and collaborators (arXiv 2103.11889, 2021). For the role of mixing see [Kuznetsov, Mikheev and Serghienko](https://arxiv.org/abs/1210.3697). [Smirnov](https://arxiv.org/abs/1801.02895) obtained a lower bound of 86 TeV on the vector leptoquark mass with the mixing treatment and decay data used in that study. Compare [the 2020 study of seesaw mixing](https://arxiv.org/abs/2012.05976). Mirror-carrier searches are CMS (Journal of High Energy Physics 2022, arXiv 2112.03949) and ATLAS (arXiv 2304.09553, 2023). None of these sources reads the neutrino as a seam or charge as an opening.

On the matter and antimatter leak in mixing, the invariant is Jarlskog (Physical Review Letters 55, 1039, 1985). The lepton-phase hint is the T2K Collaboration (Nature 580, 339, 2020). Tribimaximal mixing is Harrison, Perkins and Scott (Physics Letters B 530, 167, 2002), and the nonzero smallest angle is Daya Bay (Physical Review Letters 108, 171803, 2012) and RENO (Physical Review Letters 108, 191802, 2012).

On chaos and universality, the conjecture is Bohigas, Giannoni and Schmit (Physical Review Letters 52, 1, 1984). The semiclassical derivation runs through Berry (Proceedings of the Royal Society A 400, 229, 1985), Sieber and Richter (Physica Scripta T90, 128, 2001), and Muller, Heusler, Braun, Haake and Altland (Physical Review Letters 93, 014103, 2004, arXiv nlin/0401021). The quantum graph results are Gnutzmann and Altland (Physical Review Letters 93, 194101, 2004) and Pluhar and Weidenmuller, *Universal quantum graphs* (Physical Review Letters 112, 144102, 2014, arXiv 1312.2349), with the unitary case in arXiv 1407.1148. Arithmetic chaos is reviewed by Bogomolny, Georgeot, Giannoni and Schmit (Physics Reports 291, 219, 1997). The many-body counterexample is Magan and Wu, *Two types of quantum chaos: testing the limits of the Bohigas-Giannoni-Schmit conjecture* (arXiv 2411.08186, 2024). The zeta zeros are Montgomery (1973) and Odlyzko (Mathematics of Computation 48, 273, 1987), and their relation to chaos and the primes is reviewed by Berry and Keating (SIAM Review 41, 236, 1999). Chiral random matrix theory is Shuryak and Verbaarschot (Nuclear Physics A 560, 306, 1993) and Verbaarschot (Physical Review Letters 72, 2531, 1994), reviewed with the Thouless energy by Verbaarschot and Wettig (Annual Review of Nuclear and Particle Science 50, 343, 2000). Classical Yang-Mills chaos is Matinyan, Savvidy and Ter-Arutyunyan-Savvidy and Chirikov and Shepelyansky (both 1981). None of these sources connects spectral universality to the neutrino or to the mixing angles.

On the worked checks of Appendix I, the representative oscillation inputs are from the NuFIT 6.0 global analysis (Esteban and collaborators, arXiv 2410.05380, 2024). The combined germanium double-beta limit is the LEGEND Collaboration result combining LEGEND-200, GERDA and the Majorana Demonstrator (Physical Review Letters 136, 2026, doi 10.1103/25tk-nctn). The black-box link between neutrinoless double beta decay and a Majorana mass is Schechter and Valle (Physical Review D 25, 2951, 1982). The finite-volume crossover in QCD Dirac spectra is Osborn and Verbaarschot (Physical Review Letters 81, 268, 1998). The loophole-free Bell test is Hensen and collaborators (Nature 526, 682, 2015, arXiv 1508.05949). The joint gravitational-wave and gamma-ray analysis of GW170817 and GRB 170817A is the LIGO-Virgo, Fermi GBM and INTEGRAL report (Astrophysical Journal Letters 848, L13, 2017). These sources are comparisons. None of them tests a Fractus number.

On the coupling-ratio routes of Appendix J, the shared-background benchmark follows Pati and Salam (1974) and the one-10, one-126 model of Babu and Mohapatra (arXiv hep-ph/9209215, 1992), with the neutrino-mass review at arXiv hep-ph/0411131. Gauge-Higgs unification is represented by Lim and Maru (arXiv 0904.0304, 2009), the five-dimensional top and weak comparison (arXiv 2105.03661), Hasegawa and Lim (arXiv 1804.04270, 2018), Hosotani (arXiv 2507.08321, 2025), and Gogoladze, Mimura and Nandi (arXiv hep-ph/0302176, 2003). Reduction of couplings is Kubo, Mondragon and Zoupanos (arXiv hep-ph/9411222, 1994) and Kubo, Mondragon, Shoda and Zoupanos (arXiv hep-ph/9512258, 1995). The spectral Pati-Salam example is arXiv 1507.08161, and the singlet-mediated example is Hall, Harigaya and Shpilman (arXiv 2311.10274). The supersymmetric vector multiplet follows the standard treatment in arXiv hep-ph/9709356. For the pairing of positive eigenvalues see [Cooper, Khare and Sukhatme, *Supersymmetry and Quantum Mechanics*, §2](https://arxiv.org/abs/hep-th/9405029). Twisted boundary conditions follow Barbieri, Hall and Nomura (arXiv hep-th/0107004), with the maximally twisted Dirac gaugino case in Fermilab preprint FERMILAB-PUB-15-526-T. Endpoint kinetic terms follow arXiv hep-th/0302023, and the one-loop running of seesaw parameters follows arXiv hep-ph/0501272. Permutation symmetry and tribimaximal mixing are Harrison and Scott (Physics Letters B 557, 76, 2003, arXiv hep-ph/0302025). Resonant leptogenesis is Pilaftsis and Underwood (Nuclear Physics B 692, 303, 2004, arXiv hep-ph/0309342). These sources supply methods and comparisons. None of them ties the heavy neutrino's mass to the carrier masses through a Fractus seam.

## Appendix F: The spin ladder and the untwisting

This appendix presents a conjecture that is logically of a piece with the rest of the framework but does not stand as established science. It is offered explicitly as conjecture. Nothing in the main text depends on it.

<figure id="fig-041" class="fractus-figure" aria-labelledby="fig-041-label">
<img src="assets/figures/v7/fig-041.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Spin Ladder" />
<figcaption><span id="fig-041-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 041</span>Spin Ladder</span> The spinor return used in the untwisting discussion. The two-turn sign return gives no criterion for particle stability. See Fig. 017.</figcaption>
</figure>

The three return angles in the spin section compare a spinor, a transverse vector and a quadrupolar wave pattern about its propagation axis. That choice matters. No universal law equating spin with the inverse of a return angle follows.

There are two steps I'd like to understand. First, could continuous motion through a curled dimension settle into a configuration that has to go round twice to return in full? Second, would an ordinary rotation in space then change its quantum state by precisely the required phase? The second question is where a drawing of the first can fool me.

**The further conjecture.** Could the untwisting be recursive? Before a configuration settles it might pass through a sequence of partial twists and releases inherited from the folds it is tied into. Perhaps only certain arrangements return cleanly through every level. If each level contributed a factor of two, the same shape at every depth might apply to rotation itself.

The first question makes sense even if the untwisting happens only once. Finding a continuous route to one configuration would still leave us the separate question of whether anything like it happens again at another depth.

The overturn section leaves an open connection for this appendix: whether a physical hidden turning and the spinor double cover are related. A spinor phase and an associated rotating frame can have rates differing by a factor of two. That distinction is not an alternation of chiral populations. Specify the returning observable before identifying this appendix's two-turn return with the mass-phase clock.

The [Delta and Omega-minus](#the-truth-of-spin) both have spin three-halves. Their lifetimes differ by roughly ten trillion because their decay channels differ. An account of how a spin value arises would still have to respect those conservation laws. No lifetime follows from a rung on this ladder.

What would turn this from intuition into physics is a single well-posed question, recorded here as the next step for this thread. Can the observed spinor transformation law, the double cover and the 720-degree return, be derived as the return condition of a recursive untwisting on a self-similar configuration space, in a way that reproduces standard results and adds at least one checkable consequence? If it cannot, this appendix remains a picture. If it can, the picture has earned a place in the main text. Until then it is kept here as a conjecture the author finds logically compelling and declines to lose. The [shell and scalar loop](#light-shell) and [two-circle sign test](#light-charge) are two attempts at that question. Both leave the origin of the rule open.

## Appendix G: The catalog, and a symmetry inventory

This is the full list of particles established physics treats as fundamental, with the properties the main text keeps invoking, so that the framework's readings can be checked against every row rather than against the famous ones. Charges are written in words to keep notation out. Masses are approximate, and for the light quarks they depend on how they are defined, because a light quark is never seen alone.

<figure id="fig-042" class="fractus-figure" aria-labelledby="fig-042-label">
<img src="assets/figures/v7/fig-042.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Particle Key" />
<figcaption><span id="fig-042-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 042</span>Particle Key</span> Selected particle properties. The inventory distinguishes spin and charge from the speculative geometric roles discussed in the essay.</figcaption>
</figure>

**Quarks.** Six, in three generations. Each carries electric charge, color charge, and spin one half. Each comes in three colors, so there are eighteen quark states before antiparticles. The charge pattern repeats exactly across generations. Only the mass changes.

  --------------------------------------------------------------------------------------
  Generation     Name           Electric charge   Mass (approx.)   Binds into hadrons?
  -------------- -------------- ----------------- ---------------- ---------------------
  1              up             plus two thirds   2 MeV            yes

  1              down           minus one third   5 MeV            yes

  2              charm          plus two thirds   1.3 GeV          yes

  2              strange        minus one third   95 MeV           yes

  3              top            plus two thirds   173 GeV          no

  3              bottom         minus one third   4.2 GeV          yes
  --------------------------------------------------------------------------------------

The masses in the table above are current masses, the parameters set by each quark's Higgs coupling. Their quoted values depend on the renormalization scheme and scale. Hadron models treat quarks as heavier effective objects. The second column below gives the constituent masses of one standard hadron model (as tabulated in Griffiths, Introduction to Elementary Particles, 2008). They vary with the model and are a rough guide only. Subtracting the current mass from the constituent mass does not measure the strong grip's contribution.

  Quark     Current mass   Constituent mass in hadron models
  --------- -------------- -----------------------------------
  up        2 MeV          about 336 MeV
  down      5 MeV          about 340 MeV
  strange   95 MeV         about 486 MeV
  charm     1.3 GeV        about 1.55 GeV
  bottom    4.2 GeV        about 4.73 GeV
  top       173 GeV        decays before dressing

**Leptons.** Six types in three generations. Charged leptons carry spin one half and charge minus one. Neutrinos carry spin one half and no electric or color charge. Oscillations determine two independent differences of squared masses; direct and cosmological measurements constrain the absolute scale without fixing all three masses. The full mass-ratio hierarchy remains unknown.

  Generation   Name                Electric charge   Mass (approx.)   Lifetime
  ------------ ------------------- ----------------- ---------------- --------------------
  1            electron            minus one         0.511 MeV        stable
  1            electron neutrino   zero              below 1 eV       stable, oscillates
  2            muon                minus one         105.7 MeV        2.2 microseconds
  2            muon neutrino       zero              below 1 eV       stable, oscillates
  3            tau                 minus one         1777 MeV         290 femtoseconds
  3            tau neutrino        zero              below 1 eV       stable, oscillates

**Force carriers.** The four established families listed here have spin one. Fractus pictures gravity as the collective response of the geometry. The final row gives the hypothetical massless spin-two graviton for comparison only. No observation has established that individual gravitational quanta exist.

  -----------------------------------------------------------------------------------------------------------------
  Carrier                   Force              Electric charge          Mass       Range        Self-interacting?
  ------------------------- ------------------ ------------------------ ---------- ------------ -------------------
  photon                    electromagnetism   zero                     zero       infinite     no

  gluon (eight kinds)       strong             zero, carries color      zero       confined     yes

  W (plus and minus)        weak, charged      plus one and minus one   80.4 GeV   very short   yes

  Z                         weak, neutral      zero                     91.2 GeV   very short   yes

  graviton (hypothetical)   gravity            zero                     zero       infinite     yes
  -----------------------------------------------------------------------------------------------------------------

**The Higgs.** One particle. Spin zero, no electric charge, no color, mass 125 GeV. Discovered in 2012. It decays into pairs of photons, Z bosons, W bosons, bottom quarks, and tau leptons, in proportions that match the prediction that its coupling to each particle scales with that particle's mass. It is the only fundamental scalar ever observed.

**Anchor properties and separate flavor observables.** The table records properties and sector comparisons without placing flavor-changing decay limits on a mixing ladder.

  -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Group   Particle          Spin       Electric charge   Color   Mass                     Flavor observable and scope
  ------- ----------------- ---------- ----------------- ------- ------------------------ -------------------------------------------------------------------------------------------------
  0       Higgs             none       none              none    125 GeV                  not applicable

  1       neutrinos         one half   none              none    very small               PMNS relative to charged leptons: two large angles and a smaller third

  2       charged leptons   one half   yes               none    steep mass hierarchy     Charged-lepton flavor-changing decays: separate constrained amplitudes, not a third mixing rung

  3       quarks            one half   yes               yes     steep mass hierarchies   CKM up/down alignment: small angles, largest about thirteen degrees
  -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

**Symmetries that hold exactly.** The combination of charge, parity, and time reversal has never been seen to fail. Electric charge, color charge, and energy are conserved exactly. Lorentz symmetry, the symmetry the Moebius identity rests on, is tested to extreme precision and holds.

**Symmetries that are broken.** Parity and charge conjugation are broken by the weak interaction, and CP violation is measured. Electroweak symmetry is broken by the Higgs vacuum. Flavor structure enters through Yukawa couplings and mixing matrices, and neutrino masses break individual lepton flavor. Spontaneous breaking of approximate light-quark chiral symmetry gives pion Goldstone modes; small explicit breaking by quark masses makes the pions light but not massless. A further axial symmetry of the light quarks is broken outright by the gluon field's twists, which is why the eta-prime is heavy and is not a ninth light companion to the pions and kaons. This is distinct from proving that confinement alone produces chiral symmetry breaking.

**Why is the strong CP angle so small?** The weak interaction violates CP. QCD also allows a term that would violate it. The [neutron electric dipole bound](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-axions.pdf#page=2) constrains the effective angle to roughly $|\bar\theta|\lesssim 10^{-10}$ under the usual assumptions. It could be zero. We don’t know why it’s so small. The Peccei–Quinn mechanism offers an explanation and predicts an axion. Decades of searches have yet to establish its existence. If the substrate can choose an orientation, why would that choice show up so differently in the two interactions?

**Decay inputs.** A rate calculation needs the relevant interaction, masses, mixing and phase space. Hadronic channels can also require nonperturbative matrix elements. The [decay comparison catalog](evidence/standard-model-decay-catalog.html) records the comparison channels used in the flavor studies.

## Appendix H: Parked notes

This appendix holds side notes and open threads that do not yet have a place in the body. Nothing here is a claim.

**On what nothing between the two neutrino scales would mean.** If the standard seesaw is right and nothing lives between the visible neutrino and its hidden partner at a hundred trillion proton masses, then the generation ladder has a rung so far from the others that it may not be a rung at all. Either the seam-sitting partner is a different kind of configuration from the generations, or the ladder is not a ladder in the neutrino sector. The low-scale seesaw variants and the keV sterile neutrino are the two ways the gap could be partly filled. The reactor and short-baseline anomalies that once hinted at a sterile neutrino near one electron-volt have been contradicted by later measurements and most physicists now lean against them. Recorded so the status is not overstated.

**On the neutrino as the shadow of the lepton.** In [beta-minus decay](https://www.energy.gov/science/doe-explainsbeta-decay) an electron and an electron antineutrino emerge together through the weak interaction. In [muon decay](#w-orientation) we also have a muon neutrino associated with the initial charged lepton. Could the release of one relationship and the establishment of another tell us something about the motion they share? The shadow is my image for that possibility. Neither the time order of release nor a pre-existing constituent follows from the pairing.

**On the Higgs self-coupling.** Data already constrain the trilinear coupling, with assumptions about other couplings. A nonzero value is not established in the checked fits, and a trilinear constraint does not reconstruct the whole potential or independently measure its quartic term. The framework must predict a value or relation before these data can distinguish the resting-state interpretation.

**On the muon coupling.** Evidence-level Higgs-to-muon measurements support the muon Yukawa interaction. They do not establish a physical overturn or determine the coupling's sign and magnitude without model assumptions. A framework prediction is needed before the comparison becomes a discriminator.

**On the strong CP puzzle and the lean.** The strong sector's refusal to lean, recorded in Appendix G, is the clearest case where the first lean story is incomplete. One reading: the lean is a property of the open, unfolded channel only, and the deeply folded strong channel sits so tight that it has no room to lean. Another: the axion, if it exists, is the strong sector's version of the resting-state resonance, the thing that relaxes the strong channel back to the seam. A third: the strong twists touch both chiral faces alike, where the weak twists touch one, so the strong sector may have had nothing to lean with. All three are parked.

**On the equivalence principle.** To test [the idea of loading the substrate](#open-grip-drag), compare bodies with different proportions of energy in their constituents and their binding. Can we derive the same free fall in the test-body limit? Putting equal responses into the calculation would assume the very thing we want to learn.

**On the generation axis for the carriers.** The W and Z do not come in generations. Neither does the photon or the gluon. So no carrier has a generation, and the whole matter ladder lives on an axis the carriers do not share. One parked reading: the carriers run along creases, and creases do not occupy deeper levels, they are what windfold leaves behind. The matter knots are what sits at the depths. That would make generation a property of knots only, by construction. Not developed.

**On why entanglement is so often framed as signaling.** Partly because the history did: Einstein's phrase was a complaint that stuck as a description. Partly because of how measurement is taught: collapse sounds like an event that happens somewhere and then spreads, and if the far particle's state is pictured snapping into place a signal has already been smuggled in. And partly because the alternative is harder to say. "Nothing travels, but the outcomes are correlated more strongly than any shared past could explain" is a true sentence with no picture attached. Signaling gives the mind a picture. Bell's theorem took the picture away and gave nothing visual back. This framework faces the identical temptation with the weave: the channel image is vivid, and the thing to keep making sure of is that the channel carries structure, not messages.

**On the poke.** The popular account says poke one entangled particle and the other moves. Nothing moves. When one half is measured, the other half does not change in any way its owner could detect. Every measurement on the far side gives exactly the same statistics whether the near side was measured or not. The two never had separate states. There was one state, a statement about pairs of outcomes, and measurement reveals which pair. The far particle is not nudged. It was always part of the same answer. In this framework's words, the two were never at a distance in the sense that matters.

**On the method of pictures.** The front matter names the document's second habit: picturing the shape with distance and time in it, because those are the only facilities the mind has, and then correcting the picture against what is known. It is the honest answer to anyone who asks how a geometry with no stage can be imagined at all. It cannot. It can only be rendered wrongly and corrected.

**On the analogies set aside for discreteness.** Two familiar pictures show how a continuous substrate could produce discrete quantum states: a guitar string that sounds only certain notes because its ends are held still, and a sheet of cloth wrapped around a cylinder until its edges meet. Both make a real point, that a return condition on a continuous surface produces discrete outcomes. This document uses neither, because neither gives a picture of the substrate that can be explored. The Kaluza-Klein picture, in which winding around a curled dimension gives a ladder of masses, is the most imaginable candidate and is already this document's template for winding cost.

**On virtual particles at the bottom of the well.** The standard account of strong curvature includes particle pairs pulled out of the vacuum. The author treats virtual particles as bookkeeping and prefers not to lean on them. In the bottom-of-the-well section no such appeal is made, and any pair effect would be read as the strained substrate tying real knots.

**On the weight of a single cluster.** The author is not fully sold on how much weight the Bullet Cluster carries, because clean examples of its kind are few. The body keeps the established account, keeps its rule of not building machinery on a contested case, and refuses to close a question because of one outlier. That balance is recorded here as the author's standing.

**On the twist that comes in every size.** On paper a twist of the gluon field costs the same whether it is small or large. Quantum effects spoil that, and models and some lattice analyses work with a characteristic size. A shape that is free at every scale until something picks one is exactly the question this document keeps asking about depth and proportion. Whether that is the same question or only a similar one is not decided.

**On a warped depth.** A warped-depth picture was partly explored and remains open. In it, three dimensions of space carry one further depth direction, a gradient in which deeper means higher energy. The higher dimensional orders are curled into each point and reached through depth, and that is where the knotted anchors would live. Its closest established relative is the warped extra dimension of Randall and Sundrum. One caution travels with it. This document already uses depth for the discrete level at which a pattern closes, so a continuous depth gradient would need its relation to those levels stated, or the two kept apart. Recorded so the thread is not lost.

## Appendix I: Worked checks on the continuous-shape proposal

Assumptions are stated in each section. The circular seam, phase energy and depth potential are illustrative models. The oscillation inputs, nuclear conversion, Bell correlations and travel-time calculation give comparisons for a continuous substrate model.

### I.1. Three-light-neutrino double-beta decay

Assume three light neutrino mass modes and dominance of light Majorana exchange. Let $m_0$ denote the lightest mass. The rounded calculation uses $\Delta_s=74.9\,\mathrm{meV}^2$, $\Delta_a=2500\,\mathrm{meV}^2$ and electron-flavor weights $w_i=|U_{ei}|^2=(0.678,0.300,0.022)$. These are representative inputs, with a common rounded atmospheric splitting for both orderings. With $m_0$ in meV, set $$\begin{aligned}
(m_1,m_2,m_3)_{\mathrm{N}} &= (m_0,\sqrt{m_0^2+\Delta_s},\sqrt{m_0^2+\Delta_a}),\\
(m_1,m_2,m_3)_{\mathrm{I}} &= (\sqrt{m_0^2+\Delta_a-\Delta_s},\sqrt{m_0^2+\Delta_a},m_0).
\end{aligned}$$ [Esteban et al., NuFIT 6.0 analysis](https://arxiv.org/abs/2410.05380) · [NuFIT parameter table](https://www.nu-fit.org/sites/default/files/v60.tbl-parameters.pdf)

Write $a_i=w_i m_i$. The two independent relative phases enter the decay amplitude as $$m_{\beta\beta}=\left|a_1+a_2 e^{i\phi_2}+a_3 e^{i\phi_3}\right|.$$ The maximum is the sum of the three lengths. If the longest length exceeds the other two combined, turning the shorter two against it gives the minimum. Otherwise the lengths can close a triangle. Thus $$m_{\mathrm{max}}=\sum_i a_i,\qquad
m_{\mathrm{min}}=\max\!\left(0,2\max_i a_i-\sum_i a_i\right).$$

    Lightest mass (meV)   Normal band (meV)   Inverted band (meV)
  --------------------- ------------------- ---------------------
                      0      1.496 to 3.696      18.388 to 48.388
                      2      0.208 to 5.122      18.360 to 48.472
                      3          0 to 5.884      18.357 to 48.543
                      5          0 to 7.494      18.375 to 48.745
                     10     1.691 to 11.869      18.553 to 49.587
                     20     5.838 to 21.282      19.441 to 52.632
                     50    17.121 to 50.679      25.268 to 69.895

Solving the triangle boundaries gives the normal-ordering cancellation interval $2.343\le m_0\le6.398$ meV for these inputs. If a seam condition restricts the first two amplitudes to $\cos\phi_2\ge0$, the lower bound at $m_0=3$ meV becomes $$\sqrt{a_1^2+a_2^2}-a_3=2.317\ \mathrm{meV}.$$ If the first two are exactly aligned, the floor is $a_1+a_2-a_3=3.680$ meV. In both cases the third contribution remains free.

:::: {.section .draft-insert aria-labelledby="seam-double-beta-evidence"}
::: draft-indicator
Draft addition to Appendix I.1
:::

#### Which assumptions protect the minimum? {#seam-double-beta-evidence}

**Which phases enter?** With three massive mixed neutrinos there is one physical mixing phase in the Dirac case and three in the Majorana case. The two extra phases cancel from ordinary oscillation probabilities and can enter the lepton-number-violating decay amplitude. In the CP-conserving two-mode example in I.3, the seam sign can represent a relative CP parity once the modes are identified with the electron-flavor contributions. [PDG neutrino review](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf) · [I.3 · Overlap assumptions](#i.3.-spatial-overlap-of-two-returning-modes)

**Fixed-input phase benchmark.** With the rounded normal-ordering inputs above, exact cancellation requires $\cos\phi_2=(a_3^2-a_1^2-a_2^2)/(2a_1a_2)$ and a third contribution pointing opposite to the sum of the first two. Over the cancellation interval of 2.343--6.398 meV in lightest mass, the largest cancellation-compatible value of $\cos\phi_2$ is about −0.9211, at $m_0=3.712$ meV. With these inputs, an independently derived uniform lower bound above the exact threshold would prevent cancellation even with the third phase free. A bound close to the threshold can still yield a very small minimum. A physical bound must apply to the phases of the electron-flavor amplitudes in the charged-lepton mass basis and survive variation of the oscillation inputs. [Phase-threshold calculation](evidence/README.html#the-phase-threshold-can-be-weaker-than-a-same-sign-rule)

**Changing the mass term.** A separate normal-ordering texture uses diagonal charged leptons, two real rank-one directions, positive atmospheric and solar coefficients and a relative phase of +2π/3. It fits both mass splittings. The rank-two control gives 2.713 meV. When the third vector is confined to the original null direction, the sampled smaller-root branch gives a minimum of about 1.49 meV under the study's three individual angle cuts.

Tilting the third vector by 17.245° toward the atmospheric vector gives a counterexample to extending that minimum to the larger class. The tilt was selected within the angle window, the complex coefficient was chosen to set the electron--electron mass element to zero, and the other coefficients were recalibrated to both splittings. The lightest mass is 4.629 meV and the solar, atmospheric and reactor angles are 32.625°, 42.870° and 8.793°. Each passes the study's cut of three asymmetric marginal errors around the frozen NuFIT 6.1 values. This is a constructed zero of the leading light-neutrino exchange amplitude. Its compatibility with the joint oscillation likelihood remains open. [Rank-two and null-direction checks](evidence/null-projector-report.html) · [Tilted-term calculation](evidence/misaligned-projector-report.html) · [Counterexample data](evidence/angle-compatible-cancellation-results.json) · [NuFIT 6.1 parameter table, IC23 without SK](https://www.nu-fit.org/sites/default/files/v61.tbl-parameters.pdf) · [Esteban et al., global-fit methods](https://arxiv.org/abs/2410.05380)

**From mass to rate.** A model-wide rate bound requires a specified parameter domain and a lower bound on the full decay rate throughout that domain. Under light-exchange dominance the rate for a given isotope scales as $m_{\beta\beta}^2$, with a factor set by the phase space, axial coupling and nuclear matrix element. Other predicted mechanisms and any allowed interference enter the rate separately. The inverted-ordering floor belongs to the three-light-neutrino benchmark. [Dell'Oro et al., light exchange and nuclear uncertainties](https://onlinelibrary.wiley.com/doi/10.1155/2016/2162659)

[Return to The seam](#seam-double-beta-insert) · [C.16 · Failure condition](#appendix-c-16)
::::

<figure id="fig-043" class="fractus-figure" aria-labelledby="fig-043-label">
<img src="assets/figures/v7/fig-043.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Phase Cancellation" />
<figcaption><span id="fig-043-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 043</span>Phase Cancellation</span> Three-light-Majorana exchange benchmark using the representative masses and weights in Appendix I.1. The lower edge can reach zero over part of the normal-ordering range.</figcaption>
</figure>

For a fixed isotope and nuclear matrix element, the rate is proportional to $m_{\beta\beta}^2$. The published combined germanium limit, from LEGEND-200 together with GERDA and the Majorana Demonstrator, is $T_{\mathrm{ref}}=1.9\times10^{26}$ years at 90% confidence, equivalent to a matrix-element-dependent mass limit $m_{\mathrm{ref}}=75$ to $200$ meV. The analysis also quotes an exclusion sensitivity of $2.8\times10^{26}$ years. That is a separate figure and is not used here. Rescale each endpoint with $T=T_{\mathrm{ref}}(m_{\mathrm{ref}}/m_{\beta\beta})^2$. In the inverted $m_0=0$ benchmark the aligned case gives $4.57\times10^{26}$ to $3.25\times10^{27}$ years. The opposed case gives $3.16\times10^{27}$ to $2.25\times10^{28}$ years. At fixed nuclear matrix element the aligned rate is 6.92 times higher. The two endpoints of each half-life range describe nuclear model variation. A formal exclusion should also propagate oscillation uncertainties and any correlations in model inputs. [LEGEND Collaboration, Physical Review Letters 136, 2026](https://doi.org/10.1103/25tk-nctn)

Observation of the decay establishes lepton-number violation and implies a Majorana mass term under the assumptions of the black-box argument. Interpreting the observed rate as $m_{\beta\beta}$ uses the light-exchange mechanism above. [Schechter and Valle](https://doi.org/10.1103/PhysRevD.25.2951)

### I.2. Continuous phase-selection example

Let $\phi$ be a continuous relative phase and assume an illustrative energy $$V(\phi)=-J\cos\phi+K\cos2\phi,\qquad K>0.$$ For $y=\cos\phi$ this is $2Ky^2-Jy-K$ on $[-1,1]$. Its minimum is $y=\max(-1,\min(1,J/4K))$. The energies at $0,\pi/2,\pi$ are $-J+K,-K,J+K$, so these three values would determine the two coefficients, up to an overall energy offset, if a substrate model gave this form. The minimizer was checked against a 200,000-point phase grid.

  ------------------------------------------------------------------------------------------
                    $J/K$      Angle in $[0,\pi]$   Inverted $m_0=0$, $m_{\beta\beta}$ (meV)
  ----------------------- ----------------------- ------------------------------------------
                       −5                    180°                                     18.388

                        0                     90°                                     36.603

                      0.5                 82.819°                                     38.275

                        1                 75.522°                                     39.877

                        2                     60°                                     42.902

             4 or greater                      0°                                     48.388
  ------------------------------------------------------------------------------------------

This numerical application assumes the selected angle enters the decay amplitude directly. With $J\ge0$ the minimum rate increases by a factor of about 3.96 relative to the unrestricted inverted benchmark. With unrestricted $J/K$ the entire benchmark band is recovered. Both the interaction law and the identification of $\phi$ with a decay phase are inputs. The real spatial overlap below gives a separate route to the two CP-conserving limits.

### I.3. Spatial overlap of two returning modes

On a circle $x\sim x+2\pi$ use the real orthonormal profiles $u_1=\cos x/\sqrt\pi$ and $u_2=\sin x/\sqrt\pi$. Assume a real local coefficient $F(x)=F_0+F_2\cos2x$ for an effective Majorana mass term. Then $$M_{ij}=\int_0^{2\pi}u_i(x)F(x)u_j(x)\,dx.$$ Reflection makes $u_1u_2F$ odd, so the mixed overlap is zero. Using the double-angle identities in the diagonal integrals gives $$M=\mathrm{diag}\left(F_0+\tfrac{F_2}{2},\,F_0-\tfrac{F_2}{2}\right).$$ A periodic quadrature with 16,384 points verified this for $(F_0,F_2)=(1,0.6),(0,1),(1,3)$ to within $10^{-12}$. The signed masses were respectively $(1.3,0.7),(0.5,-0.5),(2.5,-0.5)$.

<figure id="fig-044" class="fractus-figure" aria-labelledby="fig-044-label">
<img src="assets/figures/v7/fig-044.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Mode Overlap" />
<figcaption><span id="fig-044-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 044</span>Mode Overlap</span> Two periodic mode profiles and the illustrated position-dependent coefficient in Appendix I.3. These are supplied toy inputs for testing signed overlap.</figcaption>
</figure>

In a real, CP-conserving basis where the electron-flavor couplings to the signed mass modes are real, a negative mass eigenvalue requires a rephasing by $i$ to make the physical mass positive. Its electron-flavor coupling is then imaginary and its square supplies a relative minus sign in the decay. For a nonzero pair, $|F_0|>|F_2|/2$ gives equal signs and $|F_0|<|F_2|/2$ gives opposite signs. A zero eigenvalue contributes zero.

The fixed-sign result generalizes to a real mode subspace. For real $c_i$, define $v(x)=\sum_i c_i u_i(x)$. Then $c^{\mathsf T}Mc=\int Fv^2 dx$, which is positive for every nonzero combination when $F>0$ everywhere. The same proof gives negative definiteness for $F<0$. A sign-changing profile permits an indefinite overlap, depending on how the modes weight its different regions. Both outcomes satisfy the same periodic return condition. **The open Fractus question is whether the dynamics of a persistent seam enforce a definite sign on the relevant mode subspace.** The example supplies neither those dynamics nor the observed mixing weights.

For the wider fourth-color interpretation, a generator test and a mode test have different roles. A generator $G$ remains unbroken by a background $\Phi$ when $G\Phi=0$ in the appropriate representation. The high-scale Pati-Salam benchmark leaves hypercharge, with electric charge unbroken after electroweak breaking. The candidate mode test $\mathcal C u=e^{i\alpha}u$ asks whether charge conjugation identifies the candidate solution with itself. A full model would specify the fermion operator, the boundary conditions, and the physical identification of a neutral Dirac pair and a self-conjugate mode. Sharing a breaking background can permit both a gauge-sector change and a Majorana mass while leaving their couplings independent. [Pati and Salam](https://doi.org/10.1103/PhysRevD.10.275)

### I.4. Flavor alignment, heavy scales, and CP

In the leading type-I seesaw with invertible Dirac matrix and light mass matrix, $$m_\nu=-m_D M_R^{-1}m_D^{\mathsf T},\qquad
M_R=-m_D^{\mathsf T}m_\nu^{-1}m_D .$$ In the charged-lepton mass basis choose $m_D=\mathrm{diag}(0.001,0.5,100)$ GeV, normal ordering and $m_0=1$ meV. Set $m_\nu=R\,\mathrm{diag}(m_i)R^{\mathsf T}$ with real $R$. Convert all masses to the same units before computing $M_R$. The physical heavy masses in this real exercise are the magnitudes of its eigenvalues.

  ----------------------------------------------------------------------------------------------
  Rotation $R$                    Heavy mass 1 (GeV)    Heavy mass 2 (GeV)    Heavy mass 3 (GeV)
  ----------------------------- -------------------- --------------------- ---------------------
  Identity                          $1.00\times10^6$   $2.87\times10^{10}$   $2.00\times10^{14}$

  $45^\circ$ in the 2-3 plane       $1.00\times10^6$      $8.51\times10^9$   $6.74\times10^{14}$
  ----------------------------------------------------------------------------------------------

This is an inverse calculation with chosen Dirac inputs. A diagonal heavy matrix and diagonal Dirac matrix give zero leptonic mixing in this basis. A different relative orientation preserves the chosen light eigenvalues while changing the inferred heavy scales. In one family $m_{\mathrm{light}}\simeq m_D^2/M_R$. Using $m_D=173$ GeV and $m_{\mathrm{light}}=0.05$ eV gives $M_R\simeq6.0\times10^{14}$ GeV as an illustration. A high-scale mass relation should use the running Dirac parameter evaluated at a stated scale. [Appendix A, fourth-color and seesaw discussion](#appendix-a-the-technical-names-behind-the-plain-language)

The mixing invariant is $J_{\mathrm{CP}}=c_{12}c_{23}c_{13}^2s_{12}s_{23}s_{13}\sin\delta$, with $c_{ij}=\cos\theta_{ij}$ and $s_{ij}=\sin\theta_{ij}$. Using the representative angles of the mixing section $(13^\circ,2.4^\circ,0.2^\circ)$ and $(33^\circ,45^\circ,8.6^\circ)$ in the two sectors gives maxima of $3.20\times10^{-5}$ and $3.34\times10^{-2}$ as $\delta$ varies. Their ratio is about 1,043 at equal nonzero $|\sin\delta|$. For a model expressed in mass matrices, the imaginary part of $\mathrm{Tr}([H_e,H_\nu]^3)$, where $H_f=m_fm_f^\dagger$ in a common left-chiral flavor convention, provides a basis-independent test of oscillation CP violation. The Majorana decay phases in I.1 and the CP asymmetries of heavy-neutrino decays require their own calculations. [Jarlskog](https://doi.org/10.1103/PhysRevLett.55.1039)

::: {.section .draft-insert aria-labelledby="solar-rule-evidence"}
[Draft addition to Appendix I.4]{.draft-indicator}

#### A mass test from the solar angle {#solar-rule-evidence}

Assume that the light mass ratio *m*~1~/*m*~2~ equals tan² θ~12~. Combining this rule with the measured solar splitting gives a lightest mass of 4.335 meV in normal ordering, with a 3.791--4.991 meV envelope from the individual 3σ inputs. Inverted ordering has no solution in those inputs. Applying the same rule to *m*~2~/*m*~3~ would give an atmospheric angle near 23.7°, outside the profile range. A decisive inverted ordering or a precise absolute mass outside the allowed band would test the solar rule. [Inputs and ordering check](evidence/step-angle-check.html)

Fritzsch and Xing obtained the analogous relation for a neutrino-sector angle approximately identified with the solar angle in a texture with vanishing diagonal entries in the first position. Their full texture also gave a reactor angle of about 3°, which misses the measured value. For Fractus the task is to derive the solar rule from a specified seam operator and predict a second observable with the same interaction. [Fritzsch and Xing](https://arxiv.org/abs/hep-ph/0601104) · [Comparison and holdout](evidence/conjecture-literature-check.html#verdict-and-what-would-distinguish-fractus)

**Reactor texture test.** The neighboring-depth benchmark adds a complex electron--tau zero in the full effective light mass matrix in the charged-lepton mass basis. Other terms can fill a zero imposed only on the triplet. Released normal-ordering profiles admit an upper-octant example at 48.31° and give no lower-octant overlap at the reported level-9 cut. The joint likelihood penalty remains open. [Profile inputs and weak-current assumptions](#reactor-mixing-evidence) · [C.10 · Anchor matching](#appendix-c-10) · [I.1 · Separate decay test](#seam-double-beta-evidence)
:::

### I.5. Stability in a continuous depth coordinate

Choose $V(z)=(z^2-1)^2/4$ in dimensionless units and dynamics $\ddot z+\dot z+V'(z)=0$. The equilibria are $z=-1,0,1$. At an equilibrium $z_*$, a perturbation with exponent $\lambda$ satisfies $\lambda^2+\lambda+(3z_*^2-1)=0$. The endpoints have exponents $-1/2\pm i\sqrt7/2$. The middle has exponents $(-1\pm\sqrt5)/2$, so its unstable perturbation doubles in $\ln2/0.618\simeq1.12$ model time units. The potential deliberately supplies two minima and a barrier. The test for a Fractus background is to compute the perturbation spectrum of its own stationary solutions and see which are persistent.

<figure id="fig-045" class="fractus-figure" aria-labelledby="fig-045-label">
<img src="assets/figures/v7/fig-045.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Depth Stability" />
<figcaption><span id="fig-045-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 045</span>Depth Stability</span> The supplied double-well potential has two stable equilibria and an unstable midpoint. This is an illustrative stability check.</figcaption>
</figure>

An earlier numerical study in the author's research files, recorded as SG-MSM, supplies a separate instability for comparison. It placed a scalar field on a grid of cells along the depth coordinate, kept angular patterns up to order seven (the cutoff labeled L7), and computed the lowest squared mass of the field's linear operator. The result was negative and nearly unchanged as the grid was refined: $m^2=-0.0002158410,-0.0002180862,-0.0002168193$ at 60, 120 and 240 depth cells. A negative value that holds steady under refinement points to a real feature of the operator rather than an artifact of the grid. In the study's original relativistic interpretation, it means the zero-field vacuum is unstable. An evolution toward a persistent configuration would require specifying the nonlinear dynamics and their boundary conditions. The study's report (section 6, lowest-mode stability) is held with the author's research files and is not reproduced here.

### I.6. QCD spectral crossover

A conventional finite-volume estimate is $E_{\mathrm{Th}}\sim F_\pi^2/(\Sigma L^2)$ for a four-dimensional box of side $L$. Using the mean-spacing estimate $\Delta\simeq\pi/(\Sigma L^4)$ gives $E_{\mathrm{Th}}/\Delta\sim F_\pi^2 L^2/\pi$. Doubling the side length quarters the crossover energy and quadruples the crossover measured in spacings. With illustrative inputs $F_\pi=92$ MeV, $\Sigma=(270\,\mathrm{MeV})^3$ and $\hbar c=197.327\,\mathrm{MeV\,fm}$, the two estimates are:

  ----------------------------------------------------------------------------------------------
                 $L$ (fm)   $E_{\mathrm{Th}}$ estimate (MeV)   $E_{\mathrm{Th}}/\Delta$ estimate
  ----------------------- ---------------------------------- -----------------------------------
                        2                               4.19                                0.28

                        3                               1.86                                0.62

                        4                               1.05                                1.11

                        6                               0.47                                2.49
  ----------------------------------------------------------------------------------------------

The estimates set the scale of an ordinary volume effect. Where the estimate gives roughly one level or fewer, a broad spectral window should not be inferred from it. The cited study also reports weaker volume dependence for eigenvalues nearest zero in its instanton-liquid calculation. An empirical Fractus comparison should specify the spectral window, unfolding and topology treatment, measure the crossover with the same estimator at each volume, and identify a residual tied to depth. [Osborn and Verbaarschot, letter](https://arxiv.org/abs/hep-ph/9807490) · [Longer study](https://arxiv.org/abs/hep-ph/9803419)

<figure id="fig-046" class="fractus-figure" aria-labelledby="fig-046-label">
<img src="assets/figures/v7/fig-046.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Spectral Crossover" />
<figcaption><span id="fig-046-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 046</span>Spectral Crossover</span> Finite-volume crossover estimates from Appendix I.6, in energy units and in mean spacings. These are estimates under the stated inputs.</figcaption>
</figure>

::: {.section .draft-insert aria-labelledby="qcd-vortex-evidence"}
[Draft addition to Appendix I.6]{.draft-indicator}

#### What the finite-volume vortex comparisons measure {#qcd-vortex-evidence}

**Pure gauge.** In finite Wilson SU(3) ensembles, center-projected local topology remains measurable near 1.09 *T*~c~(*L*) on 12³ and 16³ when no winding is detected in the sampled fields. The projected 20³ sample ends near its transition. The paired scans leave the relative timing of the local and winding changes unresolved. Projected charge also correlates weakly with flowed charge on matched fields. [Matched projection and thermometry](evidence/vortex-topology-results.html)

**Valence spectra.** The lowest-mode localization changes with temperature in the pilot. The larger 672-field comparison, which matches other properties of the simulated fields, weakens the case for winding-specific localization. A mass-derivative proxy has substantial low-mode support at the tested mass. Its matched winding contrast and an associated threshold shift remain unresolved. These are finite pure-gauge comparisons with valence probes. [Localization study](evidence/staggered-spectrum-stage2-results.html) · [Feedback proxy](evidence/quark-feedback-results.html)

**Heavy source and dynamical quarks.** At the strongest tested proxy field, *h* = 0.02, the 2σ upper limits on local-minus-winding offsets are 0.04205 and 0.03960 in units of the study's *T*~pc~ for density and branching. The scan leaves a positive trend with *h* unresolved and is sensitive to fit windows. The published dynamical Gen2L study uses cluster extent on spatial slices for its connectivity comparison. Applying both extent and winding to the same ensembles would test how much of the difference follows from the observable. The FASTSUM reader validation and new measurements await gauge-file access. [Heavy-source analysis](evidence/final_summary.html) · [Mickley et al.](https://arxiv.org/html/2411.19446v2) · [FASTSUM scope](evidence/notes.html)

[C.15 · What builds the strong grip](#appendix-c-15) · [D.35 · Comparisons to run](#appendix-d-35) · [Thermal passage](#thermal-comparison-insert) · [Atlas and gauge-group controls](qcd/review.html#confinement-study)
:::

[Vary the box size in the finite-volume estimate](qcd/review.html#spectral-crossover)

### I.7. Bell correlations with no signaling

Let outcomes $A,B$ be $\pm1$ and let the settings be angles $a,b$. Use the comparison law $$P(A,B\mid a,b)=\frac{1+AB\,E(a,b)}4,\qquad E(a,b)=-v\cos(a-b),\quad 0\le v\le1 .$$ Summing either outcome gives $1/2$, independent of the remote setting. At angles $a=0,\pi/2$ and $b=\pi/4,-\pi/4$, the CHSH combination has $S=2\sqrt2\,v$. The evaluated values are $S=1.838$ at $v=0.65$, $2$ at $v=1/\sqrt2$, $2.263$ at $v=0.80$, and $2.828$ at $v=1$. The continuous model would need to produce probabilities with these two properties from its own rules. The cosine correlation is supplied here as the comparison law. [Hensen et al., loophole-free Bell experiment](https://arxiv.org/abs/1508.05949)

<figure id="fig-047" class="fractus-figure" aria-labelledby="fig-047-label">
<img src="assets/figures/v7/fig-047.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Bell Marginals" />
<figcaption><span id="fig-047-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 047</span>Bell Marginals</span> The supplied Bell comparison law has an angle-dependent joint correlation and constant single-site marginals. The comparison does not derive either property from the substrate.</figcaption>
</figure>

### I.8. Light-link travel-time scale

[]{#light-timing-test}For a constant fractional speed difference $\epsilon=(v-c)/c$ of small magnitude, the arrival residual relative to a signal moving at $c$ is $\Delta t\simeq-(D/c)\epsilon$ for simultaneous emission in this approximation. At $D=40$ Mpc, $|\epsilon|=10^{-15}$ yields $|\Delta t|=4.12$ s. A real comparison needs the emission-time difference and the law for propagation across the frequencies and distances involved. The GW170817 and GRB 170817A analysis gives a concrete measured comparison under its source assumptions. [LIGO-Virgo, Fermi GBM, and INTEGRAL](https://doi.org/10.3847/2041-8213/aa920c)

<figure id="fig-048" class="fractus-figure" aria-labelledby="fig-048-label">
<img src="assets/figures/v7/fig-048.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Arrival Offset" />
<figcaption><span id="fig-048-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 048</span>Arrival Offset</span> The arrival residual for a small fractional speed difference under simultaneous emission and a 40 Mpc baseline. The sign distinguishes early and late arrival.</figcaption>
</figure>

::: {.section .draft-insert aria-labelledby="clock-controls-evidence"}
[Draft addition to Appendix I.8]{.draft-indicator}

#### What a clock comparison must control {#clock-controls-evidence}

The conformal control gives identical calibration records but different held-out proper times. An equal-elapsed-time control changes geometric phase by changing the quantum path. Standard relativity and quantum mechanics already distinguish these two effects. The reversible counter also needs a prepared reference to retain a tick record. A candidate clock law must specify the metric or its derivation, isolate dynamical from geometric phase, and say how the prepared counter is read. The smooth diffusion comparison supplies a separate control for dimension inferred from a fitted slope over a finite window. [Calibration comparisons](evidence/README.html) · [Equal-time phase](evidence/equal-time-phase-report.html) · [Counter](evidence/reversible-counter-report.html) · [Diffusion](evidence/diffusion-closure-report.html)

[C.13 · Clock test](#appendix-c-13) · [D.36 · Pattern of the links](#appendix-d-36) · [D.37 · Crease moves](#appendix-d-37)
:::

### What the appendix establishes for the research program

The decay calculation supplies a quantitative consequence if the seam fixes the signs of its overlap. The circle calculation shows exactly where the sign enters and why the periodic return condition alone admits both outcomes. The persistent-background condition is the next Fractus-specific derivation. The other calculations give comparisons for flavor alignment, instability, spectral crossover, joint outcome probabilities, and light propagation. The arithmetic, algebra, and numerical checks in this appendix use the stated assumptions and published inputs. The SG-MSM stability result is taken from the earlier study as recorded.

## Appendix J: Can one background fix the heavy neutrino's mass? (task 47)

This appendix asks one question. In the one-background Pati-Salam benchmark, a single field gives mass both to the heavy carriers of the broken forces and to the heavy neutrinos, but through separate couplings, so the ratio between those masses is free. Can a Fractus mechanism fix that ratio? Failing that, can the seam select a pattern among the heavy neutrino masses while leaving their common scale free? Those are the two targets. The sections below record routes toward each, some borrowed from existing models and some worked out for this document. They are partial routes, and none is settled. Every route tried so far leaves the ratio free unless an added rule fixes it, and the flavor pattern still needs a reason for the seam to select it. Task 47 stays open. Each section states its assumptions, technical terms are explained where they first appear, and the closing table says where each route stops.

### J.1. What the shared background fixes

Take the one-background Pati--Salam benchmark with a triplet of the mirror weak force in the $(10,1,3)$ representation, listed in $SU(4)_C,SU(2)_L,SU(2)_R$ order. Its neutral vacuum value $v_R$ breaks the extended symmetry while leaving hypercharge intact. At tree level, in a fixed normalization, $$M_{W_R}=C_Wg_Rv_R,\qquad M_{\mathrm{LQ}}=C_{\mathrm{LQ}}g_4v_R,\qquad M_R=v_R f.$$ The constants $C_W$ and $C_{\mathrm{LQ}}$ are fixed by the representations and field normalization. The symmetric Majorana matrix $f$ has nonnegative Takagi values $\sigma_i(f)$. These are the singular values of a complex symmetric matrix, which is the form a Majorana mass matrix takes, and they determine the heavy masses before small Dirac mixing corrections. Thus $M_{N_i}/M_{W_R}=\sigma_i(f)/(C_Wg_R)$, while the leptoquark comparison uses $C_{\mathrm{LQ}}g_4$. The vacuum value cancels from these ratios. The gauge kinetic term and the Majorana interaction remain independent invariants. [Pati and Salam](https://doi.org/10.1103/PhysRevD.10.275) · [Babu and Mohapatra, Eqs. 1--5](https://arxiv.org/pdf/hep-ph/9209215)

The illustrative one-family seesaw with $m_D=173$ GeV and $m_\nu=0.05$ eV gives $M_N\simeq6.0\times10^{14}$ GeV. For that fixed $M_N$, a lighter $W_R$ requires a larger $|f|/g_R$. A smaller $m_D$ can lower $M_N$ at the same light mass. A quantitative comparison would use the running Dirac input at the appropriate matching scale.

### J.2. What the existing models supply

- **Gauge--Higgs unification.** In gauge--Higgs unification the Higgs field is the component of a force field that points along an extra dimension, so a higher-dimensional gauge vertex can tie a Dirac Yukawa interaction to the gauge coupling. Lim and Maru show calculable corrections to that equality. In what follows, bulk means spread through the extra dimension and brane means confined to a boundary of it. Hasegawa and Lim's first neutrino model has an independent bulk Majorana mass in Eq. 11. Their second construction uses a higher-dimensional operator and a double seesaw. Hosotani's inverse-seesaw model instead introduces ultraviolet-brane Majorana terms. In the six-dimensional model of Gogoladze, Mimura and Nandi, a vacuum value can break Pati--Salam and enter a brane Majorana interaction, whose coefficient still enters separately. [Lim and Maru](https://arxiv.org/abs/0904.0304) · [Five-dimensional top/weak comparison](https://arxiv.org/abs/2105.03661) · [Hasegawa and Lim](https://arxiv.org/pdf/1804.04270) · [Hosotani](https://arxiv.org/abs/2507.08321) · [Gogoladze, Mimura and Nandi](https://arxiv.org/pdf/hep-ph/0302176)
- **Reduction of couplings.** Kubo and collaborators find relations between gauge and Yukawa couplings that are preserved as the couplings change with energy, called renormalization-group invariant relations. Their supersymmetric $SO(10)$ examples include reduced interactions involved in heavy-neutrino mixing. The method can test a proposed coupling relation, but the examples examined give no Pati--Salam prediction for $M_{N_i}/M_{W_R}$. [Reduction program](https://arxiv.org/abs/hep-ph/9411222) · [Supersymmetric $SO(10)$ examples](https://arxiv.org/pdf/hep-ph/9512258)
- **Flavor from a common multiplet.** In the restricted $SO(10)$ model with one $10$ and one $126$ in the Yukawa sector, the $126$ matrix appears in both charged-fermion masses and the heavy Majorana matrix. Charged-fermion data can constrain the neutrino flavor pattern under the model's assumptions. The seesaw scale and the gauge-coupling comparison remain separate inputs. [Babu and Mohapatra](https://arxiv.org/abs/hep-ph/9209215) · [Neutrino-mass review](https://arxiv.org/abs/hep-ph/0411131)
- **Spectral geometry and singlet mediation.** The spectral approach builds a particle model from the spectrum of a generalized Dirac operator. Its composite Pati--Salam example carries a separate $k_{\nu_R}$ entry in its finite Dirac operator. In the Hall--Harigaya--Shpilman example a heavy neutral singlet field $S$ carries the mass between the background and the neutrino. In its heavy-singlet limit, $M_N\simeq |y|^2v_R^2/|M_S|$. Removing a direct triplet Yukawa leaves the mixing $y$ and the scale ratio $M_S/v_R$ to be explained. It is the active light mass that is radiative in this limit. [Spectral Pati--Salam, Eqs. 2.20--2.22](https://arxiv.org/pdf/1507.08161) · [Hall, Harigaya and Shpilman](https://arxiv.org/pdf/2311.10274)

### J.3. Mirror return and shared overlap

Mirror return here means a pattern coming back onto its own mirror image, the self-mirrored target of the overturn read as a return, rather than onto itself beside a distinct partner. In the neutral component example, $N_R$ has $(T_R^3,B-L)=(1/2,-1)$ and $\Delta_R^0$ has $(-1,2)$. Both have $Y=T_R^3+(B-L)/2=0$. For $\Delta_R^0=v_Re^{i\theta}$, an involution, an operation that gives back the original when applied twice, that respects changes of phase on the doubled neutral field is $$J_\theta(N_R,N_R^c)=(e^{-i\theta}N_R^c,e^{i\theta}N_R).$$ The fixed subspace identifies the two chiral components in the doubled description up to a charge-conjugation phase. This is a kinematic candidate for mirror return. At fixed $v_R$ and $\theta$, multiplying the real coefficient of the allowed Majorana interaction by two leaves $J_\theta$ and the gauge masses intact at tree level while doubling the heavy neutrino mass. A protected identity would not remove this variation unless its implementing action also constrains the interaction.

The overlap test uses a common circle profile $v(x)=v_0(1+\epsilon\cos2x)$, a flat carrier mode and a neutrino mode proportional to $\cos x$. With normalized mode weights and the group factor suppressed, $$M_N=fv_0(1+\epsilon/2),\qquad
M_B^2=g_R^2v_0^2(1+\epsilon^2/2).$$ Even an imposed $f=g_R$ leaves a continuously variable ratio for $|\epsilon|<1$. A shared profile and a shared coefficient still allow different mode weights and different powers of the background.

A supersymmetric Higgs example does fix a vector-to-fermion ratio of one. Supersymmetry pairs every boson with a fermion of equal mass. Its massive vector multiplet contains a Dirac fermion. As a quadratic test, keep the vector mass $m$ and replace the Dirac mass matrix by $\left(\begin{smallmatrix}\delta&m\\m&0\end{smallmatrix}\right)$. The two physical masses for real $\delta\ge0$ are $(\sqrt{\delta^2+4m^2}\pm\delta)/2$. They give ratios 1.618 and 0.618 at $\delta=m$. The independent Majorana term shifts the ratio while the vector mass is held fixed. [Supersymmetric vector multiplet](https://arxiv.org/pdf/hep-ph/9709356)

### J.4. A shared operator and two different returns

On a circle, let $D=\partial_y+s(y)$ with real periodic $s$. On compatible domains, the squared-mass operators $D^\dagger D$ and $DD^\dagger$, the two orderings of the same first-order operator, have the same positive eigenvalues. If $D^\dagger D u=m^2u$ with $m>0$, then $Du$ is the partner eigenmode. With $s(y)=0.6+A\cos y+0.2\sin2y$ and $A=0,0.5,1,2$, the lowest mass ranged from 0.594 to 0.073, while the lowest eight paired squared masses agreed within $4\times10^{-13}$ in circle units on the 64-point grid. Adding 0.1 to the fermion squared-mass operator alone moved the lowest ratio from 1 to 1.13 and 4.47 at the two ends of that profile scan. The construction requires a symmetry of the action to protect the common operator. A map commuting with unbroken hypercharge cannot pair a charged $W_R$ with a neutral neutrino. A neutral heavy carrier is the more direct comparison for such a map. [Cooper, Khare and Sukhatme on operator pairing, §2](https://arxiv.org/abs/hep-th/9405029)

<figure id="fig-049" class="fractus-figure" aria-labelledby="fig-049-label">
<img src="assets/figures/v7/fig-049.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Ratio Freedom" />
<figcaption><span id="fig-049-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 049</span>Ratio Freedom</span> The shared-operator benchmark retains ratio one. The independently shifted toy operator changes the ratio at the two reported profile endpoints.</figcaption>
</figure>

A return sector is the family of modes that share one way of coming back around the circle. Periodic modes return unchanged after one lap, and antiperiodic modes return with their sign flipped. A periodic mode $u$ becomes antiperiodic under $Uu=e^{iy/2}u$. With the fermion operator $D_F=\partial_y+s-i/2$, one has $D_FU=UD$. The paired spectra coincide for every profile, because the derivative connection cancels the boundary sign in the combined return. In the same scan the lowest ratios with no compensation were 1.298, 1.097, 1.058 and 1.048. With half compensation they were 1.083, 1.046, 1.029 and 1.024. With full compensation all were 1.000. The lowest eight paired masses agreed within $2\times10^{-14}$ across the 32-, 64- and 96-point checks. This construction gives equal spectra with an effectively trivial twist, leaving the question of pairing with a physically active twist open.

### J.5. Discrete return, double circuits and scale

Two reflections in a plane can each square to the identity while their product rotates by twice the angle between their axes. If the two reflections implement successive steps of a return, the full twist stays continuous as the angle varies. Requiring the full return to be a nontrivial orientation-preserving involution in two real dimensions forces $-I$. The reason a seam would enforce that stronger rule remains open. In Scherk--Schwarz models, where a field may come back around a curled dimension with a twist, a mode with eigenphase $e^{2\pi i\omega}$ has compact wave number $(n+\omega)/R$. The first periodic excitation and lowest antiperiodic mode on a uniform circle give the ratio $1/2$. [Barbieri, Hall and Nomura](https://arxiv.org/pdf/hep-th/0107004)

A double circuit means a pattern that must go around the seam twice before it returns to itself, the same two-lap return as the spin double cover; the term has nothing to do with its electrical meaning of two circuits on one line. On a double cover of the same seam, the sectors still have one-circuit signs $+1$ and $-1$. Use $D=\partial_y+s$ and mass values from its singular spectrum. With $s=A\cos jy$, the ratio of the lowest antiperiodic mass to the first positive periodic mass is:

  Seam harmonic     $A=0.25$   $A=0.5$   $A=1$
  --------------- ---------- --------- -------
  $\cos y$             0.376     0.264   0.112
  $\cos2y$             0.557     0.602   0.659
  $\cos3y$             0.502     0.508   0.526

The 49- and 97-mode Fourier calculations agreed to the displayed precision. In $D^\dagger D=-\partial_y^2+s^2-s'$, the first harmonic splits the modes at $\pm1/2$ at first order, yielding masses $1/2\pm A/2+O(A^2)$. The second harmonic instead splits the periodic pair at $\pm1$. Higher mode ratios can also move when a seam harmonic connects the relevant states.

An exact dilation is a separate calculation. Doubling the length and setting $s_{\mathrm{long}}(y)=s_{\mathrm{short}}(y/2)/2$ scales the whole operator by one half when the boundary conditions correspond. With matching periodic returns the ratio remained 0.500 across the scan. A 10% increase in the prescribed long-profile amplitude changed it to 0.519 at short-profile amplitude 1. With an antiperiodic longer circuit and exact dilation, the lowest fermion to first massive carrier ratio was 0.250, 0.132 and 0.056 for short-profile amplitudes 0, 0.5 and 1. Depth scaling needs a rule pairing the physical return sectors.

A seam with threefold repetition removes the first and second harmonics. For $s=A(\cos3y+0.4\sin6y)$, amplitudes 0.05, 0.10 and 0.20 gave ratios 0.500094, 0.500375 and 0.501482, consistent with a quadratic departure. At $A=0.20$, adding $0.01\cos y$ moved the ratio to 0.496469. This is approximate protection against a leading shift, conditional on the seam symmetry. The dilation and threefold checks agreed on 48- and 96-point grids.

### J.6. Shared travel time and four-dimensional masses

Let $v(y)>0$ be periodic and use $K=-i\sqrt v\,\partial_y\sqrt v$. With $x(y)=\int^y dy'/v(y')$ and wave amplitude multiplied by $\sqrt v$, this becomes $-i\partial_x$ in the travel-time coordinate. For sector times $T_B$ and $T_F$, the first positive periodic frequency is $2\pi/T_B$ and the lowest antiperiodic absolute frequency is $\pi/T_F$. The ratio is $T_B/(2T_F)$. Equal total times give exactly $1/2$ for arbitrary positive speed profiles in this propagation-only operator. On 48- and 96-point grids a common speed gave 0.500000000. With $v_B=\exp(\cos y+0.25\sin2y)$ and $v_F/v_B=\exp(\delta\cos y)$, $\delta=0.1$ and 0.3 shifted the ratio to 0.477 and 0.431. A seam law would need to enforce the travel-time relation and constrain other terms in the operators.

<figure id="fig-050" class="fractus-figure" aria-labelledby="fig-050-label">
<img src="assets/figures/v7/fig-050.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="Two Returns" />
<figcaption><span id="fig-050-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 050</span>Two Returns</span> The antiperiodic sign reverses after one lap and returns after two. The periodic sector returns after one lap. These boundary conditions alone do not fix a physical mass ratio.</figcaption>
</figure>

The compact frequency does enter physical four-dimensional mass terms in existing gauge and fermion models. A periodic Kaluza--Klein vector, a copy of a force carrier that gains mass from motion around the curled dimension, acquires $m^2=n^2/R^2$ from the compact derivative. A gaugino is the fermion partner of a force carrier in supersymmetry. A generic Scherk--Schwarz twist $0<\omega<1/2$ gives a Majorana gaugino at $\omega/R$. At exact antiperiodicity the standard maximally twisted model has a degenerate Dirac pair at $1/(2R)$ protected by a residual charge. The half-twist mass value alone leaves the Majorana assignment open. So the cleanest version of the one-half ratio comes with an ordinary Dirac pair, which strains the seam reading without excluding it. An orbifold is a curled dimension folded onto itself so that it has endpoints. An orbifold gaugino and a Kaluza--Klein vector are the nearest existing analogues of the heavy neutrino and $W_R$. [Generic twist](https://arxiv.org/pdf/hep-th/0107004) · [Maximal twist and Dirac gauginos](https://lss.fnal.gov/archive/2015/pub/fermilab-pub-15-526-t.pdf)

Independent terms can move the ratio without changing either return sign. For a compact interval of length $L$ with the fermion mass held at $\pi/(2L)$, add a gauge-invariant endpoint kinetic coefficient $r$ in the vector sector, an extra term at one endpoint that changes how strongly the vector field's motion is weighted there. Solving the first massive vector matching equation gives:

  -----------------------------------------------------------------------------------------------------------------------------
                    $r/L$   Single endpoint, $\tan(m_B L)=-r m_B$   Equal coefficients at both endpoints, $\cot(m_B L/2)=r m_B$
  ----------------------- --------------------------------------- -------------------------------------------------------------
                        0                                   0.500                                                         0.500

                     0.05                                   0.525                                                         0.550

                     0.10                                   0.549                                                         0.598

                     0.25                                   0.611                                                         0.729

                     1.00                                   0.774                                                         1.202
  -----------------------------------------------------------------------------------------------------------------------------

Entries are $M_F/m_B$ from numerical root solving. Equal endpoint terms preserve endpoint exchange while shifting the vector mass. Four-dimensional supersymmetry ties the masses within a vector multiplet, with a Dirac pair in the example above. The residual symmetry of the exact half twist likewise protects a Dirac pair. These tests leave open an action symmetry that both selects a physical Majorana mode and constrains independent bulk and boundary terms. [Localized kinetic operators](https://arxiv.org/abs/hep-th/0302023)

### J.7. Running toward a ratio

A separate possibility is an attractive renormalization-group trajectory, a path in the running of the couplings toward which different starting values are drawn as the energy changes. In a one-Yukawa truncation with three fermion families, one complex bidoublet (the field that carries the ordinary Higgs, a doublet under both weak forces) and $(10,1,3)$, use the one-loop gauge coefficients $b_R=11/3$ and $b_4=-23/3$ in $16\pi^2\beta_g=b g^3$. Write $x=\sqrt a\,f/g_R$ where $a>0$ is the coefficient of the retained Yukawa self-term. With gauge terms from the right-chiral fermion representation, $$16\pi^2\frac{d\ln x}{d\ln\mu}=
\bigl(x^2-9/2-b_R\bigr)g_R^2-\frac{45}{4}g_4^2.$$ The instantaneous zero of this expression moves as $g_4/g_R$ runs. Starting at illustrative values $g_R=0.55$, $g_4=0.60$, and $x=0.5,1,2,4$, numerical integration toward lower energies reduced the maximum-to-minimum spread from 8.00 to 6.94, 5.98, 5.08 and 4.19 after 2, 4, 6 and 8 decades, respectively. The run shows partial convergence for the chosen inputs. Three limits apply. No starting scale or mirror-breaking scale $v_R$ is specified, and the running only applies above $v_R$, where the Pati--Salam symmetry is unbroken, so the decades counted here must fit inside that window. The spread narrows while all four values of $x$ climb, driven mostly by $g_4$, which grows from 0.60 to about 1.0 over eight decades. And the narrowing is not a fixed point, since no value of $x$ is held in place. Establishing a predictive attractor would require the full coupled flavor running and threshold matching. [Reduction of couplings](https://arxiv.org/pdf/hep-ph/9512258)

### J.8. A flavor pattern with an open scale

If the seam makes three neutrino return modes equivalent under permutations, the symmetric coupling takes the form $f=aI+bJ$, where every entry of $J$ is one. The singlet has coupling $a+3b$. The two modes orthogonal to it have coupling $a$. The heavy Majorana masses are $v_R|a+3b|$ and a pair at $v_R|a|$. The degeneracy is fixed by symmetry. The singlet-to-doublet ratio and overall scale are free. If the same symmetry holds exactly in the Dirac sector, the light seesaw also has a degenerate pair and gives only one independent nonzero mass-squared splitting.

This structure is not new. A mass matrix unchanged by permutations of three flavors belongs to the S3 family of discrete flavor symmetries. Harrison and Scott tied such permutation symmetry to the tribimaximal mixing pattern, which broke in 2012 when the smallest neutrino angle was measured to be nonzero, as the section on what chaos forgets records. Here the permutation acts on heavy return modes, and its orientation relative to the charged leptons is left open, so it does not by itself predict tribimaximal mixing. It inherits that history as context, not as support. [Harrison and Scott](https://arxiv.org/abs/hep-ph/0302025)

To test the smallest simple breaking, take $M_R=\operatorname{diag}(M,M,2M)$ and $m_D=\operatorname{diag}(d,d+\varepsilon,d_S)$ in the doublet, doublet, singlet basis. The rank-one change in $m_D$ leaves the heavy Majorana block degenerate at tree level while splitting the light masses. For the illustrative inputs $m_1=10$ meV, $\Delta m_{21}^2=7.4\times10^{-5}\ {\mathrm{eV}}^2$ and $\Delta m_{31}^2=2.5\times10^{-3}\ {\mathrm{eV}}^2$, the light masses are 10.000, 13.191 and 50.990 meV. At $M=10^{12}$ GeV the required Dirac masses are 3.162, 3.632 and 10.099 GeV, giving $\varepsilon/d=0.1485$. A 15 percent difference between the two doublet Dirac masses is not a small breaking, so this toy is better read as a symmetric heavy sector with a substantially broken Dirac sector. The exact block formula $2d_i^2/(M_i+\sqrt{M_i^2+4d_i^2})$ confirms the light masses to the displayed precision. The physical heavy eigenmasses also receive tiny tree-level Dirac-mixing shifts beyond the heavy block.

In a comparison model, the Standard Model plus heavy singlet neutrinos, impose exact heavy-block degeneracy at $100M$ and estimate the splitting from Dirac-Yukawa running alone. With $y_i=d_i/(174\ {\mathrm{GeV}})$, the leading-logarithm estimate is $|\Delta M|/M\simeq 2|y_2^2-y_1^2|\ln(100)/(16\pi^2)$. It gives approximately $6.1\times10^{-8}$, $6.1\times10^{-6}$ and $6.1\times10^{-4}$ at $M=10^{10}$, $10^{12}$ and $10^{14}$ GeV, respectively. The calculation holds the Yukawas fixed across the interval and omits the Pati--Salam threshold effects. Direct symmetry breaking in the heavy sector could change the splitting. The light masses were inputs to the exercise. The perturbation's orientation relative to charged leptons, and hence physical mixing and CP phases, need an independent rule. [One-loop seesaw running](https://arxiv.org/abs/hep-ph/0501272)

### J.9. What remains open

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Candidate                                                 Bounded result                                                                                                                                                                    Open question
  --------------------------------------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- -----------------------------------------------------------------------------------------------------------------
  Shared breaking field, mirror return, or common overlap   Each leaves an independent way to vary the ratio.                                                                                                                                 Can the full action tie the Majorana and gauge coefficients?

  Shared operator                                           Exact pairing survives common profile changes. Pairing opposite return signs by compensation cancels the effective twist.                                                         Can a physical symmetry identify a Majorana mode and protect the operator relation?

  Discrete return, doubling, depth scaling                  A fixed sign preserves mode admissibility while mass ratios drift. Dilation works within matching sectors, and threefold symmetry suppresses leading drift.                       Does seam dynamics relate the operators across the two return sectors?

  Equal travel time                                         Gives one half for pure propagation with different returns. The clean half-twist example gives a Dirac pair, not a self-mirrored state, and boundary terms can shift the ratio.   What symmetry selects a Majorana mode and constrains independent terms?

  Running                                                   The tested truncation narrows the spread partway, with no fixed point and no stated scale window.                                                                                 Can a specified model and thresholds yield a predictive attractive trajectory?

  Permutation-symmetric flavor (S3 type)                    A nearly degenerate heavy pair can coexist with a split light pair in the toy.                                                                                                    Why would a persistent seam select the permutation symmetry and put the breaking primarily in the Dirac sector?
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

<figure id="fig-051" class="fractus-figure" aria-labelledby="fig-051-label">
<img src="assets/figures/v7/fig-051.jpg" loading="lazy" decoding="async" width="1200" height="675" alt="What Stays Free" />
<figcaption><span id="fig-051-label" class="fractus-figure__label"><span class="fractus-figure__number">Fig. 051</span>What Stays Free</span> Bounded results from Appendix J. The suggested symmetries or travel-time relations leave open which assumptions a physical seam law would enforce.</figcaption>
</figure>

Task 47 remains open on both targets. The absolute ratio needs a physical action that constrains all independent shifts. The flavor candidate needs a seam mechanism that predicts its form and breaking. The tests identify where each proposed mechanism loses predictive power under the stated assumptions.

::: {.section .draft-insert aria-labelledby="mirror-branch-evidence"}
[Draft addition to Appendix J]{.draft-indicator}

#### Tests of the mirror scale and the two-term branches {#mirror-branch-evidence}

The one-family fold example extends to two contributions under the induced-triplet scaling in "The first lean." The aligned benchmark has two heavy solutions per mode, giving eight possible assignments at fixed inputs. The standard multi-family duality assumes symmetric Dirac Yukawas. The parity realization uses a Hermitian Dirac matrix in general, so the aligned branch count by itself leaves the general parity and leptogenesis calculation open. [Two-term assumptions](#two-term-fold-insert) · [Akhmedov and Frigerio](https://arxiv.org/abs/hep-ph/0509299) · [Parity and phase comparison](evidence/phase-check.html)

The elementary triplet can be compared with alternate breaking representations using the Z′ to right-handed W mass ratio at specified couplings and matching scale. Identifying this scale with the fold is an additional hypothesis. The numerical running and the matter yield under exact parity remain research calculations. The one-flavor relative-triplet phase control shows a possible source of CP violation, and in the minimal scalar potential that phase is generally tied to the bidoublet phase. [Representation and running assumptions](evidence/triplet-seam-statement.html) · [Branch comparison](evidence/leptogenesis-chooser.html) · [Relative phase check](evidence/route-c-seam-phase.html)

[Compare the eight branch spectra](double-cone.html#spectra-title) · [D.47 · Tie the two couplings](#appendix-d-47) · [Carriers · Z and Z′](#z-hinge-insert)
:::

::: {.section .draft-insert aria-labelledby="appendix-k-flavor-wall"}
[Draft appendix]{.draft-indicator}

## Appendix K: A flavor wall and its holdout tests {#appendix-k-flavor-wall}

In the Standard Model the Higgs couples to each charged fermion with a strength inferred from its mass. This toy wall uses an extra depth coordinate and a compact angle to look for a common geometry behind those strengths. The benchmarks use prescribed or model-dependent wall profiles. They leave family selection, physical wall dynamics and neutrino masses open.

**Scope and confidence.** The study tested charged-lepton masses, weak-current rates, quark mixing, wall width and internal parity on specified model backgrounds. The muon mass was held out of the electron and tau fits. The weak rates and mixing angles provide separate checks on the fitted models. The numbers below are conditional estimates from the stated inputs. Differences between variants measure sensitivity to the choices tested. The study gives no statistical confidence interval or coverage of the full model space. [Experiment record and model assumptions](availability.html#research-archive)

### K.1. Charged-lepton hierarchy

With only the doublet overlap, the frozen wall loses the charged hierarchy. Fitting the electron and tau with a singlet-weighted two-term interaction gives a held-out muon mass of 108.70 MeV, about 2.9% above 105.66 MeV. The heavy-doublet variant gives 107.96 MeV, about 2.2% high, with the portal fitted. A one-term result of 108.98 MeV uses a specified profile point in the lever study. Allowing a direct doublet term in the main benchmark broadens the possible muon masses to 97.76--108.70 MeV across the nonnegative mixtures that fit the electron and tau. This range describes that choice of model and parameters. [Two-term fit and direct-term sensitivity](evidence/higgs-yukawa-results.html) · [Heavy-doublet fit](evidence/yukawa-mediator-results.html) · [Profile sensitivity](evidence/lever-study-results.html)

### K.2. Weak currents

The frozen wall gives a tree-level muonic-to-electronic tau width ratio of 0.99093, about 1.8% above the comparison value of 0.97311 from the branching-fraction central values. The discrepancy stays in the same direction under the tested changes to chirality. This is a comparison of central values. A precision exclusion would require matching the radiative corrections and propagating the uncertainties. In the shared-kink control a universal W pole coexists with family-dependent contact exchange. The rate test probes the full weak interaction. [Decay comparison](evidence/charged-current-holdouts.html) · [Pole and contact exchange](evidence/gauge-wall-results.html)

### K.3. Quark orientation

Fitting quark masses can still miss the CKM angles, because weak currents compare the orientation of the two mass bases. The search found six mass-fitting branches per sector in each of three real texture prescriptions at each tested scale. Across the 36 up/down branch pairs per comparison, none passed all three angle checks. In the tested textures common phases cancel. A relative complex interaction can give a nonzero CP invariant while missing the held-out angles. Conjugating that input reverses the sign without changing the masses or mixing magnitudes. An independent rule must select the orientation and phase. [Orientation and CP controls](evidence/quark-orientation-report.html) · [I.4 · Measured comparison](#i.4.-flavor-alignment-heavy-scales-and-cp)

### K.4. Wall width

Matching the lightest radial doublet fluctuation to the Higgs mass gives an inverse width near 0.7 TeV on one branch and near 1.7 TeV when the singlet term is removed from the potential. The study checked two box sizes and two grid spacings. The two values show how the inferred scale shifts between potential choices. The width has yet to be determined from independent data. [Width calculation](evidence/higgs-wall-width-results.html)

### K.5. Internal parity

The minimal internal parity is broken by the diagonal chiral localization terms. A separate full-line, mirror-related replica can make the localization algebra parity-compatible and has zero net chirality before any boundary projection. [Minimal parity](evidence/charged-current-holdouts.html#what-the-bulk-parity-can-protect) · [Full-line replica](evidence/common-background-report.html)

### K.6. What would rule a model out? {#appendix-k-alternatives}

The frozen wall was tested against two correlated tau weak-current measurements. Using experimental uncertainties alone, the joint comparison gives a χ² of 92.8 for the original wall and 1.8 for lepton universality. This weighs against the frozen calculation. A precision test would have to include the radiative corrections and propagate uncertainties in the model inputs and shared measurements. To exclude a wider class of flavor walls, specify the allowed interactions and parameter ranges and show that every model in that class which fits the calibration data still misses the independent measurements at the stated precision. [Joint weak-current comparison](evidence/charged-current-holdouts.html)

Two alternatives address different parts of the result. A direct Higgs coupling can help explain the mass fit. In the tested wall it introduces a free coefficient after the electron and tau are fitted. An independently predicted muon mass or Higgs coupling ratio would test the choice. A wall with a different parity implementation could change the mode spectrum and weak currents. A version with same-representation fermion copies can preserve parity in the bulk, and its boundary conditions would have to yield the observed chiral modes. Then the same model would need to predict the weak rates and quark mixing without fitting them. [Direct Higgs term](evidence/higgs-yukawa-results.html) · [Parity and mode count](evidence/common-background-report.html)

### K.7. Prior work and comparisons for future tests {#appendix-k-prior-work}

A common model needs a field configuration, such as a wall or vortex, and rules for how particles interact with it. The configuration gives the modes a place to form. The interactions and boundary conditions determine which modes occur and how they couple. The comparisons below give separate tests of those ingredients.

- **Weak decay.** The Standard Model uses a universal charged-current coupling for the charged leptons. Lepton masses change the available phase space, and radiative corrections refine the rates. This is the baseline for a wall model that predicts a change in the currents. [HFLAV lepton universality tests](https://hflav-eos.web.cern.ch/hflav-eos/tau/end-2023/lepton-univ.html)
- **Masses and mixing from overlaps.** Arkani-Hamed and Schmaltz showed how separating fermion profiles in an extra dimension can give very different interaction strengths. Mirabelli and Schmaltz found a configuration that fit the charged-fermion masses and quark mixing data used in their study. A Fractus comparison should state which profile parameters are fixed by the model, which are fitted, and which measurements are held out. [Arkani-Hamed and Schmaltz](https://arxiv.org/abs/hep-ph/9903417) · [Mirabelli and Schmaltz](https://arxiv.org/abs/hep-ph/9912265)
- **Chirality and family count.** Kaplan showed how chiral modes can arise on a mass defect in a higher-dimensional lattice construction. Libanov and Troitsky obtained three families on a specified vortex, with mass and mixing hierarchies from overlaps. These are precedents for calculating the chiral spectrum of a defect. A dynamical account of family selection would also explain why that defect forms and persists. [Kaplan's domain-wall construction](https://arxiv.org/abs/hep-lat/9206013) · [Libanov and Troitsky's vortex model](https://arxiv.org/abs/hep-ph/0012306) · [D.32 · Family selection](#appendix-d-32)
- **Family symmetry as an alternative.** Froggatt and Nielsen showed how a broken family symmetry can give a hierarchy of quark masses and mixing angles. A geometry-based model and a family-symmetry model can be assessed with the same calibration data and compared on a quantity they both leave out of the fit. If both explain those measurements, a further test needs an observable on which their predictions differ. [Froggatt and Nielsen](https://doi.org/10.1016/0550-3213%2879%2990316-X)

[D.16 · Alignment](#appendix-d-16) · [D.29 · Proportions](#appendix-d-29) · [D.39 · Color forbids](#appendix-d-39) · [Experiment ledger](availability.html#research-archive)
:::

## Appendix L. The tests behind the light pictures {#light-notes}

There are several different universes in these drawings. I put them next to one another because each let me ask a question I couldn't see how to ask in the previous one. The walls, scalar fields, electric sources and spin prescriptions change. A result in one doesn't carry over for free.

- [What the surrounding field can keep](#light-droplet)
- [Why the twos keep coming back](#light-twos)
- [A wall that has to pay for itself](#light-shell)
- [Can a current choose the size?](#light-current)
- [Can the moving curl keep its momentum?](#light-momentum)
- [The two circles and the electric test](#light-charge)
- [A halfway state and two decay rates](#light-rates)

**How much of the path had already been walked?** [Baring's lecture](https://www.ruf.rice.edu/~baring/phys541/phys541_lec_110624.pdf) takes the threshold and cross section on to free annihilation. []{#toroidal-photon-source}J. G. Williamson and M. B. van der Mark proposed a double circuit for light and discussed pair creation in [§7](https://www.thesimpleuniverse.com/Articles/article-1997IsTheElectronAPhotonWithToroidalTopology.pdf#page=18) of [*Is the electron a photon with toroidal topology?*, Annales de la Fondation Louis de Broglie **22**(2), 133 (1997)](https://fondationlouisdebroglie.org/AFLB-Web/aflb4ecouv.pdf#page=49). I later came across John Duffield's illustrated [pair production](https://physicsdetective.com/how-pair-production-works/) and [opposite curls and positronium](https://physicsdetective.com/the-screw-nature-of-electromagnetism/). I mention those two essays for their pictorial resemblance. I disagree with the dismissal of QED. The reaction has a quantitative theory. Our experiments ask how much a proposed picture can recover of it.

The results I call ours are specific comparisons made with AI assistance. Some of the papers below supplied the calculation. Some were matches we found afterwards. I have no basis for claiming priority for the path or for a theory of the electron.

### What the surrounding field can keep {#light-droplet}

[Try the escape comparison with Second field and energy selected](assets/v9/light/droplet/index.html#escape)

**Checked in a scalar model.** At model time 80, about 98 percent of the starting energy remained inside radius 8 in the high-threshold run. With a lower threshold for waves of the second field, less than one percent remained. The scale and time are those of the simulation. No conversion to seconds or electron radii is justified.

A finite run can't distinguish permanent confinement from a long delay. Change the outer boundary and the duration before calling a returning signal a property of the core. The [pulse experiment](#light-birth) changes the preparation too. The relative internal angle is an input even when the initial rotation vanishes. The underlying idea of storing a conserved internal quantity in a spatially localized field has a long history, including [Coleman's Q-balls](https://doi.org/10.1016/0550-3213(85)90286-X).

### Which twos belong together? {#light-twos}

[Try removing one assumption at a time](assets/v9/light/twos/index.html)

**Established mathematics.** A spinor along the rotation axis can acquire a factor $e^{-i\theta/2}$. At one turn that factor is −1. At two it's +1. In quantities formed by multiplying the spinor by its complex conjugate, a common sign cancels. The sign can be compared against a second path.

For a free electron of definite positive energy at rest the state has a phase $e^{-im_ec^2t/\hbar}$. Its left and right chiral components share it. The mass term couples them, yet neither population has to drain into the other and refill. [Struyve](https://arxiv.org/pdf/1201.4169#page=4) gives the current split. In [Hestenes's geometric description](https://davidhestenes.net/geocalc/pdf/ZBW_I_QM.pdf#page=10) axes of a frame associated with a Dirac spinor can go round at twice the phase rate. Interpreting that frame as the path of a point charge is an extra step.

**Why I kept the magnetic question.** [Sebens](https://arxiv.org/abs/1806.01121) separates mass flow from charge flow in a Dirac field. A factor of two in the spin contributions in a broad packet doesn't say that every bit of charge travels twice as fast as every bit of energy. I wanted to see whether paying for confinement could give a similar ratio. [Return to the electron map](#light-electron).

### A wall that has to pay for itself {#light-shell}

[Try comparing the wall with the ordinary loop](assets/v9/light/closing/index.html)

We used the spherical Dirac wall of [Aoki and Fukaya](https://arxiv.org/pdf/2203.03782#page=17) and the flow question from Sebens. The smaller the sphere the more the confined mode costs. The bigger the sphere the more wall we have to build. In the thin limit the trial energy is

$$E(R)=a/R+bR^2,\qquad a,b>0.$$

At its minimum $a/R=2bR^2$. One third of the energy is in the wall. Ignore that third and we get the wrong comparison with the charge current. With our specified spinor mode the balanced ideal shell gives $g=2$. We supplied a spinor. When we resolved the wall in the classical field calculation a radial disturbance grew.

**Control.** A loop made from scalar fields could have a mean angular momentum of half a unit too. One part reversed and another part reversed. Rotate the whole thing and the two signs multiply to **plus**. Even getting the average right left us with the wrong rotation law.

**Later comparisons.** [Bardeen and colleagues](https://doi.org/10.1103/PhysRevD.11.1094) studied quarks on a shell. [Rafelski, equations 4.78–79](https://cds.cern.ch/record/132926/files/197712087.pdf#page=47) already gives the two-to-one energy partition in a surface bag. [Carter, equation 4.7](https://arxiv.org/pdf/hep-th/0703023#page=8) obtains two in a limiting current-carrying ring. Different systems can share this number.

### Can a current choose the size? {#light-current}

[Try comparing the charge and energy currents](assets/v9/light/current/index.html#flow)

A useful way to write the magnetic comparison is $\mu=gqJ/(2M)$. Compare the moment along the axis with angular momentum along that axis. Keep the charge sign in $q$. At leading order the Dirac electron gives two. The [measured magnitude](https://arxiv.org/pdf/2209.13084#page=4) is about 2.0023193. The paper reports half that number. QED accounts for the small excess through quantum corrections.

In one of our classical trials a displacement travels at light speed around a compact direction. The motion comes from [Eto and colleagues](https://arxiv.org/pdf/hep-th/0506257#page=16) and [Chen, Eto and Hashimoto](https://arxiv.org/pdf/hep-th/0609142#page=17). Compare the stress and current relations of [Eyras, Townsend and Zamaklar](https://arxiv.org/pdf/hep-th/0012016#page=6). With the chosen weak probe and vanishing total pressure along the circle the angular momentum cancels out of the ratio. Two comes out for *any* nonzero classical angular momentum in this family. We could stop trying to explain why half a unit had been selected by that agreement.

[Try changing the balance at fixed spin](assets/v9/light/compactness/index.html#balance)

That displacement carries orbital motion. A separate axial trial allowed the electromagnetic field to respond. It gave about 2.036 with the electric strength and half spin supplied. The restricted trial left a nonzero force in a direction we hadn't allowed to vary. We have neither a stationary solution of the full equations nor a prediction of the electron moment. [Back to the curls](#light-curl).

### Must the motion stay with the winding? {#light-momentum}

**Open in a model.** We had been optimizing the shape of an object while insisting it carry all the momentum. Could a second, neutral disturbance take the momentum away?

In an earlier model the ordinary photon couples to a projected winding current. In unlimited ordinary space, at fixed circumference and with no cutoff on short wavelengths, we could construct initial fields satisfying both Gauss constraints. A separate neutral packet carried a fixed compact momentum while its extra classical energy approached zero. The conserved momentum includes an interaction term. Comparing this family of possible starting conditions doesn't show a decay taking place. In the packet modes we quantized, demanding a definite momentum stopped that particular cheap transfer. Choosing a quantum sign could protect a half step. The energy comparison didn't select that sign.

**A second limit.** For the twisted periodic field profiles called unit calorons, with a wave traveling at light speed, average over both compact directions and a distant sphere. The wave pressure in this family is bounded below by a positive constant times $1/r^4$. The tension falls as $1/r^6$. They can't balance locally on every distant shell. The sign change in the twist was already in [García Pérez and colleagues](https://arxiv.org/pdf/hep-lat/9903022#page=4), a match we found later. We used the far field of [Kraan and van Baal](https://arxiv.org/pdf/hep-th/9805168#page=24). Integrated balance, slower waves and other shapes are different questions.

I would keep these two tests for any proposed replacement. The first uses the earlier current. Whether the same escape is available with the interaction on the next page remains open.

### Two circles and a minus sign {#light-charge}

The curl we drew starts from the periodic field of [Harrington and Shepard](https://doi.org/10.1103/PhysRevD.17.2122), using the periodic coordinate as space. Tracking a configuration around a closed path raises the sign question of [Finkelstein and Rubinstein](https://doi.org/10.1063/1.1664510). We used [Witten's phase construction](https://strings.itp.ac.ru/Student-Seminar-Papers/witten1983.pdf#page=9). A path that resists shrinking makes a sign choice possible. It needn't tell us which sign to take.

The next test changes the boundary conditions. We cannot simply copy the previous periodic solution into it.

**Hold the picture fixed.** In the joined U(2) model take two compact directions, one unit of determinant flux through them and one unit of the chosen winding. Change only the interaction. The electric charge and the sign compared with an unturned configuration are then as follows.

| Assumptions in this model | Charge | One full spatial turn |
|---|---:|---:|
| Kinetic terms alone | 0 | No minus required |
| Added phase coupling, level one | $-e$ | − |
| Same coupling, level two | $-2e$ | + |

The added law uses the phase picked up going round the first circle, the Wilson angle, of the same field that includes electromagnetism. That angle winds round the second. We have chosen an orientation, a spin background and an integer level $k$. The rule on these histories is $Q/e=-kNB_y$ and the turn sign is $(-1)^{kNB_y}$ for flux $N$ and winding $B_y$. This is nonlocal around the first circle. The twist in the joined description requires odd flux. It doesn't require this interaction, level one, a particular set of electric probes or the observed coupling strength.

**Where the law came from.** [Lee, Ohmori and Tachikawa](https://arxiv.org/pdf/2009.00033#page=13) give a charge and spin precedent. We used the hemisphere test of [Davighi and Lohitsiri](https://arxiv.org/pdf/2011.10102#page=25). Their equation 5.5 already supplies the spin generator up to sign. Cutting the circle at different places had given us different answers. To cancel this dependence we adapted both papers by Córdova, Freed, Lam and Seiberg, [I, equation 2.6](https://arxiv.org/pdf/1905.09315#page=20) and [II, equations 3.13–14](https://arxiv.org/pdf/1905.13361#page=21).

Later we matched the reduced transport phase to [Cheeger and Simons, example 1.16](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf#page=8). That extra sign on transport round a circle can change under an allowed constant angle. Keep it separate from rotating in the room. Compare also [Sakai and Sugimoto](https://arxiv.org/pdf/hep-th/0412141#page=32) on the flux mechanism and [Agrawal and Platschorre](https://arxiv.org/pdf/2309.03934#page=13) on using a common field.

The first line of the table is the result I'd keep beside [question D.14](#turning-question). A physical explanation must tell me why I'm allowed to move to the second line and why I have to stop there.

### Halfway to the flip {#light-rates}

[Try turning the relative phase, then switching to a microwave drive](assets/v9/light/spin-lab.html)

In the vertical basis take the two alternatives $|\uparrow\downarrow\rangle$ and $|\downarrow\uparrow\rangle$ with equal weights. Add them for the zero-projection triplet and subtract them for the singlet, dividing by $\sqrt{2}$ either way. For a common axis tilted by $\theta$ the matching probability is $\sin^2\theta$ in that triplet and zero in the singlet. Interpolating the relative phase on a dial is one way to mix the channels. A driven transition needn't follow the same path.

Consider a separate idealized microwave mode, initially with a definite number of quanta. Ignore annihilation during a short pulse. Halfway through the downward transition the two alternatives are triplet with $n$ quanta and singlet with $n+1$. Reverse their relative phase by half a turn. The atom by itself has the same statistics as before. So does the radiation by itself. The direction of their next energy exchange can reverse. A single static drawing of one curl rotated halfway misses that information.

**What we failed to predict.** The long-range torque in our lowest rotor calculation favored the wrong ordering. Hidden field profiles with the same displayed contours gave different trial energy gaps. Our small-disturbance calculation around the vacuum gave a continuum with no isolated triplet peak at that order. None of these supplied a normalized interacting bound state or its coupling to the vacuum. Choosing a profile to fit 203 GHz would still leave the annihilation rates to explain.

The ordinary point-particle calculation includes a virtual annihilation contribution to the level splitting. See [Baker and colleagues](https://arxiv.org/abs/1402.0876). A virtual photon there is no escaping microwave. Nor can we add an independent singlet cascade to an inclusive three-photon spectrum that already includes the same amplitude. And in reverse, preparing a bound resonance about 6.8 eV below the free threshold is different from making two freely separating particles.

[Back to what the aligned curls missed](#light-return).

## List of figures

- [Fig. 001 · Windfold](#fig-001)
- [Fig. 002 · Seam](#fig-002)
- [Fig. 003 · One Shape](#fig-003)
- [Fig. 004 · Shared Channel](#fig-004)
- [Fig. 005 · Fourth Color](#fig-005)
- [Fig. 006 · Mirror Lean](#fig-006)
- [Fig. 007 · Neutrino Scales](#fig-007)
- [Fig. 008 · Shared Field](#fig-008)
- [Fig. 009 · Knot & Weave](#fig-009)
- [Fig. 010 · Protected Count](#fig-010)
- [Fig. 011 · Closure & Size](#fig-011)
- [Fig. 012 · Overturn](#fig-012)
- [Fig. 013 · Grip & Cinch](#fig-013)
- [Fig. 014 · Four Handles](#fig-014)
- [Fig. 015 · Phase Clocks](#fig-015)
- [Fig. 016 · Mapped Sky](#fig-016)
- [Fig. 017 · Spin Return](#fig-017)
- [Fig. 018 · Light Surface](#fig-018)
- [Fig. 019 · Recoil](#fig-019)
- [Fig. 020 · Grip & Gravity](#fig-020)
- [Fig. 021 · Lepton Echoes](#fig-021)
- [Fig. 022 · Misaligned Bases](#fig-022)
- [Fig. 023 · Spectral Memory](#fig-023)
- [Fig. 024 · Depth Ladder](#fig-024)
- [Fig. 025 · Hidden Symmetry](#fig-025)
- [Fig. 026 · Fractal Edge](#fig-026)
- [Fig. 027 · Binding Scales](#fig-027)
- [Fig. 028 · Two Centers](#fig-028)
- [Fig. 029 · Three Mechanisms](#fig-029)
- [Fig. 030 · Quark Dressing](#fig-030)
- [Fig. 031 · Hadron Families](#fig-031)
- [Fig. 032 · Dark Response](#fig-032)
- [Fig. 033 · Cluster Offset](#fig-033)
- [Fig. 034 · Acoustic Peaks](#fig-034)
- [Fig. 035 · Further Inward](#fig-035)
- [Fig. 036 · Topological Sectors](#fig-036)
- [Fig. 037 · Projection Key](#fig-037)
- [Fig. 038 · Geometry Key](#fig-038)
- [Fig. 039 · Test Map](#fig-039)
- [Fig. 040 · Research Dependencies](#fig-040)
- [Fig. 041 · Spin Ladder](#fig-041)
- [Fig. 042 · Particle Key](#fig-042)
- [Fig. 043 · Phase Cancellation](#fig-043)
- [Fig. 044 · Mode Overlap](#fig-044)
- [Fig. 045 · Depth Stability](#fig-045)
- [Fig. 046 · Spectral Crossover](#fig-046)
- [Fig. 047 · Bell Marginals](#fig-047)
- [Fig. 048 · Arrival Offset](#fig-048)
- [Fig. 049 · Ratio Freedom](#fig-049)
- [Fig. 050 · Two Returns](#fig-050)
- [Fig. 051 · What Stays Free](#fig-051)

------------------------------------------------------------------------
