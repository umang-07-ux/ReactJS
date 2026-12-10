// App.jsx is simply a child of main.jsx so anything which is getting exported from here is getting import by main.jsx

const App = () => {
  return (
    <>
      <div id="dad">
        <h1 id="child1">Heading</h1>
        <h3 id="child2">Lower</h3>
      </div>
      <div id="chacha">
        <h4 id="child3">Lower</h4>
      </div>
    </>
  )
}

export default App;


// "<></>" these are empty tags which are used to wrap multiple elements in a single parent element. It is also known as React Fragment. It is used to group a list of children without adding extra nodes to the DOM.
// 'npm create vite' is used to create a new Vite project. 
// Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects.
// We keep images, svgs, icons in "assests" folder. It is a good practice to keep all the assets in a separate folder.
// We keep static things like videos, images, fonts, etc in "public" folder. It is a good practice to keep all the static things in a separate folder.
// "rafc" is a shortcut to create a React functional component with an arrow function. It is used to create a new React component quickly.
// "eslint.config.js" ka main use hai set of rules ko define karna jo ki code ke quality aur consistency ko maintain karne me help karta hai. Jab different developers ek hi project par kaam karte hai to unka code style alag hota hai and merge karte samay bahut saare merge conflicts arise honge. ESLint ke rules ko follow karke hum ensure karte hai ki sabhi developers ka code ek hi style me ho aur code me errors aur bugs kam ho. ESLint ke rules ko customize karke hum apne project ke requirements ke hisab se set kar sakte hai.
// ".gitignore" ka main use hai un files aur folders ko ignore karna jo ki git ke version control me track nahi karna chahte. Jaise ki "node_modules" folder, "dist" folder, "build" folder, env, etc. 