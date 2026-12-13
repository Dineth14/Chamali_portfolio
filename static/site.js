const menu = document.querySelector('#toggle')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  document.querySelector('header').classList.toggle('opened', open)
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
for (const event of ['click','focusin']) document.addEventListener(event,e => {
  if (!e.target.closest('header')) setMenu(false)
})
const portraits = document.querySelector('.portraits')
if (portraits) {
  let current = 0
  const items = portraits.querySelectorAll('[data-caption]')
  function show(step) {
    items[current].hidden = true
    current = (current + step + items.length) % items.length
    items[current].hidden = false
    portraits.querySelector('figcaption span').innerHTML = '<b>0'+(current+1)+'</b> '+items[current].dataset.caption
  }
  portraits.querySelectorAll('button').forEach((button,i) => button.addEventListener('click', () => show(i ? 1 : -1)))
  portraits.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(1)
    if (e.key === 'ArrowLeft') show(-1)
  })
}

const figures = [...document.querySelectorAll('figure:not(.portraits)')]
if (figures.length) {
  const viewer = document.createElement('dialog')
  viewer.setAttribute('aria-label','Enlarged image')
  viewer.innerHTML = '<button aria-label="Close image" autofocus>×</button><img alt=""><p aria-live="polite"></p>'
  document.body.append(viewer)
  viewer.querySelector('button').onclick = () => viewer.close()
  viewer.onclick = e => { if (e.target === viewer) viewer.close() }
  let active = 0
  function display(i) {
    active = (i + figures.length) % figures.length
    const source = figures[active].querySelector('img')
    viewer.querySelector('img').src = source.src
    viewer.querySelector('img').alt = source.alt
    viewer.querySelector('p').textContent = figures[active].querySelector('figcaption').firstChild.textContent
  }
  if (figures.length > 1) {
    for (const step of [-1,1]) {
      const control = document.createElement('button')
      control.textContent = step > 0 ? '→' : '←'
      control.setAttribute('aria-label',step > 0 ? 'Next photo' : 'Previous photo')
      control.onclick = () => display(active+step)
      viewer.append(control)
    }
    viewer.onkeydown = e => {
      if (e.key === 'ArrowRight') display(active+1)
      if (e.key === 'ArrowLeft') display(active-1)
    }
  }
  figures.forEach((fig,i) => {
    const button = document.createElement('button')
    button.className = 'zoom'
    button.setAttribute('aria-label','Enlarge '+fig.querySelector('img').alt)
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7"/></svg>'
    button.onclick = () => { display(i); viewer.showModal() }
    fig.querySelector('figcaption').append(button)
    fig.querySelector('img').onclick = () => button.click()
  })
}
