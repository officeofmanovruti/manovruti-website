import { CONTACT } from "@/components/home/data";
import { WhatsAppIcon } from "./icons";

/**
 * A floating WhatsApp button, bottom right on every page, added at the client's request
 * (2 Dec 2026). Industrial clients here message before they email.
 *
 * It is a plain link to wa.me. It loads no WhatsApp script and no image from Meta, so the privacy
 * policy's "nothing is loaded from a third party" stays true until someone taps it. It needs no
 * client JavaScript either, so it renders on the server with no hydration cost.
 *
 * It is rendered from the root layout, OUTSIDE the ScrollSmoother wrapper. Inside it, the
 * wrapper's transform would turn position:fixed into position:absolute and the button would
 * scroll away with the page.
 *
 * Position, colour and hiding while the mobile menu is open all live in globals.css (.wa-float).
 * Two other parts of the site make room for it: the hero's slide indicators sit left of it, and
 * the footer has extra bottom padding so it never covers the last row of links.
 */
export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Manovruti on WhatsApp (opens WhatsApp)"
      title="Chat on WhatsApp"
      className="wa-float"
    >
      <WhatsAppIcon className="wa-float__icon" />
    </a>
  );
}
