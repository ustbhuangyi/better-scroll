import React, { useEffect, useRef, useState } from 'react'
import BScroll from '@better-scroll/core'
import MouseWheel from '@better-scroll/mouse-wheel'
import './section-anchors.styl'

BScroll.use(MouseWheel)

const groups = [
  { name: 'Fruit', items: ['Apple', 'Apricot', 'Cherry', 'Pear', 'Plum'] },
  { name: 'Grains', items: ['Barley', 'Millet', 'Oats', 'Rice', 'Wheat'] },
  { name: 'Herbs', items: ['Basil', 'Chives', 'Mint', 'Parsley', 'Thyme'] },
  { name: 'Roots', items: ['Beet', 'Carrot', 'Ginger', 'Parsnip', 'Radish'] },
]

function useSectionScroll() {
  const wrapper = useRef(null)
  const content = useRef(null)
  const instance = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const scroll = new BScroll(wrapper.current, { probeType: 3, mouseWheel: true })
    instance.current = scroll
    const sync = ({ y }) => {
      const sections = Array.from(content.current.children)
      const next = sections.findIndex(section => section.offsetTop > -y + 1)
      setActive(next < 0 ? sections.length - 1 : Math.max(0, next - 1))
    }
    const onRefresh = () => sync({ y: scroll.y })
    scroll.on('scroll', sync)
    scroll.on('scrollEnd', sync)
    scroll.on('refresh', onRefresh)
    return () => {
      scroll.off('scroll', sync)
      scroll.off('scrollEnd', sync)
      scroll.off('refresh', onRefresh)
      scroll.destroy()
      instance.current = null
    }
  }, [])

  const jump = index => {
    const section = content.current.children[index]
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250
    instance.current.scrollToElement(section, duration)
  }
  return { wrapper, content, active, jump }
}

function SectionLinks({ active, jump }) {
  return (
    <nav aria-label="Catalog sections" className="section-links">
      {groups.map(({ name }, index) => (
        <button type="button" key={name} onClick={() => jump(index)}
          aria-current={active === index ? 'location' : undefined}>{name}</button>
      ))}
    </nav>
  )
}

export default function SectionAnchors() {
  const { wrapper, content, active, jump } = useSectionScroll()
  return (
    <div className="view section-anchors">
      <h2>Linked section anchors</h2>
      <p>Choose a category or scroll the items to change the active section.</p>
      <div className="section-catalog">
        <SectionLinks active={active} jump={jump} />
        <div className="section-window" ref={wrapper} role="region" aria-label="Catalog items">
          <div className="section-content" ref={content}>
            {groups.map(({ name, items }) => (
              <section key={name}>
                <h3>{name}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
