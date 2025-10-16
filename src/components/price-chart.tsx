import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

type Props = { data: { time: string; price: number }[] };

export function PriceChart({ data }: Props) {
  return (
    <ResponsiveContainer width={1200} height={400}>
      <LineChart data={data}>
        <XAxis dataKey="time" />
        <YAxis domain={['auto', 'auto']} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="price"
          stroke="#0A7AFF"
          dot={false}
          isAnimationActive={false}
          animateNewValues={true}
          
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
