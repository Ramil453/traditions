import Link from 'next/link'

export default function ProductCard({
	product,
	mainProductTitle,
	moreInfo,
	moreInfo2,
	heightValue,
	temp,
}) {
	return (
		<div className='more-info-product__card'>
			<div
				className='more-info-product__footer'
				style={{ height: heightValue ? heightValue : '218px' }}
			>
				<div>
					<h2 className='more-info-product__title'>
						{mainProductTitle}
						{product.title}
					</h2>
				</div>

				<div>
					{product.measurement && (
						<p className='more-info-product__information'>
							Ед. изм: <span className='green-text'>{product.measurement}</span>
						</p>
					)}

					{product.count && (
						<p className='more-info-product__information'>
							Кол-во в упаковке:
							<span className='green-text'>{product.count}</span>
						</p>
					)}
					{product.pack && (
						<p className='more-info-product__information'>
							Вид упаковки:
							<span className='green-text'>{product.pack}</span>
						</p>
					)}
					{product.weight && (
						<p className='more-info-product__information'>
							Вес ед. в кг:
							<span className='green-text'>{product.weight}</span>
						</p>
					)}
					{product.volume && (
						<p className='more-info-product__information'>
							Объем:
							<span className='green-text'>{product.volume}</span>
						</p>
					)}
					{moreInfo && (
						<p className='more-info-product__information'>
							{moreInfo}
							<span className='green-text'>{product.size}</span>
						</p>
					)}
					{moreInfo2 && (
						<p className='more-info-product__information'>
							{moreInfo2}
							<span className='green-text'>{product.date}</span>
						</p>
					)}
					{temp && (
						<p className='more-info-product__information'>
							Термическое состояние:
							<span className='green-text'>{temp}</span>
						</p>
					)}

					<Link href='#questions'>
						<button className='buy-btn'>Заказать</button>
					</Link>
				</div>
			</div>
		</div>
	)
}
