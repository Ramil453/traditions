'use client'

import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function QuestionForm() {
	const form = useRef(null)
	const [errors, setErrors] = useState({})
	const [windowActive, setWindowActive] = useState(true)

	const handleWindowActive = () => {
		setWindowActive(windowActive => !windowActive)
	}

	const validateForm = () => {
		const formData = new FormData(form.current)
		const newErrors = {}

		// Валидация имени
		const name = formData.get('name')
		if (!name || name.trim() === '') {
			newErrors.name = 'Введите имя'
		} else if (name.length < 2) {
			newErrors.name = 'Имя должно содержать минимум 2 символа'
		}

		// Валидация телефона
		const phone = formData.get('phone')
		const phoneRegex =
			/^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/
		if (!phone || phone.trim() === '') {
			newErrors.phone = 'Введите номер телефона'
		} else if (!phoneRegex.test(phone)) {
			newErrors.phone = 'Введите корректный номер телефона'
		}

		// Валидация email
		const email = formData.get('email')
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		if (!email || email.trim() === '') {
			newErrors.email = 'Введите email'
		} else if (!emailRegex.test(email)) {
			newErrors.email = 'Введите корректный email'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const sendEmail = e => {
		e.preventDefault()
		if (validateForm()) {
			emailjs
				.sendForm('service_tsswn5e', 'template_7kdi7ig', form.current, {
					publicKey: 'exhXp-fYMs2_PXJDK',
				})
				.then(
					() => {
						handleWindowActive()
					},
					error => {
						console.log('FAILED...', error.text)
					},
				)
		}
	}

	return (
		<>
			<div
				className='form-success__bg'
				style={{ display: windowActive ? 'none' : 'flex' }}
			>
				<div
					className='form-success__window'
					style={{ display: windowActive ? 'none' : 'block' }}
				>
					<div className='form-success__window-header'>
						<p onClick={handleWindowActive}>&times;</p>
					</div>
					<div className='form-success__window-text'>
						<p>Спасибо за заказ!</p>
						<p>Скоро мы свяжемся с вами</p>
					</div>
				</div>
			</div>
			<div className='container'>
				<form className='form' id='questions' ref={form} onSubmit={sendEmail}>
					<div className='form-side'>
						<h4 className='form-title'>
							Хотите сделать заказ? Напишите нам и мы свяжемся с вами
						</h4>
						<p className='form-description'>
							Отправьте заявку через сайт, мы вам перезвоним
						</p>
					</div>
					<div className='form-side'>
						<div className='input-wrapper'>
							<input type='text' placeholder='Имя' name='name' />
							{errors.name && <span className='error'>{errors.name}</span>}
						</div>

						<div className='input-wrapper'>
							<input type='tel' placeholder='Телефон' name='phone' />
							{errors.phone && <span className='error'>{errors.phone}</span>}
						</div>

						<div className='input-wrapper'>
							<input type='email' placeholder='Почта' name='email' />
							{errors.email && <span className='error'>{errors.email}</span>}
						</div>

						<input
							type='text'
							placeholder='Товары которые хотите заказать'
							name='message'
						/>

						<button type='submit' className='submit--btn'>
							Отправить
						</button>
					</div>
				</form>
			</div>
		</>
	)
}
