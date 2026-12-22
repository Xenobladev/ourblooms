import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import PageTitle from '../components/shared/PageTitle.jsx'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'
import { createOrder } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../styles/shop.css'

export default function Checkout() {
  const { user } = useAuth()
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState({
    name: user?.user_metadata?.full_name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (cartItems.length === 0) return <Navigate to="/cart" replace />

  function handleChange(event) {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!customer.name.trim()) return setError('Please enter your full name.')
    if (!customer.email.trim()) return setError('Please enter your email address.')
    if (!customer.email.includes('@')) return setError('Please enter an email address that contains @.')
    if (!customer.phone.trim()) return setError('Please enter your phone number.')
    if (customer.phone.replace(/\D/g, '').length < 10) return setError('Please enter a phone number with at least 10 digits.')
    if (!customer.address.trim()) return setError('Please enter your delivery address.')

    setSubmitting(true)
    let data
    let orderError
    try {
      ({ data, error: orderError } = await createOrder(customer, cartItems, cartTotal))
    } catch {
      orderError = new Error('Order request failed')
    } finally {
      setSubmitting(false)
    }

    if (orderError || !data) {
      setError('We could not place your order. Please try again.')
      return
    }

    clearCart()
    navigate(`/order-confirmation/${data.id}`)
}