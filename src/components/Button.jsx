import { LocalLink } from '../language.jsx'

const styles = {
  primary: 'border-green bg-green text-rice hover:border-forest hover:bg-forest',
  outline: 'border-forest text-forest hover:bg-forest hover:text-rice',
  light: 'border-rice bg-rice text-forest hover:border-leaf hover:bg-leaf',
}

export const buttonClass = (variant = 'primary') =>
  `inline-flex min-h-13 cursor-pointer items-center justify-center rounded-md border-2 px-6 py-2.5 text-center font-semibold ${styles[variant]}`

// Pass `to` for a page on this site or `href` for anywhere else.
export default function Button({ to, href, variant, children }) {
  const className = buttonClass(variant)
  if (to) return <LocalLink to={to} className={className}>{children}</LocalLink>
  return <a href={href} className={className}>{children}</a>
}
