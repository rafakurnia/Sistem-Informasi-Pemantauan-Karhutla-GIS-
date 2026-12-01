"use client";

import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import EmptyState from "@/components/feedback/EmptyState";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export default function StatistikHotspotCharts({ trendData = [], statusData = [] }) {
  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>Tren Hotspot &amp; Laporan Bulanan</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5">
          {trendData.length ? (
            <>
              <div
                aria-label="Grafik perbandingan hotspot dan laporan per bulan"
                className="h-72 min-w-0"
                role="img"
              >
                <ResponsiveContainer height="100%" width="100%">
                  <ComposedChart
                    data={trendData}
                    margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#e7ece8" vertical={false} />
                    <XAxis
                      axisLine={false}
                      dataKey="label"
                      tick={{ fill: "#64776f", fontSize: 12 }}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tick={{ fill: "#64776f", fontSize: 12 }}
                      tickLine={false}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="hotspot"
                      fill="#ef7045"
                      maxBarSize={34}
                      name="Titik hotspot"
                      radius={[3, 3, 0, 0]}
                    />
                    <Line
                      activeDot={{ r: 5 }}
                      dataKey="laporan"
                      name="Laporan kejadian"
                      stroke="#174a3a"
                      strokeWidth={2.5}
                      type="monotone"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <p className="m-0 mt-2 text-xs leading-5 text-[#64776f]">
                Batang menunjukkan jumlah titik hotspot simulasi; garis
                membandingkannya dengan laporan kejadian per bulan.
              </p>
            </>
          ) : (
            <EmptyState
              description="Tren akan tampil setelah data hotspot tersedia."
              title="Belum ada tren hotspot"
            />
          )}
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>Proporsi Status Penanganan Laporan</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3 p-4 sm:p-5">
          {statusData.length ? (
            <>
              <div
                aria-label="Grafik proporsi status penanganan laporan"
                className="h-56 w-full min-w-0"
                role="img"
              >
                <ResponsiveContainer height="100%" width="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="jumlah"
                      innerRadius={56}
                      nameKey="label"
                      outerRadius={88}
                      paddingAngle={2}
                    >
                      {statusData.map((item, index) => (
                        <Cell
                          fill={item.warna}
                          key={`${item.label}-${index}`}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="m-0 flex w-full flex-wrap justify-center gap-x-5 gap-y-2 p-0 text-xs text-[#40574d]">
                {statusData.map((item) => (
                  <li
                    className="flex items-center gap-2"
                    key={item.label}
                  >
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: item.warna }}
                    />
                    {item.label} · {item.jumlah}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              description="Komposisi akan tampil setelah rekap status tersedia."
              title="Belum ada data status"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
