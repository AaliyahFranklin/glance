function getDate()
{
  const now = new Date;
  let month = now.getMonth()
  let date = now.getDate()
  let day = now.getDay()
  const dayNames = {
    0:'Sun',
    1:'Mon',
    2:'Tue',
    3:'Wed',
    4:'Thu',
    5:'Fri',
    6:'Sat'
  }
  const monthNames ={
    0:'Jan',
    1:'Feb',
    2:'Mar',
    3:'Apr',
    4:'May',
    5:'Jun',
    6:'Jul',
    7:'Aug',
    8:'Sep',
    9:'Oct',
    10:'Nov',
    11:'Dec',
  }
  let dayName = dayNames[day]
  let monthName = monthNames[month]

  const sidebarDate = document.getElementById('date')
  sidebarDate.textContent = `${dayName} ${monthName} ${date}`
}
getDate()