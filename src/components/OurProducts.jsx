import ProductCard from './product_card/ProductCard'

export default function OurProducts() {
  return (
		<section className='our-products' id='catalog'>
			<div className='container'>
				<h2 className='section-title'>Наша продукция</h2>
				<p className='our-products__description'>
					У нас вы найдете широкий выбор свежих фермерских продуктов от
					проверенных местных производителей и вкуснейшие домашние
					полуфабрикаты, приготовленные с душой на собственной кухне
				</p>
				<div className='product-cards__wrapper'>
					<ProductCard
						image='/images/cheese.svg'
						alt='Cheese image'
						title='Сыры'
						href='/cheese'
					/>
					<ProductCard
						image='/images/semi-finished.svg'
						alt='Semi-finished image'
						title='Полуфабрикаты'
						href='/semi_finished'
					/>
					<ProductCard
						image='/images/sausage.svg'
						alt='Sausage image'
						title='Колбасные изделия'
						href='/sausages'
					/>
					<ProductCard
						image='/images/butter.svg'
						alt='Butter image'
						title='Масло'
						href='/butter'
					/>
					<ProductCard
						image='/images/preserves.svg'
						alt='Preserves image'
						title='Консервация'
						href='/preserves'
					/>
					<ProductCard
						image='/images/mixtures.svg'
						alt='Mixtures image'
						title='Сухие смеси'
						href='/mixtures'
					/>
					<ProductCard
						image='/images/meat.svg'
						alt='Meat image'
						title='Мясо'
						href='/meat'
					/>
					<ProductCard
						image='/images/milk.svg'
						alt='Milk image'
						title='Молоко'
						href='/milk'
					/>
				</div>
			</div>
		</section>
	)
}
