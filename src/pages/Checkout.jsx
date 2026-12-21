import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import PageTitle from '../components/shared/PageTitle.jsx'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'
import { createOrder } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../styles/shop.css'

function Checkout () {
    return(
        <>
        </>
    )
}

export default Checkout