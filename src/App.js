import logo from './logo.svg';
import './App.css';
import BookList from './BookList';
import BookList2 from './BookList2';
import BookList3 from './BookList3';
import UseStateData from './UseState/UseStateData';
import UseStateData01 from './UseState/UseStateData01';
import UseState02 from './UseState/UseState02';
import UseStateArrayOfObjects from './UseState/UseStateArrayOfObjects';
import UseEffectData from './UseEffect/UseEffectData';
import UseEffectGitHubUserData from './UseEffect/UseEffectGitHubUserData';
import ControlInputForm from './Forms/ControlInputForm';
import MultiInputForm from './Forms/MultiInputForm';
import UseRefDemo from './UseRefHook/UseRefDemo';
import PropDrillingDemo from './PropDrilling/PropDrillingDemo';
import UseContextDemo from './PropDrilling/UseContextDemo';
import ReducerCounter from './Reducer/ReducerCounter';
import { BrowserRouter, Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import About from './Routing/About';
import Home from './Routing/Home';
import Main from './Routing/Main';
import Products from './Routing/Products';
import { SingleProduct } from './Routing/SingleProduct';
import AllProducts from './ShoppingCart/AllProducts';
import { useState } from 'react';
import Cart from './ShoppingCart/Cart';
function App() {
  var [cart,setCart]=useState([])
  return (
  //   <div className="App">
  //     <header className="App-header">
  //       <img src={logo} className="App-logo" alt="logo" />
  //       <p>
  //         Edit <code>src/App.js</code> and save to reload.
  //       </p>
  //       <a
  //         className="App-link"
  //         href="https://reactjs.org"
  //         target="_blank"
  //         rel="noopener noreferrer"
  //       >
  //         Learn React
  //       </a>
  //     </header>
  //   </div>
  <div>
    {/* <BrowserRouter>
    <Routes> */}
      {/* <Route path='/' element={<h1>This is Main Component</h1>}></Route>
      <Route path='/home' element={<h1>This is Home Component</h1>}></Route>
      <Route path='/about' element={<h1>This is about Component</h1>} ></Route> */}
      {/* <Route path='/' element={<Main/>}>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/product' element={<Products></Products>}></Route>
        <Route path='/product/:productId' element={<SingleProduct></SingleProduct>}></Route>
        <Route path='/allproducts' element={<AllProducts cart={cart} setCart={setCart}></AllProducts>}></Route>
        <Route path='/cart' element={<Cart cart={cart} setCart={setCart}></Cart>}></Route>
      </Route>
    </Routes>
    </BrowserRouter> */}
    {/* <h1>Hello World</h1>
    <h3>Welcome to react class</h3>
    <Greet/> */}
{/* <Greeting/>
<Greeting2/> */}
{/* <BookList></BookList> */}
{/* <BookList2></BookList2> */}
{/* <BookList3></BookList3> */}
{/* <UseStateData></UseStateData> */}
{/* <UseStateData01></UseStateData01> */}
{/* <UseState02></UseState02> */}
{/* <UseStateArrayOfObjects></UseStateArrayOfObjects> */}
{/* <UseEffectData></UseEffectData> */}
{/* <UseEffectGitHubUserData></UseEffectGitHubUserData> */}
{/* <ControlInputForm></ControlInputForm> */}
{/* <MultiInputForm></MultiInputForm> */}
{/* <UseRefDemo></UseRefDemo> */}
<PropDrillingDemo></PropDrillingDemo>
{/* <UseContextDemo></UseContextDemo> */}
{/* <ReducerCounter></ReducerCounter> */}
  </div>
  );
}

function Greet()
{
  return (<div><h3>Good morning.This is greet function</h3></div>)
}
//Anonymous function
var Greeting=function()
{
  return(<div><h3>Anonymous function</h3></div>)
}


var Greeting2=()=>{
  return (<div style={{color:'red',backgroundColor:'lightgray'}}><h3>Arrow function</h3></div>)
}
export default App;
