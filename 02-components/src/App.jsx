import Card from './components/Card.jsx'
import Navbar from './components/Navbar.jsx'

const App = () => {
  return (
    <>
      <div>
        <Navbar />
        <Navbar />
        <Card />
        <Card />
      </div>
    </>
  )
}

export default App

// Ab humlog sara content App.jsx me nhi likhenge. Humlog alag alag components banayenge aur unko App.jsx me import karenge.
// Components ka matlab har ek chote part of UI ko alag alag file me rakhna. Jaise ki agar humlog ek website bana rahe hai to usme header, footer, sidebar, main content, etc alag alag components honge. Har ek component ka apna alag file hoga aur unko App.jsx me import karke use karenge. 
// Isse puri website rerender nhi hogi aur jo component change hoga wo hi rerender hoga. Isse performance improve hoti hai.
// Yaha humlog 'Card' component ko call kar rahe hai aur uska return value ko 'h2' tag me render kar rahe hai at line 10.
// As Card and Navbar are functional components, we use them multiple times in the App.jsx file.