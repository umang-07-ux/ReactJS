const packageInfo = {
    // Project ka naam
    name: "01basicreact",

    // Project ka current version
    version: "0.1.0",

    // Project accidentally npm par publish nahi hoga
    private: true,

    // Project mein use hone wali external libraries
    dependencies: {

        // React application banane ke liye
        react: "^19.3.1",

        // React ko browser DOM mein render karne ke liye
        "react-dom": "^19.3.1",

        // Project start, build aur test karne ke tools
        "react-scripts": "5.0.1",

        // Website ki performance measure karne ke liye
        "web-vitals": "^2.1.4"
    },

    // Project ke predefined commands
    scripts: {

        // Development server start karta hai
        // Command: npm start
        start: "react-scripts start",

        // Production-ready build create karta hai
        // Command: npm run build
        build: "react-scripts build",

        // Test cases run karta hai
        // Command: npm test
        test: "react-scripts test",

        // Hidden configurations expose karta hai
        eject: "react-scripts eject"
    }
};

// Object ko console mein print karna
console.log(packageInfo);