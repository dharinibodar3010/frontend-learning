import React,{useState,useEffect} from 'react';
// useEffect is a hook that allows you to perform side effects in function components. It takes two arguments: a function that contains the side effect logic, and an optional array of dependencies that determine when the effect should run. If the dependencies change, the effect will re-run. If the array is empty, the effect will only run once after the initial render.

// useEffect is commonly used for tasks such as fetching data from an API, subscribing to events, or manipulating the DOM. It helps keep your component logic organized and ensures that side effects are handled correctly in a functional component.

// useEffect pass some dependencies to the array, it will only re-run the effect if those dependencies change. This can help optimize performance by preventing unnecessary re-renders and side effects. If you don't pass any dependencies, the effect will run after every render, which may not be desired in some cases.

// dependencies are ...

// no dependencies
// with dependencies
// pass state or props as dependencies

// syntax of useEffect:
// useEffect(() => {
//   // side effect logic here
// }, [dependencies]);

// without dependencies 

// function App() {

//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log('useEffect called');        
//     document.title = `Count: ${count}`;
//   }); // the effect will run after every render, because no dependencies are provided.


// with dependencies

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log('useEffect called');        
//     document.title = `Count: ${count}`;
//   }, [count]); // the effect will only run when the count state changes.

// pass state or props as dependencies

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('useEffect called');        
    document.title = `Count: ${count}`;
  }, [count]); // the effect will only run when the count state changes.

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App;