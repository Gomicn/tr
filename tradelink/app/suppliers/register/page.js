"use client";

import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function SupplierRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from("suppliers").insert([{ name, email, password }]);
    setSubmitted(true);
  };

  if (submitted) return <div>Registration Complete! <a href="/suppliers/login">Login</a></div>;

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Company Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} type="password" />
      <button type="submit">Register</button>
    </form>
  );
}