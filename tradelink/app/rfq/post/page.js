"use client";

import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function RFQPost() {
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [destination, setDestination] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from("rfqs").insert([{ product, quantity, destination }]);
    setSubmitted(true);
  };

  if (submitted) return <div>RFQ Submitted!</div>;

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Product Name" value={product} onChange={e => setProduct(e.target.value)} />
      <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />
      <input placeholder="Destination" value={destination} onChange={e => setDestination(e.target.value)} />
      <button type="submit">Submit RFQ</button>
    </form>
  );
}