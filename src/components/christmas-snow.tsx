import { Snowflake } from 'lucide-react';

export function ChristmasSnow() {
  return <div className="snowfall" aria-hidden="true">{Array.from({ length: 48 }, (_, index) => <span className="snow-particle" key={index}>{index % 4 === 0 ? <Snowflake /> : <i />}</span>)}</div>;
}
