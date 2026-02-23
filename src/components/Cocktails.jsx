import React from 'react'
import { cocktailLists, mockTailLists } from '../constants'
const Cocktails = () => {
    return (


        <section id='cocktails' className='noisy'>
            <h2 className='popular text-[7vh] lg:ml-20 relative top-10 font-[ModernNegra] flex items-center justify-center'>Most Popular</h2>
            <img src="/images/cocktail-left-leaf.png" id="c-left-leaf" />
            <img src="/images/cocktail-right-leaf.png" id="c-right-leaf" />
            <div className="list ">
            <div className="popular">
                    <ul className='md:px-20'>
                        {cocktailLists.map(({ name, country, detail, price }) => (
                            <li key={name} className="flex justify-between items-center py-2 md:py-3 ">
                                <div className="md:me-28">
                                    <h3>{name}</h3>
                                    <p>{country} | {detail}</p>
                                </div>
                                <span>- {price}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* <div className="loved">
                    <ul className='md:px-20 '>
                        {mockTailLists.map(({ name, country, detail, price }) => (
                            <li key={name} className="flex justify-between items-center py-2 md:py-3 ">
                                <div className="">
                                    <h3>{name}</h3>
                                    <p>{country} | {detail}</p>
                                </div>
                                <span>- {price}</span>
                            </li>
                        ))}
                    </ul>
                </div> */}
            </div>
        </section>
    )
}

export default Cocktails