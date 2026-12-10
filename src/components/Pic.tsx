import type { Dish } from '../data/plats'
import { img } from '../site'

interface Props {
  dish: Dish
  className: string
  /** 200 px file, for small list pictures */
  thumb?: boolean
  /** load right away: for the main picture of a page */
  eager?: boolean
}

/** Photo of a dish. Decorative: the dish name is always written next to it. */
export default function Pic({ dish, className, thumb, eager }: Props) {
  const name = dish.image ?? dish.slug
  const size = thumb ? 200 : 900
  return (
    <img
      src={img(thumb ? `${name}-thumb` : name)}
      alt=""
      width={size}
      height={size}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
