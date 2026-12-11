import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="parent">
      <div>
        <Card user="Umang" age={22} img="https://images.unsplash.com/photo-1769863467292-1e7ae332d802?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
        <Card user="Ujjwal" age={24} img="https://images.unsplash.com/photo-1792592112071-44c5fa5a9ccc?q=80&w=706&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/> 
      </div>
    </div>
  )
}

export default App


// Ab yaha pe humlog 'Card' component ko call kar rahe hai aur usme 'user', 'age' aur 'img' props pass kar rahe hai. Props ka matlab hota hai ki humlog ek component me data pass kar sakte hai. Jaise ki yaha pe humlog 'user', 'age' aur 'img' ko 'Card' component me pass kar rahe hai.
// Humlog ek hi function ka use kar kar multiple Cards bana pa rahe hai.
// Isko Props Drilling kehte hai.
// Yaha par 'Cards' mei humlog values ko send kar rahe hai.