import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Package,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { getOrders } from "@/lib/actions/orders";
import { getProducts } from "@/lib/actions/products";
import { getCustomers } from "@/lib/actions/users";
import { ORDER_STATUSES } from "@/lib/order-statuses";
import { OrdersByMonthChart } from "@/components/dashboard/OrdersByMonthChart";

export const metadata = {
  title: "Overview | Admin Dashboard",
  description: "Live store statistics and recent orders.",
};

const statusStyles = {
  pending: "bg-stone-200 text-stone-700",
  confirmed: "bg-amber-100 text-amber-800",
  shipped: "bg-sky-100 text-sky-800",
  delivered: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-800",
};

const MONTH_WINDOW = 8;

const formatDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
};

const monthKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

export default async function AdminDashboardHome() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/dashboard/customer");
  }

  const [ordersResult, productsResult, customersResult] =
    await Promise.allSettled([getOrders(), getProducts(), getCustomers()]);

  const orders =
    ordersResult.status === "fulfilled" && Array.isArray(ordersResult.value)
      ? ordersResult.value
      : [];
  const products =
    productsResult.status === "fulfilled" && Array.isArray(productsResult.value)
      ? productsResult.value
      : [];
  const customers =
    customersResult.status === "fulfilled" &&
    Array.isArray(customersResult.value)
      ? customersResult.value
      : [];

  const loadErrors = [
    ordersResult.status === "rejected" ? "orders" : null,
    productsResult.status === "rejected" ? "products" : null,
    customersResult.status === "rejected" ? "customers" : null,
  ].filter(Boolean);

  const revenue = orders
    .filter((order) => order.orderStatus === "delivered")
    .reduce((sum, order) => sum + Number(order.totalAmount ?? 0), 0);
  const pendingCount = orders.filter(
    (order) => order.orderStatus === "pending"
  ).length;
  const deliveredCount = orders.filter(
    (order) => order.orderStatus === "delivered"
  ).length;

  const stats = [
    {
      label: "Total revenue",
      value: `৳${revenue.toLocaleString()}`,
      icon: Wallet,
      note: "delivered orders",
      featured: true,
    },
    {
      label: "Orders",
      value: String(orders.length),
      icon: ShoppingBag,
      note: `${pendingCount} pending`,
    },
    {
      label: "Products",
      value: String(products.length),
      icon: Package,
      note: "in catalog",
    },
    {
      label: "Customers",
      value: String(customers.length),
      icon: Users,
      note: "registered",
    },
  ];

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const ordersByStatus = ORDER_STATUSES.map((status) => ({
    status,
    count: orders.filter((order) => order.orderStatus === status).length,
  }));

  // Orders per month, oldest to newest — the deck's "collection year" bars.
  const monthlyOrders = Array.from({ length: MONTH_WINDOW }, (_, index) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - (MONTH_WINDOW - 1 - index));
    const key = monthKey(d);
    return {
      key,
      month: d.toLocaleDateString("en-GB", { month: "short" }),
      orders: orders.filter((order) => {
        const created = new Date(order.createdAt);
        return !Number.isNaN(created.getTime()) && monthKey(created) === key;
      }).length,
    };
  });

  const LOW_STOCK = 3;

  // Top products by revenue across non-cancelled orders
  const productById = new Map(
    products.map((p) => [String(p._id), p])
  );
  const salesByProduct = new Map();
  for (const order of orders) {
    if (order.orderStatus !== "delivered") continue;
    for (const item of order.items ?? []) {
      const pid = String(item.productId ?? "");
      if (!pid) continue;
      const entry = salesByProduct.get(pid) ?? {
        productId: pid,
        title: item.title || "",
        image: item.image || "",
        units: 0,
        revenue: 0,
      };
      entry.units += Number(item.quantity) || 0;
      entry.revenue += Number(item.subtotal) || 0;
      if (!entry.title) entry.title = item.title || "";
      if (!entry.image) entry.image = item.image || "";
      salesByProduct.set(pid, entry);
    }
  }
  const topProducts = [...salesByProduct.values()]
    .map((entry) => {
      const catalog = productById.get(entry.productId);
      return {
        ...entry,
        title: entry.title || catalog?.name || "Unknown product",
        image: entry.image || catalog?.image || "",
        stock: catalog ? Number(catalog.stock) : null,
      };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const lowStockProducts = [...products]
    .filter((p) => Number(p.stock) <= LOW_STOCK)
    .sort((a, b) => Number(a.stock) - Number(b.stock))
    .slice(0, 5);

  const deliveredShare =
    orders.length > 0 ? Math.round((deliveredCount / orders.length) * 100) : 0;
  const hasPending = pendingCount > 0;

  return (
    <div className="space-y-6">
      {/* Deck-style page header */}
      <div>
        <p className="eyebrow">Overview · Store pulse</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-navy md:text-4xl">
          Here&apos;s what&apos;s happening today.
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate">
          {orders.length} orders recorded across {products.length} fragrances —{" "}
          {deliveredCount} delivered ({deliveredShare}% of all orders) and{" "}
          {pendingCount} still awaiting confirmation. Collection volume and
          status shape what needs attention next.
        </p>
      </div>

      <div className="flex gap-2 md:hidden">
        <Link
          href="/dashboard/admin/products"
          className="rounded-full border border-navy px-4 py-2 text-xs font-semibold tracking-[0.12em] text-navy no-underline transition-colors hover:bg-navy hover:text-white"
        >
          VIEW PRODUCTS
        </Link>
        <Link
          href="/dashboard/admin/orders"
          className="rounded-full bg-navy px-4 py-2 text-xs font-semibold tracking-[0.12em] text-white no-underline transition-colors hover:bg-teal"
        >
          VIEW ORDERS
        </Link>
      </div>

      {loadErrors.length > 0 ? (
        <p
          role="alert"
          className="rounded-xl bg-mint px-4 py-3 text-sm text-navy"
        >
          Couldn&apos;t load {loadErrors.join(", ")}. Showing available data —
          please refresh to try again.
        </p>
      ) : null}

      {/* Stat tiles */}
      <section
        aria-label="Store statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={
                stat.featured
                  ? "rounded-xl bg-navy p-5 text-white shadow-sm shadow-navy/10"
                  : "sheet p-5"
              }
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    stat.featured ? "bg-teal text-white" : "bg-mint text-teal"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span
                  className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
                    stat.featured ? "text-teal" : "text-fog"
                  }`}
                >
                  {stat.label}
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl tabular-nums">{stat.value}</p>
              <p
                className={`mt-1 text-xs ${
                  stat.featured ? "text-white/60" : "text-fog"
                }`}
              >
                {stat.note}
              </p>
            </div>
          );
        })}
      </section>

      {/* Chart + breakdown — the slide's two-column data panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <OrdersByMonthChart data={monthlyOrders} />

        <section aria-label="Order breakdown" className="sheet p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl text-navy">Order breakdown</h3>
              <p className="mt-1 text-xs text-fog">Live counts from the catalog</p>
            </div>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase">
                By status
              </p>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th className="text-right">Orders</th>
                  </tr>
                </thead>
                <tbody>
                  {ordersByStatus.map((row) => (
                    <tr key={row.status}>
                      <td className="capitalize">{row.status}</td>
                      <td className="text-right font-semibold text-navy">
                        {row.count}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase">
                Fulfilment
              </p>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="text-right">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Delivered share</td>
                    <td className="text-right font-semibold text-navy">
                      {deliveredShare}%
                    </td>
                  </tr>
                  <tr>
                    <td>Products listed</td>
                    <td className="text-right font-semibold text-navy">
                      {products.length}
                    </td>
                  </tr>
                  <tr>
                    <td>Customers registered</td>
                    <td className="text-right font-semibold text-navy">
                      {customers.length}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Navy insight bar */}
      <div className="insight-bar">
        <span className="insight-bar__icon">
          {hasPending ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
        </span>
        <p className="text-sm leading-relaxed">
          {hasPending
            ? `${pendingCount} order${pendingCount === 1 ? " is" : "s are"} still pending — confirm the queue before dispatching.`
            : "No orders are waiting — every confirmed order is on its way."}
        </p>
      </div>

      {/* Top products + low stock */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-label="Top products" className="sheet overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 className="font-serif text-lg text-navy">Top products</h3>
            <Link
              href="/dashboard/admin/products"
              className="text-xs font-semibold tracking-[0.12em] text-teal no-underline hover:underline"
            >
              VIEW ALL
            </Link>
          </div>
          {topProducts.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-fog">
              No sales yet.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {topProducts.map((item, index) => (
                <li
                  key={item.productId}
                  className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-mint-soft"
                >
                  <span className="w-5 shrink-0 font-serif text-lg text-fog">
                    {index + 1}
                  </span>
                  {item.image ? (
                    <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-mint">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-navy">
                      {item.title}
                    </span>
                    <span className="block text-xs text-fog">
                      {item.units} sold
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-navy">
                    ৳{Number(item.revenue).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-label="Low stock alerts" className="sheet overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 className="font-serif text-lg text-navy">Low stock</h3>
            <Link
              href="/dashboard/admin/products"
              className="text-xs font-semibold tracking-[0.12em] text-teal no-underline hover:underline"
            >
              MANAGE
            </Link>
          </div>
          {lowStockProducts.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-fog">
              All products sufficiently stocked.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {lowStockProducts.map((product) => {
                const stock = Number(product.stock);
                const id = String(product._id);
                return (
                  <li
                    key={id}
                    className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-mint-soft"
                  >
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-navy">
                      {product.name}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        stock <= 0
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {stock <= 0 ? "Out of stock" : `Only ${stock} left`}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Recent orders */}
      <section aria-label="Recent orders" className="sheet overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h3 className="font-serif text-lg text-navy">Recent orders</h3>
          <Link
            href="/dashboard/admin/orders"
            className="text-xs font-semibold tracking-[0.12em] text-teal no-underline hover:underline"
          >
            VIEW ALL
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table min-w-140">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th className="text-right">Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const id = String(order._id);
                return (
                  <tr key={id}>
                    <td className="font-semibold text-navy">
                      #{id.slice(-6).toUpperCase()}
                    </td>
                    <td>{order.customer?.name ?? "—"}</td>
                    <td className="text-fog">{formatDate(order.createdAt)}</td>
                    <td className="text-right font-semibold text-navy">
                      ৳{Number(order.totalAmount ?? 0).toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.orderStatus] ?? statusStyles.pending}`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {recentOrders.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-fog">
              No orders yet.
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
