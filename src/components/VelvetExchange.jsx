import { useState, useEffect, useRef, useCallback } from "react";

export default function VelvetExchange() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);

  return (
    <div>
      <h1>Velvet Exchange - Clothing Marketplace</h1>
      <p>Loading component...</p>
    </div>
  );
}
