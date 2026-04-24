import { motion } from 'framer-motion';

interface Props {
  index: number;
  label: string;
  color?: string;
  cellWidth: number;   // width of each cell in px (including gap)
  offsetX?: number;    // base left offset
}

export function Pointer({ index, label, color = '#60a5fa', cellWidth, offsetX = 0 }: Props) {
  const x = offsetX + index * cellWidth + cellWidth / 2;

  return (
    <motion.div
      className="absolute flex flex-col items-center pointer-events-none"
      style={{ left: x, transform: 'translateX(-50%)' }}
      animate={{ left: x }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
    >
      {/* Arrow up */}
      <div
        className="w-0 h-0"
        style={{
          borderLeft: '6px solid transparent',
          borderRight: '6px solid transparent',
          borderBottom: `10px solid ${color}`,
        }}
      />
      <div
        className="px-1.5 py-0.5 rounded text-xs font-bold font-mono mt-0.5"
        style={{ backgroundColor: color, color: '#0f172a' }}
      >
        {label}
      </div>
    </motion.div>
  );
}
