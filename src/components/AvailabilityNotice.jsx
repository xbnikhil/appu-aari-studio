/**
 * Availability notice.
 * Communicates that orders are accepted subject to Appu's availability.
 */

import { Calendar } from 'lucide-react'

export default function AvailabilityNotice({ small = false }) {
  return (
    <div className={`availability ${small ? 'availability--small' : ''}`.trim()}>
      <span className="availability__icon" aria-hidden="true">
        <Calendar size={16} strokeWidth={1.8} />
      </span>
      <div>
        <p className="availability__title">Order availability</p>
        <p className="availability__text">
          Each creation receives the time and attention it deserves. To preserve
          the quality of our handmade work, new orders are accepted according to
          availability. Your order is confirmed only after we discuss your
          requirements and an available slot.
        </p>
      </div>
    </div>
  )
}
