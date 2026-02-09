import React ,{useState, useEffect} from 'react'
import './App.css'
import UserList from './components/UserList'
import PostList from './components/PostList' 
import UserDetail from './components/UserDetail'
import DummyJson from './components/DummyJson'


const App = () => {
  return (
    <div>
      <DummyJson/>
      <UserDetail/>
      <PostList/>
      <UserList/>
     
    </div>
  )
}

export default App