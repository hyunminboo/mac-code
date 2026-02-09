import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'

const DummyJson = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        axios.get('https://dummyjson.com/products')
            .then((res) => {
                setProducts(res.data.products.slice(0, 10))
                setLoading(false)
            })
            .catch((e) => {
                setError('상품을 불러오지 못했습니다.')
                setLoading(false)
            })
    }, [])

    const filteredProducts = useMemo(() => {
        return products.filter((p) => 
            p.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [products, searchTerm])

    if (loading) return <p>로딩중...</p>
    if (error) return <p>{error}</p>

    return (
        <div>
            <h2>상품 목록</h2>
            <input 
                type="text" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                placeholder="검색어를 입력하세요"/>
            <ul>
                {filteredProducts.map((p) => (
                    <li key={p.id}>
                        <img src={p.thumbnail} alt={p.title} width="150" />
                        <p>가격: ${p.price}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default DummyJson