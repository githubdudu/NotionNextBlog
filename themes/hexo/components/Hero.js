// import Image from 'next/image'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { loadExternalResource } from '@/lib/utils'
import { useEffect, useState } from 'react'
import CONFIG from '../config'
import NavButtonGroup from './NavButtonGroup'
import Skills from './Skills'

let wrapperTop = 0

/**
 * 顶部全屏大图
 * @returns
 */
const Hero = props => {
  const [typed, changeType] = useState()
  const { siteInfo } = props
  const { locale } = useGlobal()
  const scrollToWrapper = () => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    window.scrollTo({ top: wrapperTop - 2 * rem, behavior: 'smooth' })
  }

  const GREETING_WORDS = siteConfig('GREETING_WORDS').split(',')
  const GREETING_WORDS_TYPE_SPEED = Number(siteConfig('GREETING_WORDS_TYPE_SPEED')) || 200
  const GREETING_WORDS_BACK_SPEED = Number(siteConfig('GREETING_WORDS_BACK_SPEED')) || 100
  useEffect(() => {
    updateHeaderHeight()

    if (!typed && window && document.getElementById('typed')) {
      loadExternalResource('/js/typed.min.js', 'js').then(() => {
        if (window.Typed) {
          changeType(
            new window.Typed('#typed', {
              strings: GREETING_WORDS,
              typeSpeed: GREETING_WORDS_TYPE_SPEED,
              backSpeed: GREETING_WORDS_BACK_SPEED,
              backDelay: 400,
              showCursor: true,
              smartBackspace: true
            })
          )
        }
      })
    }

    window.addEventListener('resize', updateHeaderHeight)
    return () => {
      window.removeEventListener('resize', updateHeaderHeight)
    }
  })

  function updateHeaderHeight() {
    requestAnimationFrame(() => {
      const wrapperElement = document.getElementById('wrapper')
      wrapperTop = wrapperElement?.offsetTop
    })
  }

  return (
    <header
      id='header'
      style={{ zIndex: 1 }}
      className='w-full h-screen relative bg-black'>
      <div className='text-white absolute p-4 bottom-0 flex flex-col h-full items-center justify-center w-full backdrop-blur-sm'>
        <div className='flex gap-8 max-[640px]:flex-col md:max-w-screen-md lg:max-w-screen-lg lg:px-16 justify-between'>
          {/* 头像 */}
          <div className='max-h-[150px] max-[640px]:self-center'>
            <LazyImage
              src={siteInfo?.icon}
              alt={siteConfig('AUTHOR')}
              height={200}
              width={200}
              className='object-cover object-center rounded-full'
            />
          </div>
          <div className='flex flex-col items-start justify-center w-full px-4'>
            {/* 站点标题 */}
            <div className='font-bold text-4xl md:text-5xl shadow-text text-center'>
              {siteInfo?.title || siteConfig('TITLE')}
            </div>
            {/* 自我介绍 */}
            <div className='my-2 items-center text-justify font-light shadow-text text-sm max-[640px]:text-xs max-w-'>
              <p>
                Full Stack Developer specializing in modern web technologies.
                Expert in React, .NET Core, Node.js, TypeScript, and cloud
                development. Love Teaching and tutoring in explaining complex
                concepts with plain words. An eye for details and crazy for
                asthetic in the design. Read my latest tech tutorials, project
                insights, and programming tips on web development, and software
                engineering best practices.
              </p>
            </div>
          </div>
        </div>
        {/* 技能图标 */}
        <div className='flex flex-col items-start gap-2 mt-16 mx-4 backdrop-blur-sm md:max-w-screen-md lg:max-w-screen-lg lg:px-16'>
          <Skills />
        </div>

        {/* 站点欢迎语 */}
        {/* <div className='mt-2 h-12 items-center text-center font-light shadow-text text-lg'>
          <span id='typed' />
        </div> */}

        {/* 首页导航大按钮 */}
        {/* {siteConfig('HEXO_HOME_NAV_BUTTONS', null, CONFIG) && (
          <NavButtonGroup {...props} />
        )} */}

        {/* 滚动按钮 */}
        <div
          onClick={scrollToWrapper}
          className='z-10 cursor-pointer w-full text-center py-4 text-3xl absolute bottom-10 text-white [text-shadow:0_0_0.1em_black,0_0_0.2em_black]'>
          <div className='opacity-70 animate-bounce text-xs'> 
            {siteConfig('HEXO_SHOW_START_READING', null, CONFIG) &&
              locale.COMMON.START_READING}
          </div>
          <i className='opacity-70 animate-bounce fas fa-angle-down' />
        </div>
      </div>

      <LazyImage
        priority
        id='header-cover'
        alt={siteInfo?.title}
        src={siteInfo?.pageCover}
        width={1920}
        height={1080}
        className={`header-cover w-full h-screen object-cover object-center ${siteConfig('HEXO_HOME_NAV_BACKGROUND_IMG_FIXED', null, CONFIG) ? 'fixed' : ''}`}
      />
    </header>
  )
}

export default Hero
