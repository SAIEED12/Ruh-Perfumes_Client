"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const LIGHT_BAR = "#D9C3A5";
const DARK_BAR = "#8A5F14";

export function OrdersByMonthChart({ data }) {
  const rows = Array.isArray(data) ? data : [];
  const splitAt = Math.floor(rows.length / 2);

  return (
    <section
      aria-label="Orders by month"
      className="sheet w-full overflow-hidden p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl text-navy">Orders by month</h3>
          <p className="mt-1 text-xs text-fog">Last {rows.length} months · darker bars are recent</p>
        </div>
        <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-teal uppercase">
          Volume
        </span>
      </div>

      <div className="mt-5 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            margin={{ top: 24, right: 8, left: -20, bottom: 0 }}
            barCategoryGap="28%"
          >
            <CartesianGrid vertical={false} stroke="#E5DBD0" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={{ stroke: "#E5DBD0" }}
              tick={{ fill: "#6B5B4E", fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#6B5B4E", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "#F5EDE1" }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #E5DBD0",
                fontSize: 12,
                color: "#1A1714",
              }}
              formatter={(value) => [`${value} orders`, "Volume"]}
            />
            <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
              {rows.map((row, index) => (
                <Cell
                  key={row.key ?? row.month}
                  fill={index < splitAt ? LIGHT_BAR : DARK_BAR}
                />
              ))}
              <LabelList
                dataKey="orders"
                position="top"
                fill="#1A1714"
                fontSize={11}
                fontWeight={600}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
