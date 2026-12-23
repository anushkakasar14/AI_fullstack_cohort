import React from 'react';
import ReactDOM from 'react-dom/client';

// importing css file in index.js file
import './index.css';

// JS code s
let name = "Anushka";
let age = 22;
let date = new Date();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    // fragment in react
  <React.StrictMode>

     {/* JSX Code: Javascript Xml or Extension of JS  
     we can write html css js code together in single file 
     rule*0.
     */}
    <h1>Welcome To Modern JSX Code</h1>
    <div className="box1" style={{height: 300,width:300, backgroundColor: 'lightblue'}}></div>



        {/* JS Code */}
    <h1>Welcome Dear {name} You are {age} years old.</h1>



<hr/>
    {/* media & assets 
        public folder-application has bydefault access of all public files */}

    <img src="logo192.png" alt="image2" width={200} height={200} />

    <img src="logo512.png" alt="image1" width={200} height={200} />

    
    
  </React.StrictMode>
);


