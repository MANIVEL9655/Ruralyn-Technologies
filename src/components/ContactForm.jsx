import { CONTACT_EMAIL } from '../config.js'
import { useLanguage } from '../language.jsx'
import { buttonClass } from './Button.jsx'

const field = 'mt-1.5 block min-h-13 w-full rounded-md border border-forest/60 bg-rice px-4 py-3 text-ink'

// The site has no server, so the form hands the message to the visitor's own email app.
export default function ContactForm({ heading: Heading }) {
  const { form } = useLanguage().t.contact

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `${form.name}: ${data.get('name')}`,
      `${form.phone}: ${data.get('phone')}`,
      `${form.interest}: ${data.get('interest')}`,
      '',
      data.get('message').replace(/\r?\n/g, '\r\n'),
    ].join('\r\n')
    const subject = `${data.get('interest')} - ${data.get('name')}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="grid content-start gap-5">
      <Heading className="font-display text-title font-bold text-forest">{form.title}</Heading>
      <label className="font-semibold">
        {form.name}
        <input name="name" autoComplete="name" required className={`${field} font-normal`} />
      </label>
      <label className="font-semibold">
        {form.phone}
        <input name="phone" type="tel" autoComplete="tel" required className={`${field} font-normal`} />
      </label>
      <label className="font-semibold">
        {form.interest}
        <select name="interest" defaultValue="" required className={`${field} font-normal`}>
          <option value="" disabled>{form.choose}</option>
          {form.interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="font-semibold">
        {form.message}
        <textarea name="message" rows={4} required className={`${field} font-normal`} />
      </label>
      <p>{form.note}</p>
      <button type="submit" className={`${buttonClass()} sm:justify-self-start`}>{form.send}</button>
    </form>
  )
}
