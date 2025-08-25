// import React, { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { type RootState, type AppDispatch } from "../store/store";
// import { fetchProducts, deleteProduct, addProduct } from "../store/slices/productSlice";

// const ProductList: React.FC = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { ids, entities, loading, error } = useSelector((state: RootState) => state.products);

//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");

//   useEffect(() => {
//     dispatch(fetchProducts());
//   }, [dispatch]);

//   const handleAdd = () => {
//     if (!name || !price) return;
//     dispatch(addProduct({ name, price: Number(price) }));
//     setName("");
//     setPrice("");
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">Danh sách sản phẩm</h2>
//       {/* Form thêm sản phẩm */}
//       <div className="mb-4 flex gap-2">
//         <input
//           type="text"
//           placeholder="Tên sản phẩm"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border px-2 py-1"
//         />
//         <input
//           type="number"
//           placeholder="Giá"
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           className="border px-2 py-1"
//         />
//         <button onClick={handleAdd} className="border px-3 py-1 ">
//           Add
//         </button>
//       </div>
//       <ul className="grid grid-cols-3 gap-4">
//         {ids.map((id) => {
//           const product = entities[id]!;
//           return (
//             <li key={product.id} className="p-3 border border-gray-400">
//               <div>
//                 <h3 className="">{product.name}</h3>
//                 <p className="">{product.price} VND</p>
//               </div>
//               <div className="flex gap-2 mt-2">
//                 <button
//                   className=" py-1 "
//                   onClick={() => alert("Chỉnh sửa " + product.name)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   className=" py-1 "
//                   onClick={() => dispatch(deleteProduct(product.id))}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };

// export default ProductList;