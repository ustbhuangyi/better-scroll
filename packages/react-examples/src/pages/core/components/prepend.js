import React, { useLayoutEffect, useRef, useState } from 'react'
import BScroll from '@better-scroll/core'

const messages = Array.from({ length: 50 }, (_, index) => index + 1)
const pageSize = 10

const Prepend = () => {
  const [start, setStart] = useState(30)
  const wrapper = useRef(null)
  const content = useRef(null)
  const scroll = useRef(null)
  const previousHeight = useRef(null)

  useLayoutEffect(() => {
    const instance = new BScroll(wrapper.current)
    scroll.current = instance
    return () => instance.destroy()
  }, [])

  const loadEarlier = () => {
    scroll.current.stop()
    previousHeight.current = content.current.getBoundingClientRect().height
    setStart((value) => Math.max(0, value - pageSize))
  }

  useLayoutEffect(() => {
    if (previousHeight.current === null) return

    // Measure after React inserts the rows, before the browser paints.
    const addedHeight =
      content.current.getBoundingClientRect().height - previousHeight.current
    const instance = scroll.current
    const y = instance.y
    instance.refresh()
    instance.scrollTo(0, y - addedHeight, 0)
    previousHeight.current = null
  }, [start])

  return (
    <div className="view core-prepend">
      <button type="button" onClick={loadEarlier} disabled={start === 0}>
        {start === 0 ? 'All messages loaded' : 'Load earlier messages'}
      </button>
      <p>Scroll the list, then load earlier messages to keep your place.</p>
      <div className="scroll-wrapper" ref={wrapper}>
        <div ref={content}>
          {messages.slice(start).map((id) => (
            <div className="scroll-item" key={id}>
              Message {id}
              {id % 3 === 0 && <small>This message has a second line.</small>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Prepend
