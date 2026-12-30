// Photos ko casual copy se bachata hai: right-click, long-press menu aur drag band.
// Screenshot koi website nahi rok sakti, aur file developer tools se phir bhi mil sakti hai.
const zones = 'img,.stage,.scene-photo,.gallery,.viewer,.intro-screen'
const block = e => { if (e.target.closest?.(zones)) e.preventDefault() }

export function protectImages() {
  document.addEventListener('contextmenu', block)
  document.addEventListener('dragstart', block)
}
