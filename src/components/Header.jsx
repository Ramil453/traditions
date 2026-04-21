import Image from "next/image"
import Link from "next/link"
import BurgerMenu from "./BurgerMenu"

export default function Header() {
  return (
		<div>
			<div className='container'>
				<header className='header'>
					<Link href='/'>
						<Image src='/images/logo.svg' width={77} height={77} alt='Logo' />
					</Link>
					<ul className='header-list'>
						<li className='header-list__item'>
							<Link href='/#about'>О нас</Link>
						</li>
						<li className='header-list__item'>
							<Link href='/#catalog'>Каталог продукции</Link>
						</li>
						<li className='header-list__item'>
							<Link href='#contact'>Контакты</Link>
						</li>
					</ul>
					<div className='header-phone__wrapper'>
						<Image
							src='/images/phone_icon.svg'
							width={25}
							height={25}
							alt='Phone Icon'
						/>
						<p className='phone'>+7 960 064 04 44</p>
					</div>
					<BurgerMenu />
				</header>
			</div>
		</div>
	)
}
