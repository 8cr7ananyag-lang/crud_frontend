// import React from "react";

// const Products = () => {
//   return (
//     <div>
//         <h1> Products page</h1>
//     </div>
//   );
// };

// export default Products;

//inserted the code to fetch products from an API and display them.
// import { useEffect, useState } from "react";

// function Products() {
//   const [products, setProducts] = useState([]);
// const [datavar, setDatavar] = useState(0);
// console.log("datavar", datavar);
// useEffect(() => { console.log("inside useEffect",datavar);},);
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data))
//       .catch((err) => console.log(err));
//   }, []);
// const handleUpdateData = () => {
//   setDatavar((prevData)=>{
//     console.log("prevData", prevData); 
//     return prevData + 1;
//   });
// }
//   return (
//     <div>
//       <h1>Products Page</h1>
// <button onClick={handleUpdateData}>Update Data</button>
// {datavar}
//       {products.map((product) => (
//         <div
//           key={product.id}
//           style={{
//             border: "1px solid gray",
//             margin: "10px",
//             padding: "10px",
//           }}
//         >
//           <img
//             src={product.image}
//             alt={product.title}
//             width="100"
//           />

//           <h3>{product.title}</h3>

//           <p>₹ {product.price}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Products;

//inserted the update code in the middle of the file to demonstrate the useEffect hook and state updates. The code fetches products from an API and displays them, while also allowing the user to update a counter variable (`datavar`) to see how state changes trigger re-renders and useEffect calls.

// import { useEffect, useState } from "react";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [datavar, setDatavar] = useState(0);

//   console.log("datavar:", datavar);

//   // Runs only when datavar changes
//   useEffect(() => {
//     console.log("inside useEffect:", datavar);
//   }, [datavar]);

//   // Fetch products on component mount
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Products fetched:", data);
//         setProducts(data);
//       })
//       .catch((err) => console.log("Error:", err));
//   }, []);

//   const handleUpdateData = () => {
//     setDatavar((prevData) => {
//       console.log("prevData:", prevData);
//       return prevData + 1;
//     });
//   };

//   return (
//     <div>
//       <h1>Products Page</h1>

//       <button onClick={handleUpdateData}>Update Data</button>

//       <h2>Count: {datavar}</h2>

//       {products.length === 0 ? (
//         <p>Loading products...</p>
//       ) : (
//         products.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               border: "1px solid gray",
//               margin: "10px",
//               padding: "10px",
//             }}
//           >
//             <img
//               src={product.image}
//               alt={product.title}
//               width="100"
//             />

//             <h3>{product.title}</h3>

//             <p>₹ {product.price}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Products;

import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);

  // Fetch Products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Filter Products
  useEffect(() => {
    let result = products;

    // Search Filter
    if (search) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category Filter
    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    setFilteredProducts(result);
  }, [search, category, products]);

  // Add To Cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove From Cart
  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item, index) => index !== id
    );
    setCart(updatedCart);
  };

  // Categories
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  // Cart Total
  const total = cart.reduce(
    (acc, item) => acc + item.price,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛍 Products Store</h1>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "8px" }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Cart Section */}
      <div
        style={{
          border: "2px solid black",
          padding: "15px",
          marginBottom: "20px",
        }}
      >
        <h2>🛒 Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>No Items Added</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span>{item.title}</span>

                <div>
                  ₹ {item.price}

                  <button
                    onClick={() => removeFromCart(index)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <h3>Total: ₹ {total.toFixed(2)}</h3>
          </>
        )}
      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <h2>Loading Products...</h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "contain",
                }}
              />

              <h3>{product.title}</h3>

              <p>
                <strong>Category:</strong>{" "}
                {product.category}
              </p>

              <p>
                <strong>₹ {product.price}</strong>
              </p>

              <button
                onClick={() => addToCart(product)}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  cursor: "pointer",
                  borderRadius: "5px",
                }}
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;