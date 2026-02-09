import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'

const UserList = () => {
    const [user, setUser] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                setUser(res.data)
                setLoading(false)
            })
            .catch((err)=>{
                console.error(err)
                setError('데이터를 가져오지 못했습니다.')
                setLoading(false)
            })
    }, [])

    const filteredUsers = useMemo(() => {
        return user.filter((u) => 
            u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [user, searchTerm])

    if(loading) return <p>로딩중...</p>
    if(error) return <p>{error}</p>

    return (
        <div>
            <h2>사용자 목록</h2>
            
            <input 
                type="text" 
                placeholder="이름을 검색하세요" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <ul>
                {filteredUsers.map((u)=>(
                    <li key={u.id}>
                        {u.name} 
                        {u.email}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default UserList