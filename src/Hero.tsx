
import './css/Hero.css';
import heroProfile from './assets/hero_profile.webp';
import { useEffect, useState } from 'react';

interface HeroProps {
    loaderFinished: boolean;
}


const Hero = ({ loaderFinished }: HeroProps) => {
    function goToWork() {
        const workSection = document.getElementById('work-section');
        if (workSection) {
            workSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const [ showHeroText, setHeroText] = useState(false); 

    useEffect(() => {
        if (loaderFinished) {
            setHeroText(true);
        }
    }, [loaderFinished]);

    return (
        <>
            <section id="hero-section" className='section hero-section' data-scroll-section>
                <div className='hero-col'>
                    <div className='hero-text-wrap'>
                        <h1 className={`hero hero-h1 ${showHeroText ? 'typewriter' : 'hidden'}`}>Hi, my name is Edgaras </h1>
                        <p className='hero-desc'>And I do</p>
                        <p className={`hero-p1 ${showHeroText ? 'fade-in-up' : 'hidden'}`} style={{ animationDelay: '3s' }}>Web Development</p>
                        <p className={`hero-p1 ${showHeroText ? 'fade-in-up' : 'hidden'}`} style={{ animationDelay: '3.5s' }}>Design</p>
                    </div>
                </div>
                <div className='hero-col2'>
                    <div className='hero-text-wrap2'>
                        <h1 className="hero hero-h1 invisible-spacer">Hi, my name is Edgaras</h1>
                        <p className='hero-desc invisible-spacer'>And I do</p>
                        <p className={`hero-p1 ${showHeroText ? 'fade-in-up' : 'hidden'}`} style={{ animationDelay: '4s' }}>Maintenance
                            
                        </p>
                        <p className={`hero-p1 ${showHeroText ? 'fade-in-up' : 'hidden'}`} style={{ animationDelay: '4.5s' }}>consulting</p>
                    </div>
                </div>
                <div className='hero-profile-wrap'>
                    <img className='hero-profile comeInUp' src={heroProfile}/>
                </div>
                <div className='hero-action-wrap'>
                    <button className='hero-btn' onClick={goToWork}>
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 512 512"
                            className="hero-icon"
                        >
                            <circle className="cls-1" cx="256" cy="256" r="246"/>
                            <line className="cls-1" x1="256" x2="256" y1="159.74" y2="341.57"/>
                            <polyline className="cls-1" points="202.52 288.09 256 341.56 309.48 288.09"/>
                        </svg>
                    </button>
                    <p className='hero-btn-desc'>My Work</p>
                </div>
            </section>
           
        </>
    )
}

export default Hero;
