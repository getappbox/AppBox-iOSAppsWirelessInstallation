// Three things Material leaves out for people who use a keyboard or a screen reader.

// Its search window has no name, so screen readers say nothing but "dialog".
document.querySelector(".md-search").setAttribute("aria-label", "Search")

// Examples wider than the screen can only be scrolled with the keys if they can have the focus.
window.addEventListener("load", function () {
  document.querySelectorAll("pre > code").forEach(function (code) {
    if (code.scrollWidth > code.clientWidth) code.tabIndex = 0
  })
})

// On phones, tablets and zoomed pages, the button for the menu is a label nobody can reach
// without a pointer. extra.css keeps the Tab key out of the menu while it is closed.
var menu = document.getElementById("__drawer")
var button = document.querySelector(".md-header__button[for=__drawer]")
var sidebar = document.querySelector(".md-sidebar--primary")
if (menu && button && sidebar) {
  var tell = function () { button.setAttribute("aria-expanded", String(menu.checked)) }
  button.tabIndex = 0
  button.setAttribute("role", "button")
  button.setAttribute("aria-label", "Menu")
  tell()
  menu.addEventListener("change", function () {
    tell()
    if (!menu.checked && sidebar.contains(document.activeElement)) button.focus()
  })
  button.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return
    event.preventDefault()
    menu.click()
    if (menu.checked) sidebar.querySelector("a").focus()
  })
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.checked) menu.click()
  })
}
