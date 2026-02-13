// 首页轮播图 自动切换 3张
document.addEventListener('DOMContentLoaded', function () {
  const slider = document.querySelector('.slider')
  if (!slider) return

  const items = document.querySelectorAll('.slider-item')
  let current = 0
  const total = items.length

  function showSlide(index) {
    items.forEach((el, i) => {
      el.style.display = i === index ? 'block' : 'none'
    })
  }

  // 初始显示第1张
  showSlide(0)

  // 每3秒切换下一张
  setInterval(() => {
    current = (current + 1) % total
    showSlide(current)
  }, 3000)
})
