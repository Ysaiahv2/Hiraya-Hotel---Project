import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { RotateCcw } from "lucide-react";
import { paymentService } from "../../services/reservationService";
import { normalizePaymentList } from "../../utils/normalizePayment";
import { mockPayments } from "../../data/mockAdmin";
import useResource from "../../hooks/useResource";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";
import SearchBar from "../../components/common/SearchBar";
import Loading from "../../components/common/Loading";

const fetchPayments = () => paymentService.getPayments().then(normalizePaymentList);

export default function ManagePayments() {
  const { data: payments, setData: setPayments, loading } = useResource(fetchPayments, mockPayments);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => payments.filter((p) => `${p.id} ${p.guest || ""} ${p.reservation}`.toLowerCase().includes(query.toLowerCase())),
    [payments, query]
  );

  const totalPaid = payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);

  const refund = async (payment) => {
    try {
      await paymentService.refundPayment(payment.id);
      setPayments((prev) => prev.map((p) => (p.id === payment.id ? { ...p, status: "refunded" } : p)));
      toast.success(`Payment #${payment.id} refunded.`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't refund this payment.");
    }
  };

  const columns = [
    { key: "id", label: "Payment" },
    { key: "reservation", label: "Reservation" },
    { key: "guest", label: "Guest", render: (p) => p.guest || <span className="text-ink/30">—</span> },
    { key: "amount", label: "Amount", render: (p) => `₱${p.amount.toLocaleString()}` },
    { key: "method", label: "Method" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status", render: (p) => <StatusBadge status={p.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (p) =>
        p.status === "paid" ? (
          <button onClick={() => refund(p)} className="flex items-center gap-1.5 text-xs text-burgundy hover:text-ink font-body">
            <RotateCcw size={14} /> Refund
          </button>
        ) : (
          <span className="text-xs text-ink/30 font-body">—</span>
        ),
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-burgundy">Manage Payments</h1>
          <p className="font-body text-sm text-ink/50 mt-1">Total collected: ₱{totalPaid.toLocaleString()}</p>
        </div>
        <SearchBar value={query} onChange={setQuery} placeholder="Search payment, guest, reservation…" />
      </div>

      {loading ? <Loading label="Loading payments" /> : <Table columns={columns} rows={filtered} />}
    </div>
  );
}
