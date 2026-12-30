const theme = document.querySelector('#theme')
const colors = document.querySelector('#colors')
const toast = document.querySelector('#toast')
let timer
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value)
    toast.textContent = value.startsWith('#') ? value + ' copiado' : 'HTML copiado'
    clearTimeout(timer)
    timer = setTimeout(() => { toast.textContent = '' }, 2000)
  } catch {
    window.prompt('Copie o conteúdo selecionado', value)
  }
}
function palette() {
  const styles = getComputedStyle(document.body)
  colors.replaceChildren()
  for (const [key, name] of Object.entries({primary:'Primária',accent:'Destaque',ink:'Texto',muted:'Secundária',border:'Contorno',canvas:'Fundo'})) {
    const color = styles.getPropertyValue('--vn-' + key).trim().toUpperCase()
    const button = document.createElement('button')
    button.className = 'swatch'
    button.innerHTML = '<b></b><strong></strong><code></code>'
    button.firstChild.style.background = color
    button.querySelector('strong').textContent = name
    button.querySelector('code').textContent = color
    button.title = 'Copiar ' + color
    button.onclick = () => copy(color)
    colors.append(button)
  }
}
theme.onclick = () => {
  const dark = document.body.dataset.vnTheme !== 'night'
  document.body.dataset.vnTheme = dark ? 'night' : 'day'
  theme.setAttribute('aria-pressed', String(dark))
  palette()
}
palette()
for (let i=1; i<=7; i++) {
  const size = getComputedStyle(document.body).getPropertyValue('--vn-space-'+i).trim()
  const line = document.createElement('div')
  line.innerHTML = '<i></i>'
  line.firstChild.style.width = size
  line.append(size)
  document.querySelector('#spacing').append(line)
}
for (const demo of document.querySelectorAll('.demo')) {
  const button = document.createElement('button')
  button.className = 'copy'
  button.textContent = 'Copiar HTML ↗'
  button.setAttribute('aria-label','Copiar HTML de ' + demo.previousElementSibling.textContent)
  button.onclick = () => {
    const snippet = demo.cloneNode(true)
    snippet.classList.remove('demo')
    copy(snippet.outerHTML)
  }
  demo.after(button)
}
for (const button of document.querySelectorAll('.demo button:enabled')) {
  button.onclick = () => {
    clearTimeout(timer)
    toast.textContent = button.textContent === 'Salvar' ? 'Exemplo salvo nesta prévia' : 'Ação cancelada'
    timer = setTimeout(() => { toast.textContent = '' }, 2000)
  }
}
