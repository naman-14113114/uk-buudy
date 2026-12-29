import Link from "next/link";

interface StepItem {
  step: string;
  title: string;
  description: string;
  image: string;
  highlight?: string;
}

const QUICK_CHECKS = [
  {
    number: "01",
    title: "Unplug the USB-C cable completely",
    body: "A built-in charging safety lockout stops the LEDs from turning on while the cable is still connected.",
  },
  {
    number: "02",
    title: "Slide the top edge switch to ON",
    body: "Hold the mask right-way up and slide the physical top switch toward the ON position next to the 5V/0.5A port. A brief flash confirms the self-test.",
  },
  {
    number: "03",
    title: "Tap the OUTER bronze forehead sensor",
    body: "Do not press the white skin-facing inside of the mask. Place 2–3 flat fingers on the outer metallic bronze forehead centre (~40mm above the nose bridge) until it beeps and lights up.",
  },
];

const VISUAL_STEPS: StepItem[] = [
  {
    step: "Step 01",
    title: "Charge Fully (5V / 0.5A), Then Unplug",
    description:
      "Charge via the supplied USB-C cable using a standard 5V / 0.5A adapter (avoid fast/laptop chargers) until the indicator shows full (solid blue or green, depending on batch), then unplug completely before switching on.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-01-charge-and-unplug.jpg",
    highlight: "Safety lockout active while plugged in",
  },
  {
    step: "Step 02",
    title: "Slide Top Master Switch to ON",
    description:
      "Locate the physical OFF/ON switch on the top inner edge of the mask and slide it firmly to ON. The LEDs perform a brief power-on flash.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-02-top-power-switch.jpg",
  },
  {
    step: "Step 03",
    title: "3 Outer Forehead Touch Zones",
    description:
      "All capacitive touch sensors sit on the OUTSIDE front bronze shell: Right side (~10mm above right eye), Centre (~40mm above nose), and Left side (~10mm above left eye).",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-03-forehead-touch-zones.jpg",
    highlight: "Sensors are on the front outside only",
  },
  {
    step: "Step 04",
    title: "Tap Centre Forehead to Illuminate",
    description:
      "With dry hands, hold or gently tap 2–3 flat fingertips together over the outer bronze forehead centre until you hear a beep and the LEDs stay lit.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-04-tap-to-illuminate.jpg",
  },
  {
    step: "Step 05",
    title: "Tap Outer Right Side for 7 Colours",
    description:
      "Short-tap the outer forehead right sensor (~10mm above the right eye cutout) to cycle cleanly through all 7 LED wavelengths plus auto-cycle mode.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-05-choose-colour.jpg",
  },
  {
    step: "Step 06",
    title: "Tap Outer Left Side for Intensity & 830nm NIR",
    description:
      "Short-tap the outer forehead left sensor (~10mm above the left eye cutout) to cycle through the 3 intensity levels. Selecting Red + Level 3 activates 830nm near-infrared.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-06-intensity-and-nir.jpg",
    highlight: "Red + Level 3 = 830nm Near-Infrared",
  },
  {
    step: "Step 07",
    title: "Cleanse, Fit “N” Eye Cushions & Adjust Strap",
    description:
      "Check the zip pocket inside your travel case for the eye cushions, strap & cable. Press the silicone eye cushions in with the wider “N” side facing your nose, and pre-adjust the strap off your face (leaving 2 fingers of slack) — or recline strap-free.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-07-prep-eyes-and-strap.jpg",
  },
  {
    step: "Step 08",
    title: "10–15 Min Session & Two-Step Power Off",
    description:
      "Relax for a 10–15 minute session. Tap/hold the centre forehead sensor to pause LEDs, slide the top master switch back to OFF, and store safely in your travel case.",
    image: "/media/products/buudy-led-mask/how-to-use/buudy-step-08-session-and-power-off.jpg",
  },
];

export function HowToUseMaskPage() {
  return (
    <div className="bg-[var(--cream)] text-[var(--plum)]">
      {/* Hero + Immediate Turn-On Video */}
      <section className="border-b border-[var(--border)] bg-[radial-gradient(circle_at_top_right,rgba(168,112,48,0.12),transparent_42%),var(--cream)] py-12 sm:py-16">
        <div className="buudy-wrap">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="buudy-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                Buudy Cleopatra&trade; Edition &middot; Official Video &amp; Visual Setup Guide
              </p>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
                How to Turn On &amp; Use Your Buudy LED Mask
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Watch the quick 18-second demonstration alongside and follow the visual steps below. Almost every
                first-time power question comes down to unplugging the USB-C cable first and tapping the{" "}
                <strong className="text-[var(--ink)]">outer bronze forehead sensor</strong> rather than pressing the
                white inside of the mask.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#video-guides"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--plum)] px-6 py-3 text-sm font-semibold text-[var(--cream)] transition hover:opacity-95"
                >
                  More Video Walkthroughs
                </a>
                <a
                  href="/Buudy-Cleopatra-LED-Mask-User-Manual.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--plum)] bg-white/80 px-6 py-3 text-sm font-semibold text-[var(--plum)] transition hover:bg-white"
                >
                  Download 8-Page UK User Manual (PDF)
                </a>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {QUICK_CHECKS.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-2xl border border-[var(--border)] bg-white/90 p-5 shadow-sm"
                  >
                    <span className="buudy-mono inline-block rounded-full bg-[var(--plum)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--cream)]">
                      Rule {item.number}
                    </span>
                    <h2 className="mt-2.5 font-serif text-base font-semibold text-[var(--ink)]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Portrait 9:16 Turn-On Clip */}
            <article className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-md">
              <div className="aspect-[9/16] w-full overflow-hidden bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/media/products/buudy-led-mask/how-to-use/poster-turn-on.jpg"
                  style={{ width: "100%", height: "100%" }}
                  className="block object-cover"
                >
                  <source
                    src="/media/products/buudy-led-mask/how-to-use/buudy-led-mask-how-to-turn-on.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div className="p-4">
                <span className="buudy-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  Must-Watch First (18s)
                </span>
                <h2 className="mt-1 font-serif text-base font-semibold text-[var(--ink)]">
                  Top Switch &amp; Forehead Touch Sensor
                </h2>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Equal-Height Landscape 16:9 + Square 1:1 Video Guides */}
      <section id="video-guides" className="border-b border-[var(--border)] py-14 sm:py-20">
        <div className="buudy-wrap">
          <div className="mx-auto max-w-3xl text-center">
            <p className="buudy-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Full Video Walkthroughs
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[var(--ink)] sm:text-4xl">
              Unboxing, First Session &amp; 7 Colour Modes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Tap play on either video below for the complete 6-minute UK routine walkthrough or a quick view of all 7
              therapeutic wavelengths.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[1.778fr_1fr]">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm">
              <div className="aspect-video w-full overflow-hidden bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/products/buudy-led-mask/buudy-7-colour-led-mask-how-to-use-poster-uk.webp"
                  style={{ width: "100%", height: "100%" }}
                  className="block object-cover"
                >
                  <source
                    src="/media/products/buudy-led-mask/videos/buudy-7-colour-led-mask-how-to-use-guide-uk.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div className="flex-1 p-6">
                <span className="buudy-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  Full UK Walkthrough (5m 58s)
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--ink)]">
                  Complete How-To-Use Video Guide
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Step-by-step setup covering unboxing, strap fit, cleansing prep, session timing, and colour selection
                  for face and neck.
                </p>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm">
              <div className="aspect-square w-full overflow-hidden bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/media/products/buudy-led-mask/how-to-use/poster-7-modes.jpg"
                  style={{ width: "100%", height: "100%" }}
                  className="block object-cover"
                >
                  <source
                    src="/media/products/buudy-led-mask/videos/buudy-7-colour-led-mask-7-light-modes-showcase-uk.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div className="flex-1 p-6">
                <span className="buudy-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  Spectrum Overview (10s)
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--ink)]">
                  7 Light Modes &amp; 830nm NIR
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Preview each wavelength mode and see how the touch zones illuminate the mask.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8-Step Illustrated Manual */}
      <section className="border-b border-[var(--border)] bg-[var(--card)] py-14 sm:py-20">
        <div className="buudy-wrap">
          <div className="mx-auto max-w-3xl text-center">
            <p className="buudy-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Visual Quick-Start Cards
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[var(--ink)] sm:text-4xl">
              8-Step Visual Operating Guide
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Every diagram below highlights the exact exterior sensor positions and switch controls.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VISUAL_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#FAF5EE]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.step}: ${item.title}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="buudy-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  {item.highlight ? (
                    <p className="mt-3 rounded-lg bg-[#FAF5EE] px-3 py-2 text-xs font-semibold text-[var(--plum)]">
                      {item.highlight}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="py-14 sm:py-20">
        <div className="buudy-wrap">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm sm:p-10">
            <p className="buudy-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Common First-Time Checks
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
              Quick Troubleshooting
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              <div className="rounded-xl bg-[#FAF5EE] p-5">
                <h3 className="font-semibold text-[var(--ink)]">
                  Why did the LEDs flash once when I flipped the top switch and then stay off?
                </h3>
                <p className="mt-1.5">
                  That brief flash is the normal hardware self-test showing the battery and diodes are healthy. To keep
                  the LEDs on for treatment, make sure the USB-C cable is unplugged, then lightly press 2&ndash;3 flat
                  fingertips onto the <strong className="text-[var(--ink)]">outer bronze forehead centre</strong>{" "}
                  (~40mm above the nose bridge) until it beeps.
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF5EE] p-5">
                <h3 className="font-semibold text-[var(--ink)]">
                  Why doesn&rsquo;t tapping the inside of the mask turn it on?
                </h3>
                <p className="mt-1.5">
                  The skin-facing interior is insulated silicone for eye and comfort protection. All three touch
                  sensors (Power/Pause, Colour Select, and Intensity) sit strictly on the{" "}
                  <strong className="text-[var(--ink)]">exterior front metallic bronze forehead panel</strong>.
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF5EE] p-5">
                <h3 className="font-semibold text-[var(--ink)]">
                  Complimentary Buudy Red Light Torch — Quick Specs &amp; Safety
                </h3>
                <p className="mt-1.5">
                  Stainless Steel body (125 &times; 25&nbsp;mm, 0.2&nbsp;kg) with tri-wavelength{" "}
                  <strong className="text-[var(--ink)]">630 / 660 / 850&nbsp;nm</strong> 3-diode head
                  (217&nbsp;mW/cm&sup2; at surface, 51&nbsp;mW/cm&sup2; at 3&nbsp;in, 180&nbsp;lux at 15&nbsp;cm).
                  Powered by a removable <strong className="text-[var(--ink)]">18650</strong> rechargeable battery
                  (remove if unused for 1&nbsp;month+). Features a{" "}
                  <strong className="text-[var(--ink)]">5-minute auto-off timer</strong> &mdash; allow at least
                  1&nbsp;minute cool-down between spots. Do not treat near eyes or water; wipe dry cloth only.
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF5EE] p-5">
                <h3 className="font-semibold text-[var(--ink)]">
                  Safety Contraindications, UK Warranty &amp; Full Manual
                </h3>
                <p className="mt-1.5">
                  Do not use if pregnant, breastfeeding, photosensitive, taking photosensitising medication, prone to
                  light-induced migraines/seizures, or over broken/infected skin. These are cosmetic skincare devices,
                  not medical devices (in a UK medical emergency call 999 or NHS&nbsp;111). Covered by UK statutory
                  rights under the <strong className="text-[var(--ink)]">Consumer Rights Act 2015</strong>, our{" "}
                  <Link href="/policies/return-policy" className="font-semibold text-[var(--plum)] underline">
                    30-day defective/damage cover &amp; 14-day change-of-mind policy
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF5EE] p-5">
                <h3 className="font-semibold text-[var(--ink)]">
                  Need personal help from our UK support team?
                </h3>
                <p className="mt-1.5">
                  Download the{" "}
                  <a
                    href="/Buudy-Cleopatra-LED-Mask-User-Manual.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--plum)] underline"
                  >
                    Complete 8-Page UK User Manual (PDF)
                  </a>
                  , browse our{" "}
                  <Link href="/pages/faqs" className="font-semibold text-[var(--plum)] underline">
                    FAQs
                  </Link>
                  , email{" "}
                  <a href="mailto:support@buudy.co.uk" className="font-semibold text-[var(--plum)] underline">
                    support@buudy.co.uk
                  </a>{" "}
                  or visit{" "}
                  <Link href="/pages/contact-us" className="font-semibold text-[var(--plum)] underline">
                    Contact Support
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
