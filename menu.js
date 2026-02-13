// 给当前页面的导航加高亮
document.addEventListener('DOMContentLoaded', function () {
  const current = window.location.pathname
  const links = document.querySelectorAll('nav a')

  links.forEach(link => {
    const href = link.getAttribute('href')
    if (current.includes(href)) {
      link.style.background = '#003366'
      link.style.color = '#fff'
    }
  })
})
