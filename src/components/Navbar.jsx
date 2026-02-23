import React from 'react'
import { navLinks } from '../constants'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Navbar = () => {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger : {
                trigger : 'nav',
                start : 'bottom top'
            }
        });
        navTween.fromTo('nav', {
            backgroundColor : 'transparent'}, {
                backgroundColor : '#00000050',
                backgroundFilter : 'blur(10px)',
                duration : 1,
                ease : 'power1.inOut'

            
        })
    })
  return (
    <nav>
        <div className='px-14 mt-2.5'>
            <a href="#home" className='flex items-center gap-2 '>
                <img src="/images/logo.png" alt="" />
                <p>Velet Pour</p>
            </a>
            <ul className='text-white  md:gap-14 relative right-[3%] '>
            {navLinks.map((link) => (
                <li key={link.id}>
                    <a href={`${link.id}`}>{link.title}</a>
                </li>
           ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar