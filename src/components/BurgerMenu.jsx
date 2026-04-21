'use client'
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function BurgerMenu() {

  const [active, setActive] = useState(false)

  const handleActive = () => {
    setActive(prev => !prev)
  }

  
  return (
		<>
			<div
				className='burger-menu__background'
				style={{ display: active ? 'block' : 'none' }}
			></div>
			<div className='burger-menu__wrapper'>
				<div className='burger-menu' onClick={handleActive}>
					<div className={`burger-menu__lines ${active ? 'active' : ''}`}>
						<span></span>
						<span></span>
						<span></span>
					</div>
				</div>
				<div
					className='burger-menu__content-banner'
					style={{ right: active ? '0' : '-300px' }}
				>
					<span className='cross' onClick={handleActive}>
						&times;
					</span>
					<Image src='/images/logo.svg' width={60} height={60} alt='Logo' />
					<ul className='burger-menu__list'>
						<li className='burger-menu__item'>
							<Link href='#about'>О нас</Link>
						</li>
						<li className='burger-menu__item'>
							<Link href='#catalog'>Каталог продукции</Link>
						</li>
						<li className='burger-menu__item'>
							<Link href='#contact'>Контакты</Link>
						</li>
						<li className='burger-menu__item phone'>
							+7 960 064 04 44
						</li>
					</ul>
				</div>
			</div>
		</>
	)
}
