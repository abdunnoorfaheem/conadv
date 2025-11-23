import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";



const ProductList = () => {
    let [data, setData] = useState([])
    const { addToCart } = useCart();

    useEffect(() => {
        async function viewData() {
            let allData = await axios.get("https://dummyjson.com/products");
            setData(allData.data.products)
        }

        viewData();
    }, [])

    return (
        <div className="max-w-[1320px] m-auto">
            <h2 className="text-5xl font-bold  text-center py-3">Products of All Data</h2>
           <div className="flex flex-wrap justify-between ">
             {data.map((p) => (
                <div key={p.id} className="mb-5 bg-amber-50 shadow-2xl w-[23%] text-center rounded-3xl py-5">

                    <div>
                        <img src={p.thumbnail} alt="" />
                        <h3 className="text-[23px] font-semibold ">{p.title}</h3>
                        <p className="py-3">Price : ${p.price.toFixed(2)}</p>
                    </div>


                    <button
                        onClick={() => addToCart(p)}
                        className="bg-gray-200 px-8 py-2 rounded-2xl font-medium"
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
           </div>
        </div>
    );
};

export default ProductList;
