
import React, { useState, useEffect } from "react"; 
import API from "./api"; 
function Products() { 
  const [products, setProducts] = useState([]); 
  useEffect(() => { 
API.get("/products").then(res => { 
      setProducts(res.data); 
    }); 
  }, []); 
  return ( 
    <div> 
      <h2>Products</h2> 
      <table border="1"> 
        <thead> 
          <tr> 
            <th>Name</th> 
            <th>SKU</th> 
            <th>Category</th> 
            <th>Stock</th> 
          </tr> 
        </thead> 
        <tbody> 
          {products.map(p => ( 
            <tr key={p.id}> 
              <td>{p.name}</td> 
              <td>{p.sku}</td> 
              <td>{p.category}</td> 
              <td>{p.stock}</td> 
            </tr> 
          ))} 
        </tbody> 
      </table> 
    </div> 
  ); 
} 
export default Products;