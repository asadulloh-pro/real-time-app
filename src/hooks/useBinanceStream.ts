// hooks/useBinanceStream.ts
import { useEffect, useState, useRef } from 'react';

export function useBinanceStream(symbol: string) {
  const [price, setPrice] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!symbol) return;

    const url = `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@trade`;
    ws.current = new WebSocket(url);

    ws.current.onmessage = (e) => {
      const data = JSON.parse(e.data);
      console.log(data)
      setPrice(parseFloat(data.p)); 
    };

    ws.current.onerror = () => setError('WebSocket error');
    ws.current.onclose = () => console.log('Socket closed');

    return () => ws.current?.close();
  }, [symbol]);

  return { price, error };
}
