import Image from "next/image"

export default function WhyChoiseCard({ image, title, description }) {
  return (
		<div className='whychoise-card'>
			<Image src={image} alt='Icon' width={90} height={90} />
			<h3 className='whychoise-card__title'>{title}</h3>
			<p className='whychoise-card__description'>{description}</p>
		</div>
	)
}
