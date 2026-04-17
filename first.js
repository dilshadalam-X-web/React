//=============================================================================================================================================//
const element = React.createElement("h1",{id:"first", className:"Barood",style:{backgroundColor:"blue",fontSize:"30px",color:"black"}},"Hello Coder Army");
const element2 = React.createElement("h2",{id:"first", className:"Barood_2",style:{backgroundColor:"black",fontSize:"30px",color:"white"}},"Kaise hain aap sab");
const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
const div1=React.createElement('div',{},[element,element2]);

// Reactroot.render(element);
// Reactroot.render(element2);
Reactroot.render(div1);

//========================We can write Code like HTML in React Using(JSX)    ==================

