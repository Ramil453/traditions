import Image from "next/image"

export default function FooterDown() {
  return (
		<div className='container footer-down'>
			<Image src='/images/logo.svg' alt='logo' width={88} height={88} />
			<p>© 2026 Казанские традиции <br /> Все права защищены</p>
		</div>
	)
}
