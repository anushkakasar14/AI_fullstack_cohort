// component 

// functional component(stateless component)
import React from 'react';

// component name should start with capital letter
// componenet 
const App=()=>{
    // every functional component should return JSX(UI)
    return(
        <>
        <h1>Welcome to stateless Functional Component</h1>
        </>
    )
}



// import and export
// each and every JS file is a module and each module we need to export 
// for reusability 


// default export: only one default export is allowed in a module 
export default App;


// named export:multiple named exports are allowed in a module and we need to import it with the same name in other modules
// export { App };


