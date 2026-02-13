// 平滑回到顶部
function goToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// 滚动时显示/隐藏回到顶部按钮
window.addEventListener('scroll', function () {
  const topBtn = document.getElementById('goTop')
  if (!topBtn) return

  if (window.scrollY > 300) {
    topBtn.style.display = 'block'
  } else {
    topBtn.style.display = 'none'
  }
})
