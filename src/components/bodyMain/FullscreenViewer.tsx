'use client'
import { useCallback, useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { RootState } from '@/Store/store'
import { closeFullscreen, openFullscreen } from '@/Store/Counter/counterSlice'
import { ObjectPhoto } from './swipe'

const FullscreenViewer: React.FC = () => {
  const dispatch = useDispatch()
  const { selectedPhotoId, isFullscreenOpen } = useSelector(
    (state: RootState) => state.counter,
  )
  const [isVisible, setIsVisible] = useState(false)

  const index = ObjectPhoto.findIndex((photo) => photo.name === selectedPhotoId)
  const photo = index >= 0 ? ObjectPhoto[index] : null

  const handleClose = useCallback(() => {
    setIsVisible(false)
    window.setTimeout(() => dispatch(closeFullscreen()), 250)
  }, [dispatch])

  const step = useCallback(
    (delta: number) => {
      if (index < 0) return
      const next = (index + delta + ObjectPhoto.length) % ObjectPhoto.length
      dispatch(openFullscreen(ObjectPhoto[next].name))
    },
    [dispatch, index],
  )

  useEffect(() => {
    if (!isFullscreenOpen) {
      setIsVisible(false)
      return
    }
    const timer = window.setTimeout(() => setIsVisible(true), 10)
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [isFullscreenOpen])

  useEffect(() => {
    if (!isFullscreenOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isFullscreenOpen, handleClose, step])

  if (!isFullscreenOpen || !photo) return null

  return (
    <div
      className='fullscreen-viewer'
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.25s ease-in-out',
      }}
    >
      <button
        type='button'
        aria-label='Close photo'
        onClick={handleClose}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'rgba(255, 255, 255, 0.2)',
          border: 'none',
          borderRadius: '50%',
          width: 48,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'white',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1)' : 'scale(0.8)',
          transition: 'all 0.2s',
        }}
      >
        <X size={32} />
      </button>

      {ObjectPhoto.length > 1 && (
        <>
          <button
            type='button'
            aria-label='Previous photo'
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
            style={{
              position: 'absolute',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              borderRadius: '50%',
              width: 52,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <ChevronLeft size={30} />
          </button>
          <button
            type='button'
            aria-label='Next photo'
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
            style={{
              position: 'absolute',
              right: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              borderRadius: '50%',
              width: 52,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <ChevronRight size={30} />
          </button>
        </>
      )}

      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          maxWidth: '88vw',
          maxHeight: '88vh',
          position: 'relative',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1)' : 'scale(0.9)',
          transition: 'all 0.25s ease-in-out',
        }}
      >
        <Image
          src={photo.image}
          alt={photo.name}
          width={photo.image.width}
          height={photo.image.height}
          style={{
            maxWidth: '100%',
            maxHeight: '88vh',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
          }}
        />
        <p
          style={{
            position: 'absolute',
            bottom: -32,
            left: 0,
            right: 0,
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 14,
            margin: 0,
          }}
        >
          {index + 1} / {ObjectPhoto.length}
        </p>
      </div>
    </div>
  )
}

export default FullscreenViewer
