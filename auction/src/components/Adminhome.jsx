import React from "react";
import adm from '../assets/adm.png'

export default function Adminhome() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Admin Dashboard</h1>
      <img src={adm} alt="" style={{marginLeft:"400px"}}/>
      
    </div>
  );
}
