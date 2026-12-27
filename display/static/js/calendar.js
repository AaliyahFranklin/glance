
import { supabase } from '../../supabaseClient.js'

async function getCalendarEvents() {
  const { data: events, error } = await supabase 
    .from('Events')
    .select('*')


  if (error) {
    console.error('Error fetching events:', error)
    return
  }

  displayEvents(events)
}

function displayEvents(events) {
  const todayList = document.getElementById('todayList')
  const upcomingList = document.getElementById('upcomingList')
  todayList.textContent = ""
  upcomingList.textContent = ""

  const today = new Date()
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  events.forEach(event => {
    const eventItem = document.createElement('div')
    eventItem.className = "eventItem"
    const eventTitle = event.title

    if (event.all_day) {
      // all-day event — use event_date, parsed as local time
      const [year, month, day] = event.event_date.split('-').map(Number)
      const startDate = new Date(year, month - 1, day)

      if (startDate.toDateString() === today.toDateString()) {
        eventItem.textContent = eventTitle
        todayList.appendChild(eventItem)
      }
    } else {
      // timed event — use start_time
      const startDate = new Date(event.start_time)

      let hours = startDate.getHours()
      let minutes = startDate.getMinutes()
      if (minutes < 10) minutes = "0" + minutes

      const amPm = hours >= 12 ? 'pm' : 'am'
      hours = hours % 12
      hours = hours ? hours : 12

      const timeText = `${eventTitle} @${hours}:${minutes} ${amPm}`

      if (startDate.toDateString() === today.toDateString()) {
        eventItem.textContent = timeText
        todayList.appendChild(eventItem)
      } else if (startDate.toDateString() === tomorrow.toDateString()) {
        eventItem.textContent = timeText
        upcomingList.appendChild(eventItem)
      }
    }

    const starIcon = document.createElement('i')
    starIcon.classList.add("fa-solid", "fa-star")
    eventItem.appendChild(starIcon)
  })
}

getCalendarEvents()
setInterval(getCalendarEvents, 1800000)