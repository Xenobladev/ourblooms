import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/shared/PageTitle.jsx'
import { useAuth } from '../context/useAuth.js'
import { getOrdersForUser } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../styles/shop.css'

function Orders () {
    return(
        <>
        </>
    )
}

export default Orders