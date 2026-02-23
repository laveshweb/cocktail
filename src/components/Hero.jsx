import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import React, { useRef } from 'react'
import { useMediaQuery } from 'react-responsive'

const Hero = () => {
    
    
    const videoRef = useRef()
    const isMobile = useMediaQuery({maxWidth : 767})

    
    useGSAP(() => {
        const heroSplit = new SplitText('.title', {
            type : 'chars , words'
        });
        const ParagraphSplit = new SplitText('.subtitle', {
            type : 'lines'
        });
        heroSplit.chars.forEach((char)=> char.classList.add('text-gradient'))
        gsap.from(heroSplit.chars, {
            yPercent : 100,
            duration : 1.8,
            ease : 'expo.out',
            stagger : 0.06
        })
        gsap.from(ParagraphSplit.lines, {
            opacity : 0,
            yPercent : 100,
            duration : 1.8,
            ease : 'expo.out',
            stagger : 0.06,
            delay : 1,
        })
        gsap.timeline({
            ScrollTrigger : {
                trigger : "#hero",
                start : 'top top',
                end : 'bottom top',
                scrub : true,
            }
        }).to('.right-leaf' , {y : 200}, 0).to('.left-leaf', {y : -200}, 0)
        const startValue = isMobile ? 'top 50%' : 'center 60%';
        const endValue =  isMobile ? '120% top' : 'bottom top'

        const tl = gsap.timeline({
            scrollTrigger : {
                trigger : "video",
                start : startValue,
                end : endValue,
                scrub : true,
                pin : true,
            },
        });
	
		videoRef.current.onloadedmetadata = () => {
            tl.to(videoRef.current, {
               currentTime: videoRef.current.duration,
            });
           };
    }, [])
  return (
    <>
    <section id='hero' className='nosiy'>
        <h1 className='title'>MOJITO</h1>
        <img src="/images/hero-left-leaf.png" alt="left-leaf" className='left-leaf' />
        <img src="/images/hero-right-leaf.png" alt="left-right" className='right-leaf' />
        <div className="body">
            <div className="content">
                <div className='justify-center items-center hidden md:block relative lg:left-[4%]   sm:mt-20 lg:mt-0'>
                    <p>Cool.Crisp.Classic</p>
                    <p className='subtitle'>Sip the Spirit <br/> of summer</p>
                </div>
                <div className="view-cocktails flex justify-between items-center flex-col ">
                    <p className="subtitle relative lg:right-[12%] ">
                    Every cocktail on our menu is a blend of premium ingredients,
				    creative flair, and timeless recipes — designed to delight your
				     senses.
                    </p>
                    <a href="#cocktails " className="subtitle relative right-[1.5%] lg:right-[12%]">View Cocktails</a>
                </div>
            </div>
        </div>
    </section>
    <div className="video absolute inset-0">
        <video ref={videoRef} src="/videos/input.mp4" muted playsInline preload='auto'></video>
    </div>
    </>
  )
}

export default Hero