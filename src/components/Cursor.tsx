import { useEffect } from 'react'

function Cursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return

    const dot = document.getElementById('dot') as HTMLElement
    const ring = document.getElementById('dot-ring') as HTMLElement
    if (!dot || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0, alive = false, raf = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      dot.style.left = mx + 'px'; dot.style.top = my + 'px'
      if (!alive) {
        alive = true; rx = mx; ry = my
        dot.style.opacity = '1'; ring.style.opacity = '1'
        const loop = () => {
          rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13
          ring.style.left = rx + 'px'; ring.style.top = ry + 'px'
          raf = requestAnimationFrame(loop)
        }
        loop()
      }
    }

    const grow = () => {
      ring.style.width = '52px'; ring.style.height = '52px'
      ring.style.margin = '-26px 0 0 -26px'
    }
    const shrink = () => {
      ring.style.width = '36px'; ring.style.height = '36px'
      ring.style.margin = '-18px 0 0 -18px'
    }

    document.addEventListener('mousemove', onMove)
    const hoverEls = document.querySelectorAll('a,button')
    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
      })
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div id="dot"></div>
      <div id="dot-ring"></div>
    </>
  )
}

export default Cursor
