'use client'
import { useRef } from 'react'
import { useDispatch } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react'
import type SwiperType from 'swiper'
import 'swiper/css'
import { ObjectPhoto, PhotoItem } from './swipe'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { openFullscreen } from '@/Store/Counter/counterSlice'
import style from './main.module.scss'

const SwiperMain: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null)
  const dispatch = useDispatch()

  const handleImageClick = (photoName: string) => {
    dispatch(openFullscreen(photoName))
  }

  return (
    <div className={style.swiperWrap}>
      <button
        type="button"
        className={`${style.swiperButton} ${style.prev}`}
        aria-label='Previous photo'
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        type="button"
        className={`${style.swiperButton} ${style.next}`}
        aria-label='Next photo'
        onClick={() => swiperRef.current?.slideNext()}
      >
        <ChevronRight size={28} />
      </button>
      <Swiper
        spaceBetween={20}
        breakpoints={{
          0: { slidesPerView: 1.1, spaceBetween: 14 },
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 32 },
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        loop={true}
        className={style.swiper}
      >
        {ObjectPhoto.map((photo: PhotoItem) => (
          <SwiperSlide key={photo.name}>
            <Image
              src={photo.image}
              alt={photo.name}
              width={photo.image.width}
              height={photo.image.height}
              sizes='(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw'
              className={style.swiperImage}
              onClick={() => handleImageClick(photo.name)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default SwiperMain
