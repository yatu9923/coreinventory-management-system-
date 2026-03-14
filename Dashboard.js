
import React, { useEffect, useState } from "react"; 
import API from "./api"; 
function Dashboard() { 
  const [products, setProducts] = useState([]); 
  useEffect(() => { 
API.get("/products").then(res => { 
      setProducts(res.data); 
    }); 
  }, []); 
  return ( 
    <div> 
      <h2>Dashboard KPI</h2> 
      <p>Total Products: {products.length}</p> 
    </div> 
  ); 
} 
export default Dashboard;