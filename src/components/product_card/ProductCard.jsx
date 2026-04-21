import Image from 'next/image'
import Link from 'next/link'

export default function ProductCard({ image, alt, title, href }) {
	return (
		<div className='product-card'>
			<Link href={href}>
				<Image src={image} alt={alt} width={315} height={210} className='product-card__image'/>
				<h3 className='product-title'>{title}</h3>
			</Link>
		</div>
	)
}
