// import './App.css'
// import { Counter } from './features/counter'
// import ProductList from './features/productsCRUD'

// function App() {

//   return (
//     <div>
//       <Counter/>
//       <ProductList/>
//     </div>
//   )
// }

// export default App

import './App.css'
import ProductListSaga from './features/productsCRUDForSaga'

function App() {

  return (
    <div>
      <ProductListSaga/>
    </div>
  )
}

export default App
