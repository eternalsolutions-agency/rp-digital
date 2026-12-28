/** Invisible to people and assistive technology; catches indiscriminate form fillers. */
export default function ContactTrap() {
  return (
    <div className="contact-trap" aria-hidden="true">
      <label>Leave this field empty<input type="text" name="contact_reference" tabIndex={-1} autoComplete="off" defaultValue=""/></label>
    </div>
  );
}
