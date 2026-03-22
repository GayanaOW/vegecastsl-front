"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE } from "@/lib/adminApi";

type PerformanceItem = {
  target: string;
  modelName: string;
  mae: number;
  rmse: number;
  mape: number;
  notes?: string | null;
};

export default function ModelPerformancePage() {
  const [items, setItems] = useState<PerformanceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/public/model-performance`);
        const data = await res.json();

        if (!res.ok || !data.ok) {
          throw new Error(data?.message || "Failed to load model performance");
        }

        setItems(data.items || []);
      } catch (e: any) {
        setError(e?.message || "Failed to load model performance");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text)]">
            Model Performance
          </h1>
          <p className="mt-1 text-sm text-[var(--text-2)]">
            Evaluation metrics of the deployed models
          </p>
        </div>

        <Link
          href="/predictions"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)] transition"
        >
          Back to Predictions
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <table className="min-w-[800px] w-full text-sm">
          <thead className="bg-[var(--surface-2)] text-[var(--text-2)]">
            <tr>
              <th className="px-4 py-3 text-left">Vegetable</th>
              <th className="px-4 py-3 text-left">Model</th>
              <th className="px-4 py-3 text-left">MAE</th>
              <th className="px-4 py-3 text-left">RMSE</th>
              <th className="px-4 py-3 text-left">MAPE (%)</th>
              <th className="px-4 py-3 text-left">Notes</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-4 py-4 text-[var(--text-2)]" colSpan={6}>
                  Loading...
                </td>
              </tr>
            ) : items.length ? (
              items.map((item) => (
                <tr key={`${item.target}-${item.modelName}`} className="border-t border-[var(--border)]">
                  <td className="px-4 py-3 text-[var(--text)]">{item.target}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{item.modelName}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{item.mae.toFixed(2)}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{item.rmse.toFixed(2)}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{item.mape.toFixed(2)}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{item.notes || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-4 text-[var(--text-2)]" colSpan={6}>
                  No model performance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}