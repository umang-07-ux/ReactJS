import Button from './components/button/Button'
import Header from './components/header/Header'
const App = () => {
  return (
    <div>
      <Header />
      <Button />
    </div>
    
  )
}

export default App


// As 'index.css' is the global css so writing all the code in this file can be hectic.
// And also if we write classname same then the css we write in global index.css will going to make same changes for both.
/* Toh hum logo ne har ek feature ke liye alag folder banaya 'components' folder mei and phir usme hi css likhi sab ki alag alag and phir 
   import kiya respective css ko unki respective jsx file mei. */