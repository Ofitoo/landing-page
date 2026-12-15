const pl = document.documentElement.lang === 'pl'
if (location.hash === '#privacy') location.replace(pl ? 'privacy_pl.html' : 'privacy.html')

const menu = document.querySelector('.menu')
const navigation = document.querySelector('nav')
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  navigation.classList.toggle('open', open)
  if (open) navigation.querySelector("a").focus()
}
document.addEventListener('click', event => {
  showMenu(menu.contains(event.target) && !navigation.classList.contains('open'))
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})

// Keep one dashboard preview visible.
document.querySelectorAll('.demo details').forEach(panel => {
  panel.querySelector('summary').addEventListener('click', event => {
    if (panel.open) event.preventDefault()
  })
})

const form = document.querySelector('form')
const statusText = document.querySelector('[role=status]')
form.addEventListener('submit', async event => {
  event.preventDefault()
  const button = form.querySelector('button')
  button.disabled = true
  statusText.textContent = pl ? 'Zapisuję…' : 'Joining…'
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    })
    if (!response.ok) throw new Error()
    form.reset()
    form.hidden = true
    statusText.textContent = pl ? 'Dziękujemy za zapis! Jesteś na liście.' : 'Thanks! You’re on the list.'
  } catch {
    statusText.textContent = pl
      ? 'Nie udało się zapisać. Spróbuj ponownie lub napisz na support@ofitoo.com.'
      : 'Couldn’t sign you up. Try again or email support@ofitoo.com.'
    button.disabled = false
  }
})

const watch = document.querySelector('.watch')
const player = document.querySelector('dialog')
const video = player.querySelector('video')

watch.addEventListener('click', event => {
  if (!player.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  player.showModal()
  if (!video.src) video.src = watch.href
  video.play().catch(() => {
    // Leave native controls available if the browser requires a second tap.
    if (video.error && player.open) location.assign(watch.href)
  })
})
player.addEventListener('click', event => {
  if (event.target === player || event.target.closest('.close')) player.close()
})
player.addEventListener('close', () => {
  video.pause()
  video.currentTime = 0
})
