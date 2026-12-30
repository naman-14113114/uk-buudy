export type FaqItem = {
  question: string;
  answerHtml: string;
};

export const faqsData: FaqItem[] = [
  {
    question: "What is a return policy?",
    answerHtml: `
      <ul class="list-disc pl-5 space-y-2 text-sm leading-6">
        <li><strong>Change-of-mind returns (14 days to notify + 14 days to post back):</strong> Unused items with all original packaging, inserts, cables, manuals, eye cushions, and complimentary bundle gifts intact (e.g. Red Light Torch &amp; Travel Case) may be returned with prior written RMA authorisation from <a href="mailto:support@buudy.co.uk" class="underline text-[var(--plum)] font-semibold">support@buudy.co.uk</a>. Return postage is paid by the customer via a tracked service.</li>
        <li><strong>Condition, hygiene &amp; bundle deductions:</strong> Opened skincare consumables, unsealed replacement filters, and broken hygiene seals are non-returnable for change of mind. Items returned with signs of use, residue, missing/damaged retail packaging, or retained complimentary gifts are subject to proportionate value deductions (standalone retail value deducted for unreturned gifts).</li>
        <li><strong>Defective, damaged, incorrect, or missing items (30 days):</strong> Report within 30 days of delivery with clear photo or video evidence and written RMA authorisation. Never post items back to the shipping label sender address.</li>
        <li>Refunds are initiated within 14 days <strong>after receipt and inspection</strong> at our UK returns hub. Read our full <a href="/policies/return-policy" class="underline text-[var(--plum)] font-semibold">Return Policy</a>.</li>
      </ul>
    `
  },
  {
    question: "What is the Shipping Policy?",
    answerHtml: `
      <div class="space-y-4 text-sm leading-6 text-[var(--muted)]">
        <p>We offer free tracked shipping on qualifying orders. Orders are processed within 1–3 business days and shipped with a fully tracked courier service.</p>
        <p>After dispatch, standard delivery takes 5–9 business days. Tracking information may take 24–72 hours after dispatch to update in the carrier system.</p>
        <p>Read the complete <a href="/policies/shipping-policy" class="underline text-[var(--plum)] font-semibold">Shipping Policy</a> for tracking details and address-change instructions (within 2 hours of order placement).</p>
      </div>
    `
  },
  {
    question: "How do I place my order?",
    answerHtml: `
      <p class="text-sm leading-6">Simply choose your style on the product page, then click the "Add to cart" button and follow the simple steps to complete your order.</p>
      <p class="mt-2 text-sm leading-6">We'll prepare your order and let you know when it is on its way.</p>
    `
  },
  {
    question: "When will my orders be delivered?",
    answerHtml: `
      <p class="text-sm leading-6">Orders are processed within 1–3 business days and sent with a fully tracked courier service. Once dispatched, standard delivery takes 5–9 business days depending on the destination. Read the complete <a href="/policies/shipping-policy" class="underline text-[var(--plum)] font-semibold">Shipping Policy</a>.</p>
    `
  },
  {
    question: "How do I track my order?",
    answerHtml: `
      <p class="text-sm leading-6">Once your order has been dispatched, you will automatically receive a shipping confirmation email containing your tracking number and direct courier link to track your parcel's journey.</p>
    `
  },
  {
    question: "What are shipping costs?",
    answerHtml: `
      <p class="text-sm leading-6">We offer free tracked shipping on qualifying orders. Orders are processed within 1–3 business days and sent with a tracked courier service. Once dispatched, standard delivery takes 5–9 business days. Read the full <a href="/policies/shipping-policy" class="underline text-[var(--plum)] font-semibold">Shipping Policy</a> or <a href="/pages/contact-us#contact-form" class="underline text-[var(--plum)] font-semibold">contact us</a> with questions.</p>
    `
  },
  {
    question: "How can I contact customer service?",
    answerHtml: `
      <p class="text-sm leading-6">You can reach our customer service through our <a href="/pages/contact-us#contact-form" class="underline text-[var(--plum)] font-semibold">Contact Us</a> page or by emailing <a href="mailto:support@buudy.co.uk" class="underline text-[var(--plum)] font-semibold">support@buudy.co.uk</a>.</p>
    `
  },
  {
    question: "My tracking number isn't working",
    answerHtml: `
      <p class="text-sm leading-6">Tracking updates can take 24–72 hours to appear in the shipping carrier's system after dispatch. If your tracking number is still not updating after that window, please email <a href="mailto:support@buudy.co.uk" class="underline text-[var(--plum)] font-semibold">support@buudy.co.uk</a> or use our <a href="/pages/contact-us#contact-form" class="underline text-[var(--plum)] font-semibold">Contact Form</a>.</p>
    `
  },
  {
    question: "What type of payments do you accept?",
    answerHtml: `
      <p class="text-sm leading-6">We accept Visa, Mastercard, American Express, and JCB.</p>
    `
  },
  {
    question: "When will my card be charged?",
    answerHtml: `
      <p class="text-sm leading-6">Just after your order has been successfully placed.</p>
    `
  },
  {
    question: "Where is the instruction manual for my Buudy LED Mask and Torch?",
    answerHtml: `
      <div class="space-y-3 text-sm leading-6">
        <p>To reduce unnecessary packaging paper waste, we deliver the full user manual digitally rather than packing a printed booklet inside every box.</p>
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Full 8-Page UK User Manual (PDF):</strong> <a href="/Buudy-Cleopatra-LED-Mask-User-Manual.pdf" target="_blank" rel="noopener noreferrer" class="underline text-[var(--plum)] font-semibold">Download PDF User Manual</a> — covers unboxing, charging, touch controls diagram, comfort &amp; strap fit, all 7 wavelengths + 830&nbsp;nm NIR, the complimentary Torch, troubleshooting, safety contraindications, and UK legal disclaimer.</li>
          <li><strong>Video &amp; Visual Setup Guide:</strong> Visit our <a href="/pages/how-to-use" class="underline text-[var(--plum)] font-semibold">How to Use Guide</a> for the 18-second turn-on demo, full 5m&nbsp;58s walkthrough, and 8-step illustrated cards.</li>
        </ul>
      </div>
    `
  },
  {
    question: "My mask flashed once and stayed off — or won't turn on. Is it faulty?",
    answerHtml: `
      <div class="space-y-2.5 text-sm leading-6">
        <p>No — a brief flash when sliding the top switch to <strong>ON</strong> is a normal hardware <strong>self-test</strong> confirming the battery and LEDs are healthy. Please check these 3 steps:</p>
        <ol class="list-decimal pl-5 space-y-1.5">
          <li><strong>Unplug the USB-C cable completely:</strong> A built-in safety lockout stops the LEDs from turning on while charging. Charge with a standard <strong>5V / 0.5A USB adapter</strong> (avoid high-wattage fast/laptop chargers) until the indicator shows full (solid blue or green, depending on batch).</li>
          <li><strong>Slide the physical top master switch to ON:</strong> Next to the USB-C charging port on the upper rim.</li>
          <li><strong>Tap the OUTER bronze forehead sensor:</strong> The white skin-facing interior is insulated — never press inside. With dry hands, place <strong>2–3 flat fingertips</strong> on the outer bronze forehead centre (~40&nbsp;mm above the nose bridge) until you hear an audible <strong>beep</strong> and the LEDs stay lit.</li>
        </ol>
        <p>To power off, tap the centre forehead sensor to standby (beep), then slide the top switch to <strong>OFF</strong> to save battery.</p>
      </div>
    `
  },
  {
    question: "How do I switch colours, adjust intensity, and activate 830 nm Near-Infrared?",
    answerHtml: `
      <ul class="list-disc pl-5 space-y-2 text-sm leading-6">
        <li><strong>Colour Select (Right side facing the mask / your LEFT side wearing):</strong> Short-tap to cycle through all 7 visible colours (Red, Blue, Green, Yellow, Purple, Cyan, White) plus an <strong>8th Auto-Cycle mode</strong>. Each valid tap gives a beep.</li>
        <li><strong>Intensity Levels 1–3 (Left side facing the mask / your RIGHT side wearing):</strong> Short-tap to cycle through Low (Level 1), Medium (Level 2), and High (Level 3). Start on Level 1 for your first session (5–8 minutes, max 15 minutes per day).</li>
        <li><strong>830&nbsp;nm Near-Infrared (NIR):</strong> Because NIR is invisible to the human eye, it activates automatically when you select <strong>Red</strong> mode and set Intensity to <strong>Level 3</strong> (Red 633&nbsp;nm + invisible 830&nbsp;nm NIR).</li>
      </ul>
    `
  },
  {
    question: "Where is the neck attachment?",
    answerHtml: `
      <p class="text-sm leading-6">There is no separate clip-on neck piece to assemble — neck coverage is seamlessly integrated into the extended lower contour of the wireless mask shell, treating your face, jawline, and upper neck together in one unit.</p>
    `
  },
  {
    question: "How should I fit the eye cushions and strap so the mask feels comfortable?",
    answerHtml: `
      <ul class="list-disc pl-5 space-y-2 text-sm leading-6">
        <li><strong>Check the travel case zip pocket:</strong> Your soft silicone eye cushions, adjustable head strap, and USB-C cable are stored inside the zipped pocket inside the lid of the hard-shell travel case.</li>
        <li><strong>Eye cushion orientation:</strong> Press the cushions in with the wider / <strong>&ldquo;N&rdquo;</strong>-marked side facing your nose bridge.</li>
        <li><strong>Zero-pressure fit:</strong> Pre-adjust the head strap <strong>off your face first</strong> and leave two fingers of slack at the back of your head — or simply <strong>recline strap-free</strong> and rest the mask gently on your face. Temporary silicone eye-ring marks only occur when the strap is pulled too tight.</li>
      </ul>
    `
  },
  {
    question: "What are the specs and safety rules for the complimentary Buudy Red Light Torch?",
    answerHtml: `
      <div class="space-y-2.5 text-sm leading-6">
        <p>Your complimentary handheld booster is made of <strong>Stainless Steel</strong> (125 &times; 25&nbsp;mm, 0.2&nbsp;kg) with a tri-wavelength <strong>630&nbsp;nm Red / 660&nbsp;nm Deep Red / 850&nbsp;nm Near-Infrared</strong> 3-diode head (irradiance: <strong>217&nbsp;mW/cm&sup2;</strong> at surface, <strong>51&nbsp;mW/cm&sup2;</strong> at 3&nbsp;in; illuminance: <strong>180&nbsp;lux</strong> at 15&nbsp;cm).</p>
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Battery:</strong> Powered by a removable rechargeable <strong>18650</strong> battery. Remove the battery if storing unused for 1&nbsp;month or longer to avoid corrosion.</li>
          <li><strong>Session timer &amp; cool-down:</strong> Built-in <strong>5-minute auto-off timer</strong>. Hold touching lightly to 1&nbsp;in (2.5&nbsp;cm) from clean, dry skin (Light: 1&nbsp;min 1&times;/day; Standard: 2&nbsp;min 2–3&times;/day; Intensive: 5&nbsp;min up to 3&times;/day). Pause at least <strong>1&nbsp;minute</strong> between spots to prevent overheating.</li>
          <li><strong>Safety &amp; cleaning:</strong> Do not treat near the eyes and never stare directly into the beam. Keep away from water and moisture. Clean the exterior with a soft, dry cloth only — never immerse or use liquids/abrasives.</li>
        </ul>
      </div>
    `
  },
  {
    question: "Who should avoid using LED light therapy (contraindications & UK safety notice)?",
    answerHtml: `
      <div class="space-y-2.5 text-sm leading-6">
        <p>Do <strong>not</strong> use the Buudy LED Mask or Red Light Torch if you:</p>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Are pregnant, trying to conceive, or breastfeeding.</li>
          <li>Have lupus, photosensitive eczema, albinism, or any light-sensitivity disorder.</li>
          <li>Take photosensitising prescription medication (check with your GP or pharmacist first).</li>
          <li>Experience light-induced migraines/seizures or have genetic eye conditions.</li>
          <li>Have broken, infected, or freshly sunburnt skin on the target area.</li>
        </ul>
        <p>Stop immediately if itching, redness, or discomfort occurs. <strong>UK Notice:</strong> Both devices are cosmetic consumer skincare devices, not medical devices, and are not intended to diagnose, treat, cure, or prevent any disease. Consult your GP if unsure. In a UK medical emergency, call <strong>999</strong> (or <strong>NHS&nbsp;111</strong> for urgent medical advice).</p>
      </div>
    `
  },
  {
    question: "What warranty and return cover applies to my order?",
    answerHtml: `
      <ul class="list-disc pl-5 space-y-2 text-sm leading-6">
        <li><strong>Pre-dispatch cancellations (12 hours):</strong> Available strictly within 12 hours of placing your order before dispatch preparation begins.</li>
        <li><strong>Defective, damaged, incorrect, or missing items (30 days):</strong> Report within 30 days of delivery with clear photo or video evidence so we can troubleshoot quickly and arrange missing parts, a replacement, repair, or refund (Buudy covers reasonable authorised return shipping for verified faults).</li>
        <li><strong>Change-of-mind returns (14 days + 14 days):</strong> Request written RMA authorisation within 14 days of delivery and ship tracked within 14 days of approval at your own expense. Items must be unused, complete with all original boxes, cables, manuals, eye cushions, and complimentary bundle gifts (Red Light Torch / Travel Case). Opened consumables, unsealed filters, and broken hygiene seals cannot be returned for change of mind, and value deductions apply for signs of use, missing packaging, or retained gifts.</li>
        <li>Full terms are in our <a href="/policies/return-policy" class="underline text-[var(--plum)] font-semibold">Return Policy</a> and <a href="/policies/refund-policy" class="underline text-[var(--plum)] font-semibold">Refund Policy</a>.</li>
      </ul>
    `
  },
  {
    question: "Why is Cleopatra written on the mask?",
    answerHtml: `
      <p class="text-sm leading-6">This is the genuine Cleopatra Edition LED Face Mask, supplied and distributed exclusively by Buudy in the UK. When you order from Buudy, you receive the authentic clinical multi-spectrum mask, backed by our official UK warranty, fast tracked UK delivery, and dedicated local customer support.</p>
    `
  },
  {
    question: "How secure is my personal information?",
    answerHtml: `
      <p class="text-sm leading-6">We adhere to the highest industry standards to protect your personal information when you checkout and purchase.</p>
      <p class="mt-2 text-sm leading-6">Your credit card information is encrypted during transmission using secure socket layer (SSL) technology, which is widely used on the Internet for processing payments. Your credit card information is only used to complete the requested transaction and is not subsequently stored.</p>
    `
  }
];
