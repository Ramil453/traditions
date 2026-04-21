'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function BreadCrumbs() {

  const pathName = usePathname()

    const segments = pathName.split('/').filter(Boolean)
		const lastSegment = segments[segments.length - 1]

    const titleMap = {
			cheese: 'Сыры',
			semi_finished: 'Полуфабрикаты',
			sausages: 'Колбасные изделия',
			butter: 'Масло',
			preserves: 'Консервация',
			meat: 'Мясо',
			mixtures: 'Сухие смеси',
			milk: 'Молоко'
		}

      const title = titleMap[lastSegment] || lastSegment
  
	return (
		<div className='breadcrumbs'>
			<div className='container'>
				<ul className='breadcrumbs__list'>
					<li className='breadcrumbs__item'>
						<Link href="/">Главная</Link>
					</li>
					<li className='breadcrumbs__item'>{title}</li>
				</ul>
			</div>
		</div>
	)
}
