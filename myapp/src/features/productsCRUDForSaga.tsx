import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type RootState, type AppDispatch } from "../store/store";
import {
  fetchProducts,
  addProduct,
  deleteProduct,
  updateProduct,
} from "../store/slices/productSliceForSaga";

const ProductListSaga: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { ids, entities, loading, error, successMsg } = useSelector(
    (state: RootState) => state.products
  );

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSubmit = () => {
    if (!name || !price) return;
    if (editingId) {
      dispatch(updateProduct({ id: editingId, name, price: Number(price) }));
      setEditingId(null);
    } else {
      dispatch(addProduct({ name, price: Number(price) }));
    }

    setName("");
    setPrice("");
  };

  const handleEdit = (id: number) => {
    const product = entities[id];
    if (product) {
      setName(product.name);
      setPrice(String(product.price));
      setEditingId(id);
    }
  };

  const handleDelete = (id: number) => {
    dispatch(deleteProduct(id));
  };

  // if (loading) return <p>Loading...</p>;
  if (error) return <p className="">{error}</p>;

  return (
    <div className="p-4">
      <p className="text-xl font-bold mb-4">Saga CRUD</p>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-2 py-1"
        />
        <input
          type="number"
          placeholder="Giá"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border px-2 py-1"
        />
        <button onClick={handleSubmit} className="border px-3 py-1">
          {editingId ? "Update" : "Add"}
        </button>
        {editingId && (
          <button
            onClick={() => {
              setEditingId(null);
              setName("");
              setPrice("");
            }}
            className="border px-3 py-1"
          >
            Cancel
          </button>
        )}
      </div>

        {successMsg && <p className="text-green-600">{successMsg}</p>}

      <ul className="grid grid-cols-3 gap-4">
        {ids.map((id) => {
          const product = entities[id]!;
          return (
            <li key={product.id} className="p-3 border border-gray-400">
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p>{product.price} $</p>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  className="px-2 py-1 border"
                  onClick={() => handleEdit(product.id)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 border"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProductListSaga;
