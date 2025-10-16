import { useState, useEffect } from 'react';
import { useBinanceStream } from './hooks/useBinanceStream';
import { PriceChart } from './components/price-chart';

export default function App() {
  const [symbol, setSymbol] = useState('BTCUSDT');
  const { price, error } = useBinanceStream(symbol);
  const [data, setData] = useState<{ time: string; price: number }[]>([]);

  useEffect(() => {
    if (!price) return;
    setData((d) => [
      ...d.slice(-30),
      { time: new Date().toLocaleTimeString(), price },
    ]);
  }, [price]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Real-Time Crypto Dashboard</h1>

      <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
        <option value="BTCUSDT">BTC/USDT</option>
        <option value="ETHUSDT">ETH/USDT</option>
        <option value="BNBUSDT">BNB/USDT</option>
      </select>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <PriceChart data={data} />

      <h2>
        {symbol}: {price ? `$${price.toFixed(2)}` : 'Loading...'}
      </h2>
    </div>
  );
}
