
const App = () => {

  function inputChanging(val) {
    console.log(val);
    
  }

  function btnClicked() {
    console.log("Button has been Clicked");
    
  }

  return (
    <div>
      <input 
        onChange={function(elem) {
          inputChanging(elem.target.value)
        }}
        type="text" 
        placeholder="Enter Name"
      />

      <button onClick={function () {
        btnClicked();
      }}>
        Click Here
      </button>
    </div>
  )
}

export default App


// Yaha pe humne function calling ko samjha ki kaise function call hota hai inside 'div' kyuki agar hum bahar wala function direct call kar dete 
// hai toh woh automatically chal jayega bina changing ke isi liye outerfunction ko hum ek function bana kar hi call karte hai uske andar. 