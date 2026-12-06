import { type FormEvent, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  GraduationCap,
  Heart,
  Home,
  Laptop,
  Link2,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Users,
  Video,
  X,
} from 'lucide-react'

type Tutor = {
  id: number
  name: string
  initials: string
  image: string
  subject: string
  courses: string[]
  rating: number
  reviews: number
  mode: 'Online' | 'In person'
  location: string
  available: string[]
  bio: string
  color: string
}

type Booking = {
  id: string
  tutor: Tutor
  date: string
  month: string
  time: string
  course: string
  mode: string
}

type Review = {
  id: string
  name: string
  rating: number
  comment: string
  date: string
}

const tutors: Tutor[] = [
  {
    id: 1,
    name: 'Amara Okafor',
    initials: 'AO',
    image: '/assets/tutor-amara.jpg',
    subject: 'Software & Systems',
    courses: ['Java Programming', 'Software Requirements', 'Data Structures'],
    rating: 4.9,
    reviews: 48,
    mode: 'Online',
    location: 'Google Meet',
    available: ['9:30 AM', '11:00 AM', '2:30 PM'],
    bio: 'Computer Science senior and teaching assistant who makes complex concepts feel approachable. I love helping students build confidence through practical examples.',
    color: '#dbe8c8',
  },
  {
    id: 2,
    name: 'Lara Bray',
    initials: 'LB',
    image: '/assets/tutor-lara.jpg',
    subject: 'Mathematics',
    courses: ['Contemporary Math', 'Calculus II', 'Linear Algebra'],
    rating: 5.0,
    reviews: 36,
    mode: 'In person',
    location: 'North Library',
    available: ['10:00 AM', '1:00 PM', '4:30 PM'],
    bio: 'Peer tutor and Math major in my third year. I teach with patience and clear visual explanations, and I tailor every session to your learning style.',
    color: '#f5d9c8',
  },
  {
    id: 3,
    name: 'Kevin Nguyen',
    initials: 'KN',
    image: '/assets/tutor-kevin.jpg',
    subject: 'Business',
    courses: ['Management Principles', 'Microeconomics', 'Business Analytics'],
    rating: 4.8,
    reviews: 29,
    mode: 'Online',
    location: 'BookATutor Meet',
    available: ['8:00 AM', '12:30 PM', '3:00 PM'],
    bio: 'Business Analytics student with a knack for turning dense material into simple frameworks. Come with questions and leave with a plan.',
    color: '#d7e3f3',
  },
  {
    id: 4,
    name: 'Sofia Martinez',
    initials: 'SM',
    image: '/assets/tutor-sofia.jpg',
    subject: 'Science',
    courses: ['General Chemistry', 'Organic Chemistry', 'Biology'],
    rating: 4.9,
    reviews: 41,
    mode: 'In person',
    location: 'Science Commons',
    available: ['9:00 AM', '12:00 PM', '4:00 PM'],
    bio: 'Chemistry major and lab assistant who loves breaking difficult science topics into clear steps. I can also help with lab reports and exam preparation.',
    color: '#e7ddf3',
  },
  {
    id: 5,
    name: 'Maya Thompson',
    initials: 'MT',
    image: '/assets/tutor-maya.jpg',
    subject: 'Writing & Humanities',
    courses: ['Academic Writing', 'World History', 'English Literature'],
    rating: 4.8,
    reviews: 33,
    mode: 'Online',
    location: 'BookATutor Meet',
    available: ['10:30 AM', '1:30 PM', '5:00 PM'],
    bio: 'English and History student who can help you develop an argument, organize your ideas, and polish a paper without losing your own voice.',
    color: '#f5e1c8',
  },
  {
    id: 6,
    name: 'Daniel Brooks',
    initials: 'DB',
    image: '/assets/tutor-daniel.jpg',
    subject: 'Engineering',
    courses: ['Engineering Physics', 'Statics', 'Calculus I'],
    rating: 4.7,
    reviews: 24,
    mode: 'Online',
    location: 'BookATutor Meet',
    available: ['8:30 AM', '2:00 PM', '6:00 PM'],
    bio: 'Mechanical Engineering senior with experience leading study groups. I focus on diagrams, worked examples, and repeatable problem-solving methods.',
    color: '#d8eceb',
  },
]

const reviewerNames = ['Priya S.', 'Marcus L.', 'Elena R.', 'Jordan K.', 'Noah T.']
const reviewDates = [3, 8, 15, 24, 37].map((daysAgo) => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
})

function createTutorReviews(tutor: Tutor): Review[] {
  const comments = [
    `${tutor.name.split(' ')[0]} explained ${tutor.courses[0]} in a way that finally clicked. I left with a much clearer plan for my assignment.`,
    `A really patient and encouraging tutor. We worked through practice problems step by step, and I never felt rushed.`,
    `Great session before my exam. The examples were practical, clear, and focused on the areas where I needed the most help.`,
    `${tutor.name.split(' ')[0]} came prepared and made a difficult topic feel manageable. I would absolutely book another session.`,
    `Friendly, knowledgeable, and easy to learn from. I especially appreciated the helpful recap at the end of our session.`,
  ]

  return comments.map((comment, index) => ({
    id: `${tutor.id}-${index}`,
    name: reviewerNames[(index + tutor.id - 1) % reviewerNames.length],
    rating: index === 2 && tutor.rating < 4.9 ? 4 : 5,
    comment,
    date: reviewDates[index],
  }))
}

const dates = Array.from({ length: 5 }, (_, index) => {
  const value = new Date()
  value.setHours(12, 0, 0, 0)
  value.setDate(value.getDate() + index)
  return {
    day: index === 0 ? 'TODAY' : value.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
    date: String(value.getDate()),
    label: value.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    value,
  }
})

function dateKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

function createCalendarDays(monthDate: Date) {
  const firstDay = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1, 12)
  const mondayOffset = (firstDay.getDay() + 6) % 7
  const gridStart = new Date(firstDay)
  gridStart.setDate(firstDay.getDate() - mondayOffset)

  return Array.from({ length: 42 }, (_, index) => {
    const value = new Date(gridStart)
    value.setDate(gridStart.getDate() + index)
    return {
      value,
      date: value.getDate(),
      currentMonth: value.getMonth() === monthDate.getMonth(),
    }
  })
}

function Logo() {
  return (
    <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <span className="logo-mark"><BookOpen size={21} strokeWidth={2.2} /></span>
      <span>Book<span>A</span>Tutor</span>
    </button>
  )
}

function Avatar({ tutor, size = 'medium' }: { tutor: Tutor; size?: 'small' | 'medium' | 'large' }) {
  return <img className={`avatar avatar-${size}`} src={tutor.image} alt={`${tutor.name}, ${tutor.subject} tutor`} />
}

function Modal({ children, onClose, wide = false }: { children: React.ReactNode; onClose: () => void; wide?: boolean }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        {children}
      </section>
    </div>
  )
}

export default function App() {
  const student = {
    name: 'Gunjan Patel',
    email: 'gunjan.demo@bookatutor.test',
    program: 'Computer Science',
    year: 'Year 2',
  }
  const [activeTab, setActiveTab] = useState<'discover' | 'sessions' | 'profile'>('discover')
  const [search, setSearch] = useState('')
  const [mode, setMode] = useState<'All modes' | 'Online' | 'In person'>('All modes')
  const [dateIndex, setDateIndex] = useState(0)
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null)
  const [bookingTutor, setBookingTutor] = useState<Tutor | null>(null)
  const [bookingStep, setBookingStep] = useState<'details' | 'confirm'>('details')
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [notice, setNotice] = useState('')
  const [rescheduling, setRescheduling] = useState(false)
  const [reschedulingBookingId, setReschedulingBookingId] = useState<string | null>(null)
  const [callBooking, setCallBooking] = useState<Booking | null>(null)
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null)
  const [bookingFollowUpTutor, setBookingFollowUpTutor] = useState<Tutor | null>(null)
  const [mobileNav, setMobileNav] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([2])
  const [profileView, setProfileView] = useState<'about' | 'reviews'>('about')
  const [reviewsByTutor, setReviewsByTutor] = useState<Record<number, Review[]>>(() =>
    Object.fromEntries(tutors.map((tutor) => [tutor.id, createTutorReviews(tutor)])),
  )
  const [reviewFormOpen, setReviewFormOpen] = useState(false)
  const [reviewerName, setReviewerName] = useState('')
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewComment, setReviewComment] = useState('')
  const [bookedTutorIds, setBookedTutorIds] = useState<number[]>([1, 2, 3])
  const [calendarBookingOpen, setCalendarBookingOpen] = useState(false)

  const filteredTutors = useMemo(() => {
    const term = search.toLowerCase().trim()
    return tutors.filter((tutor) => {
      const matchesMode = mode === 'All modes' || tutor.mode === mode
      const haystack = [tutor.name, tutor.subject, ...tutor.courses].join(' ').toLowerCase()
      return matchesMode && (!term || haystack.includes(term))
    })
  }, [search, mode])
  const calendarMonth = dates[dateIndex].value
  const calendarDays = createCalendarDays(calendarMonth)

  const beginBooking = (tutor: Tutor, preferredTime = tutor.available[0]) => {
    setSelectedTutor(null)
    setBookingTutor(tutor)
    setSelectedTime(preferredTime)
    setSelectedCourse(tutor.courses[0])
    setBookingStep('details')
  }

  const openTutorProfile = (tutor: Tutor) => {
    setSelectedTutor(tutor)
    setProfileView('about')
    setReviewFormOpen(false)
  }

  const openTutorReviews = (tutor: Tutor) => {
    setSelectedTutor(tutor)
    setProfileView('reviews')
    setReviewFormOpen(false)
  }

  const closeTutorProfile = () => {
    setSelectedTutor(null)
    setProfileView('about')
    setReviewFormOpen(false)
    setReviewerName('')
    setReviewRating(0)
    setReviewComment('')
  }

  const submitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedTutor || !reviewerName.trim() || !reviewComment.trim() || reviewRating === 0) return

    const review: Review = {
      id: `${selectedTutor.id}-${Date.now()}`,
      name: reviewerName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: 'Just now',
    }
    setReviewsByTutor((current) => ({
      ...current,
      [selectedTutor.id]: [review, ...(current[selectedTutor.id] ?? [])],
    }))
    setReviewerName('')
    setReviewRating(0)
    setReviewComment('')
    setReviewFormOpen(false)
    setNotice('Your review has been added to this tutor’s profile.')
    window.setTimeout(() => setNotice(''), 4500)
  }

  const confirmBooking = () => {
    if (!bookingTutor) return
    const confirmedBooking: Booking = {
      id: reschedulingBookingId ?? `${bookingTutor.id}-${Date.now()}`,
      tutor: bookingTutor,
      date: dates[dateIndex].label,
      month: dates[dateIndex].value.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
      time: selectedTime,
      course: selectedCourse,
      mode: bookingTutor.mode,
    }
    if (rescheduling && reschedulingBookingId) {
      setBookings((current) => current.map((booking) => booking.id === reschedulingBookingId ? confirmedBooking : booking))
    } else {
      setBookings((current) => [...current, confirmedBooking])
      setBookingFollowUpTutor(bookingTutor)
    }
    setBookingTutor(null)
    setBookedTutorIds((current) => current.includes(bookingTutor.id) ? current : [bookingTutor.id, ...current])
    setBookingStep('details')
    setRescheduling(false)
    setReschedulingBookingId(null)
    setActiveTab('sessions')
    setNotice(rescheduling ? 'Your session has been rescheduled.' : 'Your session is confirmed. A confirmation email is on its way.')
    window.setTimeout(() => setNotice(''), 4500)
  }

  const openReschedule = (booking: Booking) => {
    setRescheduling(true)
    setReschedulingBookingId(booking.id)
    setBookingTutor(booking.tutor)
    setSelectedCourse(booking.course)
    setSelectedTime(booking.time)
    setBookingStep('details')
  }

  const cancelBooking = () => {
    if (!cancelTarget) return
    setBookings((current) => current.filter((booking) => booking.id !== cancelTarget.id))
    setCancelTarget(null)
    setNotice('Your session was cancelled and the time slot is available again.')
    window.setTimeout(() => setNotice(''), 4500)
  }

  const navigate = (tab: 'discover' | 'sessions' | 'profile') => {
    setActiveTab(tab)
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <Logo />
        <nav className={mobileNav ? 'desktop-nav nav-open' : 'desktop-nav'} aria-label="Main navigation">
          <button className={activeTab === 'discover' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('discover')}><Home size={17} /> Discover</button>
          <button className={activeTab === 'sessions' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('sessions')}>
            <CalendarDays size={17} /> My sessions {bookings.length > 0 && <span className="nav-dot">{bookings.length}</span>}
          </button>
          <button className={activeTab === 'profile' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('profile')}><UserRound size={17} /> Profile</button>
        </nav>
        <div className="topbar-actions">
          <button className="student-pill" onClick={() => navigate('profile')}>
            <span className="student-avatar">{student.name.charAt(0).toUpperCase()}</span>
            <span className="student-identity"><strong>{student.name.split(' ')[0]}</strong><small>Demo account</small></span>
            <ChevronDown size={15} />
          </button>
          <button className="menu-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation">
            {mobileNav ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {notice && <div className="toast"><span><Check size={17} /></span>{notice}</div>}

      <main>
        {activeTab === 'discover' && (
          <section className="wireframe-page">
            <div className="prototype-dashboard">
              <div className="dashboard-heading">
                <div>
                  <span className="demo-status"><span /> Demo account signed in</span>
                  <h1>Good afternoon, {student.name.split(' ')[0]}!</h1>
                  <p>What course do you need help with today?</p>
                </div>
                <button className="profile-shortcut" onClick={() => navigate('profile')}><UserRound size={20} /><span>Profile</span></button>
              </div>

              <div className="wire-search">
                <Search size={18} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for a course or tutor" />
                {search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={16} /></button>}
              </div>

              <div className="wire-filters">
                <span>Session type:</span>
                {(['All modes', 'Online', 'In person'] as const).map((item) => (
                  <button key={item} className={mode === item ? 'active' : ''} onClick={() => setMode(item)}>
                    {item === 'Online' && <Laptop size={14} />}
                    {item === 'In person' && <Users size={14} />}
                    {item}
                  </button>
                ))}
              </div>

              <div className="dashboard-columns">
                <div className="wire-tutors">
                  <div className="wire-section-title">
                    <div><h2>{search ? `Results for “${search}”` : 'Tutors available today'}</h2><p>Choose a time to book a free session</p></div>
                    <span>{filteredTutors.length} found</span>
                  </div>
                  {filteredTutors.map((tutor) => (
                    <article className="wire-tutor-row" key={tutor.id}>
                      <button className="wire-avatar-button" onClick={() => openTutorProfile(tutor)}><Avatar tutor={tutor} size="medium" /></button>
                      <div className="wire-tutor-info">
                        <button onClick={() => openTutorProfile(tutor)}><strong>{tutor.name}</strong></button>
                        <span>{tutor.subject}</span>
                        <small>{tutor.mode === 'Online' ? <Video size={12} /> : <MapPin size={12} />}{tutor.mode} · {tutor.location}</small>
                      </div>
                      <div className="wire-times">
                        <span>Available times</span>
                        <div>{tutor.available.map((time) => <button key={time} onClick={() => beginBooking(tutor, time)}>{time}</button>)}</div>
                      </div>
                      <div className="wire-row-actions">
                        <button className="wire-review-button" onClick={() => openTutorReviews(tutor)}>Reviews</button>
                        <button className="wire-book-button" onClick={() => beginBooking(tutor)}>Book</button>
                      </div>
                    </article>
                  ))}
                  {filteredTutors.length === 0 && (
                    <div className="wire-empty"><Search size={25} /><strong>No tutors found</strong><button onClick={() => { setSearch(''); setMode('All modes') }}>Clear filters</button></div>
                  )}
                </div>

                <aside className="wire-calendar">
                  <div className="calendar-title"><button aria-label="Previous month"><ArrowLeft size={15} /></button><strong>{calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong><button aria-label="Next month"><ArrowRight size={15} /></button></div>
                  <div className="calendar-weekdays">{['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => <span key={day}>{day}</span>)}</div>
                  <div className="calendar-days">
                    {calendarDays.map((day) => {
                      const availableDateIndex = dates.findIndex((date) => dateKey(date.value) === dateKey(day.value))
                      return (
                        <button
                          key={dateKey(day.value)}
                          className={`${dateKey(day.value) === dateKey(calendarMonth) ? 'active' : ''}${!day.currentMonth ? ' muted' : ''}`}
                          onClick={() => availableDateIndex >= 0 && setDateIndex(availableDateIndex)}
                          aria-label={day.value.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                        >
                          {day.date}
                        </button>
                      )
                    })}
                  </div>
                  <div className="selected-day">
                    <CalendarDays size={18} />
                    <div><span>Selected day</span><strong>{dates[dateIndex].label}</strong></div>
                  </div>
                  <div className="calendar-note"><span /> {filteredTutors.length} tutors have openings</div>
                  <button className="calendar-book-button" onClick={() => setCalendarBookingOpen(true)}>
                    <CalendarDays size={14} /> Book on this day
                  </button>
                </aside>
              </div>
              <div className="wire-footer-note"><ShieldCheck size={16} /><strong>BookATutor is completely free.</strong> All tutors are verified students from your campus.</div>
            </div>
          </section>
        )}

        {activeTab === 'sessions' && (
          <section className="page-section sessions-page">
            <div className="page-heading"><span className="section-kicker">YOUR LEARNING SCHEDULE</span><h1>My sessions</h1><p>Everything you need for your upcoming tutoring sessions.</p></div>
            {bookings.length > 0 ? (
              <div className="sessions-list">
                {bookings.map((booking) => (
                  <article className="session-card" key={booking.id}>
                    <div className="session-date"><span>{booking.month}</span><strong>{booking.date.match(/\d+/)?.[0]}</strong></div>
                    <Avatar tutor={booking.tutor} size="medium" />
                    <div className="session-info">
                      <span className="confirmed-label"><Check size={13} /> Confirmed</span>
                      <h2>{booking.course}</h2>
                      <p>with {booking.tutor.name}</p>
                      <div className="session-meta">
                        <span><Clock3 size={16} /> {booking.time} · 60 minutes</span>
                        <span>{booking.mode === 'Online' ? <Video size={16} /> : <MapPin size={16} />} {booking.mode}</span>
                      </div>
                      {booking.mode === 'Online' && (
                        <button className="session-meeting-link" onClick={() => setCallBooking(booking)}>
                          <Link2 size={14} /><span>bookatutor.app/meet/session-{booking.id}</span>
                        </button>
                      )}
                    </div>
                    <div className="session-actions">
                      {booking.mode === 'Online' && <button className="primary-button" onClick={() => setCallBooking(booking)}><Video size={17} /> Join session</button>}
                      <button className="secondary-button" onClick={() => openReschedule(booking)}><CalendarDays size={16} /> Reschedule</button>
                      <button className="danger-link" onClick={() => setCancelTarget(booking)}>Cancel session</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state large">
                <div className="empty-illustration"><CalendarDays size={38} /></div>
                <h2>No sessions yet</h2>
                <p>Find a peer tutor and book a time that works for you.</p>
                <button className="primary-button" onClick={() => navigate('discover')}>Find a tutor <ArrowRight size={17} /></button>
              </div>
            )}
            <section className="quick-book-section">
              <div className="quick-book-heading">
                <div><span className="section-kicker">BOOK AGAIN</span><h2>Quick book</h2><p>Reconnect with tutors you’ve learned with before.</p></div>
                <button className="text-button" onClick={() => navigate('discover')}>Browse all tutors <ArrowRight size={15} /></button>
              </div>
              <div className="quick-book-list">
                {bookedTutorIds.map((tutorId) => tutors.find((tutor) => tutor.id === tutorId)).filter((tutor): tutor is Tutor => Boolean(tutor)).map((tutor) => (
                  <article className="quick-book-card" key={tutor.id}>
                    <button className="quick-book-profile" onClick={() => openTutorProfile(tutor)} aria-label={`View ${tutor.name}'s profile`}><Avatar tutor={tutor} size="small" /></button>
                    <div>
                      <button onClick={() => openTutorProfile(tutor)}><strong>{tutor.name}</strong></button>
                      <span>{tutor.subject}</span>
                      <small><Star size={11} fill="currentColor" /> {tutor.rating} · {tutor.mode}</small>
                    </div>
                    <button className="primary-button" onClick={() => beginBooking(tutor)}>Quick book</button>
                  </article>
                ))}
              </div>
            </section>
            <div className="session-help"><MessageCircle size={21} /><div><strong>Need help with a booking?</strong><p>Our student support team usually replies in under 10 minutes.</p></div><button className="text-button">Message support <ArrowRight size={15} /></button></div>
          </section>
        )}

        {activeTab === 'profile' && (
          <section className="page-section profile-page">
            <div className="profile-hero">
              <div className="profile-avatar">{student.name.charAt(0).toUpperCase()}</div>
              <div>
                <span className="section-kicker">STUDENT PROFILE</span>
                <div className="profile-name-row"><h1>{student.name}</h1><span className="demo-badge">Demo account</span></div>
                <p>{student.program} · {student.year}</p>
                <small className="demo-email">{student.email}</small>
              </div>
              <button className="secondary-button">Edit profile</button>
            </div>
            <div className="profile-grid">
              <article className="profile-panel">
                <h2>Learning preferences</h2>
                <div className="preference-list">
                  <div><span><BookOpen size={18} /></span><div><small>Courses this term</small><strong>Java Programming, Data Structures</strong></div></div>
                  <div><span><Video size={18} /></span><div><small>Preferred session type</small><strong>Online</strong></div></div>
                  <div><span><Clock3 size={18} /></span><div><small>Usually available</small><strong>Weekday afternoons</strong></div></div>
                </div>
              </article>
              <article className="profile-panel">
                <h2>Your progress</h2>
                <div className="progress-stats"><div><strong>{bookings.length}</strong><span>upcoming</span></div><div><strong>8</strong><span>completed</span></div><div><strong>3</strong><span>saved tutors</span></div></div>
                <div className="progress-note"><Sparkles size={18} /><span>You’ve completed 8 sessions this term. Keep it up!</span></div>
              </article>
            </div>
          </section>
        )}
      </main>

      <footer>
        <Logo />
        <p>Peer support for better learning.</p>
        <div><button>Help center</button><button>Safety</button><button>Terms</button></div>
      </footer>

      {selectedTutor && (
        <Modal onClose={closeTutorProfile} wide>
          <div className="profile-modal-header" style={{ backgroundColor: selectedTutor.color }}>
            <Avatar tutor={selectedTutor} size="large" />
            <div><span className="available-badge"><span /> Available today</span><h2>{selectedTutor.name}</h2><p>{selectedTutor.subject} peer tutor</p></div>
          </div>
          {profileView === 'about' ? (
            <div className="profile-modal-body">
              <div className="profile-main">
                <div className="rating-large"><Star size={18} fill="currentColor" /><strong>{selectedTutor.rating}</strong><span>from {selectedTutor.reviews + (reviewsByTutor[selectedTutor.id]?.length ?? 5) - 5} student reviews</span></div>
                <h3>A little about me</h3><p>{selectedTutor.bio}</p>
                <h3>Courses I tutor</h3><div className="course-tags large">{selectedTutor.courses.map((course) => <span key={course}>{course}</span>)}</div>
              </div>
              <aside className="booking-aside">
                <div className="free-label"><strong>Free</strong><span> for all students</span></div>
                <p><Clock3 size={16} /> {selectedTutor.available.length} openings on {dates[dateIndex].label}</p>
                <p>{selectedTutor.mode === 'Online' ? <Video size={16} /> : <MapPin size={16} />}{selectedTutor.mode} · {selectedTutor.location}</p>
                <div className="profile-actions">
                  <button className="secondary-button" onClick={() => setProfileView('reviews')}><MessageCircle size={16} /> Reviews</button>
                  <button className="primary-button" onClick={() => beginBooking(selectedTutor)}>Book {selectedTutor.name.split(' ')[0]} <ArrowRight size={17} /></button>
                </div>
              </aside>
            </div>
          ) : (
            <div className="reviews-modal-body">
              <button className="reviews-back" onClick={() => { setProfileView('about'); setReviewFormOpen(false) }}><ArrowLeft size={16} /> Back to profile</button>
              <div className="reviews-heading">
                <div>
                  <span className="section-kicker">STUDENT FEEDBACK</span>
                  <h3>Reviews for {selectedTutor.name.split(' ')[0]}</h3>
                  <div className="rating-large"><Star size={18} fill="currentColor" /><strong>{selectedTutor.rating}</strong><span>{selectedTutor.reviews + (reviewsByTutor[selectedTutor.id]?.length ?? 5) - 5} reviews</span></div>
                </div>
                <button className="primary-button" onClick={() => setReviewFormOpen(!reviewFormOpen)}>{reviewFormOpen ? 'Close form' : 'Add a review'}</button>
              </div>

              {reviewFormOpen && (
                <form className="review-form" onSubmit={submitReview}>
                  <label>
                    <span>Your name</span>
                    <input value={reviewerName} onChange={(event) => setReviewerName(event.target.value)} placeholder="Enter your name" required />
                  </label>
                  <fieldset>
                    <legend>Your rating</legend>
                    <div className="star-picker" aria-label="Choose a star rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button type="button" key={star} className={star <= reviewRating ? 'active' : ''} onClick={() => setReviewRating(star)} aria-label={`${star} star${star === 1 ? '' : 's'}`}>
                          <Star size={24} fill={star <= reviewRating ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label>
                    <span>Your review</span>
                    <textarea value={reviewComment} onChange={(event) => setReviewComment(event.target.value)} placeholder={`Share what it was like learning with ${selectedTutor.name.split(' ')[0]}`} rows={4} required />
                  </label>
                  <button className="primary-button" type="submit" disabled={reviewRating === 0}>Post review</button>
                </form>
              )}

              <div className="review-list">
                {(reviewsByTutor[selectedTutor.id] ?? []).map((review) => (
                  <article className="review-card" key={review.id}>
                    <div className="review-card-top">
                      <span className="reviewer-avatar">{review.name.charAt(0).toUpperCase()}</span>
                      <div><strong>{review.name}</strong><small>{review.date}</small></div>
                      <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={13} fill={star <= review.rating ? 'currentColor' : 'none'} />)}
                      </div>
                    </div>
                    <p>{review.comment}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Modal>
      )}

      {bookingTutor && (
        <Modal onClose={() => { setBookingTutor(null); setRescheduling(false); setReschedulingBookingId(null); setBookingStep('details') }}>
          {bookingStep === 'details' ? (
            <>
              <div className="booking-title"><span className="modal-icon"><CalendarDays size={22} /></span><div><span className="section-kicker">{rescheduling ? 'CHANGE YOUR TIME' : 'SELECT YOUR SESSION'}</span><h2>{rescheduling ? 'Reschedule session' : 'Choose a time'}</h2></div></div>
              <div className="booking-tutor"><Avatar tutor={bookingTutor} size="small" /><div><strong>{bookingTutor.name}</strong><span>{bookingTutor.subject}</span></div><div className="mini-rating"><Star size={13} fill="currentColor" /> {bookingTutor.rating}</div></div>
              <label className="form-field"><span>Course</span><select value={selectedCourse} onChange={(event) => setSelectedCourse(event.target.value)}>{bookingTutor.courses.map((course) => <option key={course}>{course}</option>)}</select><ChevronDown size={16} /></label>
              <div className="form-field"><span>Date</span><div className="booking-dates">{dates.slice(0, 4).map((date, index) => <button key={date.date} className={dateIndex === index ? 'active' : ''} onClick={() => setDateIndex(index)}><small>{date.day}</small><strong>{date.date}</strong></button>)}</div></div>
              <div className="form-field"><span>Available time</span><div className="booking-times">{bookingTutor.available.map((time) => <button key={time} className={selectedTime === time ? 'active' : ''} onClick={() => setSelectedTime(time)}>{time}</button>)}</div></div>
              <div className="booking-summary">
                <div><span>{bookingTutor.mode === 'Online' ? <Video size={17} /> : <MapPin size={17} />}</span><p><strong>{bookingTutor.mode} session</strong><small>{bookingTutor.mode === 'Online' ? 'Includes an in-app video room' : bookingTutor.location}</small></p></div>
                <div><span><Clock3 size={17} /></span><p><strong>60 minutes</strong><small>Completely free</small></p></div>
              </div>
              <button className="primary-button full-button booking-continue" onClick={() => setBookingStep('confirm')}>Continue to confirmation <ArrowRight size={18} /></button>
            </>
          ) : (
            <div className="confirm-booking-page">
              <button className="confirm-back" onClick={() => setBookingStep('details')}><ArrowLeft size={16} /> Back</button>
              <span className="section-kicker">CONFIRM BOOKING</span>
              <h2>Review your session</h2>
              <p>Check the details below before completing your booking.</p>
              <div className="confirm-tutor"><Avatar tutor={bookingTutor} size="medium" /><div><strong>{bookingTutor.name}</strong><span>{bookingTutor.subject}</span></div><span className="free-confirm">Free</span></div>
              <div className="confirm-details">
                <div><CalendarDays size={17} /><span><small>Date</small><strong>{dates[dateIndex].label}</strong></span></div>
                <div><Clock3 size={17} /><span><small>Time</small><strong>{selectedTime} · 60 minutes</strong></span></div>
                <div><BookOpen size={17} /><span><small>Course</small><strong>{selectedCourse}</strong></span></div>
                <div>{bookingTutor.mode === 'Online' ? <Video size={17} /> : <MapPin size={17} />}<span><small>Session type</small><strong>{bookingTutor.mode}</strong></span></div>
              </div>
              {bookingTutor.mode === 'Online' && (
                <div className="generated-link">
                  <div className="generated-link-icon"><Video size={20} /></div>
                  <div><span>Your in-app video call link</span><strong>bookatutor.app/meet/session-{bookingTutor.id}24</strong><small>This private room becomes active when you confirm.</small></div>
                  <Link2 size={17} />
                </div>
              )}
              <p className="email-note"><ShieldCheck size={16} /> A confirmation and {bookingTutor.mode === 'Online' ? 'video link' : 'location details'} will be emailed to both students.</p>
              <button className="primary-button full-button" onClick={confirmBooking}><Check size={18} /> {rescheduling ? 'Confirm new time' : 'Confirm booking'}</button>
            </div>
          )}
        </Modal>
      )}

      {calendarBookingOpen && (
        <Modal onClose={() => setCalendarBookingOpen(false)} wide>
          <div className="calendar-booking-header">
            <span className="modal-icon"><CalendarDays size={22} /></span>
            <div>
              <span className="section-kicker">BOOK FROM CALENDAR</span>
              <h2>{dates[dateIndex].label}</h2>
              <p>Choose a tutor and an available time to start your booking.</p>
            </div>
          </div>
          <div className="calendar-availability-list">
            {filteredTutors.map((tutor) => (
              <article className="calendar-tutor-option" key={tutor.id}>
                <Avatar tutor={tutor} size="small" />
                <div className="calendar-tutor-name">
                  <strong>{tutor.name}</strong>
                  <span>{tutor.subject} · {tutor.mode}</span>
                </div>
                <div className="calendar-time-options">
                  {tutor.available.map((time) => (
                    <button key={time} onClick={() => { setCalendarBookingOpen(false); beginBooking(tutor, time) }}>{time}</button>
                  ))}
                </div>
                <button className="primary-button" onClick={() => { setCalendarBookingOpen(false); beginBooking(tutor) }}>Book</button>
              </article>
            ))}
            {filteredTutors.length === 0 && (
              <div className="wire-empty"><Search size={25} /><strong>No matching tutors available</strong><button onClick={() => { setSearch(''); setMode('All modes') }}>Clear filters</button></div>
            )}
          </div>
        </Modal>
      )}

      {bookingFollowUpTutor && (
        <Modal onClose={() => setBookingFollowUpTutor(null)}>
          <div className="booking-follow-up">
            <span className="follow-up-check"><Check size={27} /></span>
            <span className="section-kicker">SESSION CONFIRMED</span>
            <h2>Would you like to book more?</h2>
            <p>Your session with {bookingFollowUpTutor.name} is booked. You can add another session with the same tutor now.</p>
            <div className="follow-up-actions">
              <button className="secondary-button" onClick={() => setBookingFollowUpTutor(null)}>No, I’m done</button>
              <button className="primary-button" onClick={() => { const tutor = bookingFollowUpTutor; setBookingFollowUpTutor(null); beginBooking(tutor) }}>Book another session</button>
            </div>
          </div>
        </Modal>
      )}

      {cancelTarget && (
        <Modal onClose={() => setCancelTarget(null)}>
          <div className="cancel-confirmation">
            <span className="cancel-icon"><CalendarDays size={24} /></span>
            <span className="section-kicker">CANCEL APPOINTMENT</span>
            <h2>Are you sure?</h2>
            <p>You’re about to cancel your {cancelTarget.course} session with <strong>{cancelTarget.tutor.name}</strong> on {cancelTarget.date} at {cancelTarget.time}.</p>
            <div className="cancel-details"><Clock3 size={16} /><span>{cancelTarget.date} · {cancelTarget.time}</span></div>
            <div className="cancel-actions">
              <button className="secondary-button" onClick={() => setCancelTarget(null)}>Keep appointment</button>
              <button className="confirm-cancel-button" onClick={cancelBooking}>Yes, cancel session</button>
            </div>
          </div>
        </Modal>
      )}

      {callBooking && (
        <Modal onClose={() => setCallBooking(null)}>
          <div className="call-preview">
            <div className="call-logo"><Video size={27} /></div>
            <span className="section-kicker">BOOKATUTOR MEET</span>
            <h2>Your study room is ready</h2>
            <p>{callBooking.course} with {callBooking.tutor.name}</p>
            <div className="call-people"><div className="profile-avatar">{student.name.charAt(0).toUpperCase()}</div><div className="join-line" /><Avatar tutor={callBooking.tutor} size="medium" /></div>
            <div className="call-details"><Clock3 size={16} /> {callBooking.date} at {callBooking.time}</div>
            <button className="primary-button full-button" onClick={() => setCallBooking(null)}><Video size={18} /> Enter video session</button>
            <small>Camera and microphone permissions will be requested next.</small>
          </div>
        </Modal>
      )}
    </div>
  )
}
