import { useState } from "react";

const paths = [
  {
    id: "profile", label: "Cut parts from a drawing", title: "Profile cutting",
    note: "Start with plasma or oxyfuel. The shop will confirm the process based on material, thickness, geometry and tolerances.",
    checklist: "Drawing or sketch · grade · thickness · quantities · critical tolerances",
    service: "Profile cutting from a drawing",
  },
  {
    id: "stock", label: "Buy steel stock", title: "Steel supply",
    note: "Ask about mild-steel plates, round bars or structural sections. Check stock and available lengths or sizes before planning your job.",
    checklist: "Product type · grade · dimensions · quantity or weight · need-by date",
    service: "Steel stock enquiry",
  },
  {
    id: "fab", label: "Fabricate a part or assembly", title: "Custom fabrication",
    note: "Have the shop review the drawing, required operations and finish. Feasibility and turnaround depend on the job.",
    checklist: "Assembly drawing · material · quantity · finish · delivery requirement",
    service: "Fabrication enquiry",
  },
  {
    id: "repeat", label: "Reorder an existing part", title: "Repeat or batch order",
    note: "Give us the prior quote or drawing reference so the shop can check what changed before pricing the next batch.",
    checklist: "Previous reference · drawing revision · batch size · need-by date",
    service: "Repeat part or batch order",
  },
];

export function ServiceFinder({startQuote}) {
  const [choice, setChoice] = useState(null);
  return (
    <section className="nis-wrap nis-finder" aria-labelledby="finder-title">
      <p className="nis-kicker">Find the right starting point</p>
      <h2 id="finder-title">What are you working on?</h2>
      <fieldset className="nis-choices" aria-label="Choose a job type">
        {paths.map(item => <button className="nis-action" key={item.id} type="button" aria-pressed={choice?.id === item.id} onClick={() => setChoice(item)}>{item.label}</button>)}
      </fieldset>
      <div className="nis-finder-answer" aria-live="polite">
        {choice ? <>
          <h3>{choice.title}</h3><p className="nis-copy">{choice.note}</p>
          <p><strong>Have ready: </strong>{choice.checklist}</p>
          <button className="nis-action primary" type="button" onClick={() => startQuote(choice.service)}>Start this enquiry</button>
        </> : <p className="nis-copy">Pick a job type to see what the shop needs and open the right request form.</p>}
      </div>
    </section>
  );
}

const questions = [
  ["Can I request a quote without a CAD file?", "Start with a clear sketch, dimensions and an image or PDF if you have one. Tell us which dimensions are critical. The shop will let you know if it needs a production drawing."],
  ["Should I ask for plasma or oxyfuel?", "Plasma and oxyfuel suit different jobs. Give us the material, thickness, part shape and tolerances so the shop can check feasibility before recommending a process."],
  ["Can I enquire about steel and cutting in the same request?", "Yes. Say whether you need the shop to supply the steel or if you plan to supply it yourself. Include the grade, finished dimensions and quantity."],
  ["How do I ask for a repeat batch?", "Share the previous quote, job or drawing reference, confirm whether the revision changed, and list the new quantity and need-by date."],
  ["Where is the shop?", "National Industrial Services is on Khanapur Road near Khadarwadi Cross, in Udyambag, Belagavi. Use the Contact page for the listed address and phone number."],
];
export function BuyerFAQ() {
  return (
    <section className="nis-wrap nis-section nis-faq" aria-labelledby="faq-title">
      <p className="nis-kicker">Before you order</p><h2 id="faq-title">Common buyer questions</h2>
      {questions.map(([question,answer]) => <details key={question}><summary>{question}</summary><p className="nis-copy">{answer}</p></details>)}
    </section>
  );
}

export function recordContactIntent(channel, placement) {
  if (typeof window.gtag !== "function") return;
  // Click/copy intent, not a completed call, WhatsApp send or submitted lead.
  window.gtag("event", "contact_intent", { contact_channel: channel, contact_placement: placement });
}

export function MobileContactBar({ callLink, navigate }) {
  return <nav aria-label="Quick contact" className="nis-mobile-contact">
    <a href={callLink} onClick={() => recordContactIntent("phone_click", "mobile_bar")}>Call the shop</a>
    <button type="button" onClick={() => {recordContactIntent("enquiry_open", "mobile_bar");navigate("Contact");}}>Request a quote</button>
  </nav>;
}
