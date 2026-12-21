"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Building2, Check, ChevronDown, Link2, Printer, X } from "lucide-react";
import type { Order } from "@/data/types";
import type { StepId } from "@/lib/states";
import { DemoSwitcher } from "./DemoSwitcher";
import { PayerDetails } from "./PayerDetails";

const statuses: Record<StepId, string> = {
  received: "Получена",
  matching: "В работе",
  decision: "На согласовании",
  approved: "Согласована",
  assembling: "Сборка",
  shipped: "Отгружена",
};

export function Header({ order, current }: { order: Order; current: StepId }) {
  const payerDialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Ссылка скопирована");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(""), 2300);
    } catch {
      window.prompt("Скопируйте ссылку на заявку", window.location.href);
    }
  }

  return (
    <header>
      <div className="topbar">
        <div className="container-page flex items-center">
          <div className="brand">
            <Image src="/icon.svg" alt="" width={36} height={36} />СнабПро
            <span className="demo-label">демо</span>
          </div>
          <span className="brand-caption">Кабинет покупателя</span>
          <DemoSwitcher current={current} />
          <button className="account" aria-label="Реквизиты плательщика" aria-haspopup="dialog"
            onClick={() => payerDialog.current?.showModal()}>
            <span className="avatar"><Building2 size={19} /></span>
            <span className="hidden md:inline">{order.payer.name}</span>
            <ChevronDown size={16} className="hidden md:block" />
          </button>
          <dialog ref={payerDialog} aria-labelledby="payer-heading" onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}>
            <section className="dialog-content">
              <form method="dialog" className="flex items-center justify-between gap-2">
                <h2 id="payer-heading">Реквизиты плательщика</h2>
                <button aria-label="Закрыть"><X size={21} /></button>
              </form>
              <PayerDetails payer={order.payer} />
            </section>
          </dialog>
        </div>
      </div>
      <div className="container-page title-row">
        <h1>Заявка № {order.number}</h1>
        <span className={`badge order-status ${current}`}>{statuses[current]}</span>
        <div className="tools flex gap-2">
          <button className="btn" aria-label="Распечатать заявку" title="Распечатать заявку" onClick={() => window.print()}>
            <Printer size={17} /><span>Печать</span>
          </button>
          <button className="btn" aria-label="Скопировать ссылку на заявку" title="Скопировать ссылку на заявку" onClick={share}>
            {message ? <Check size={17} /> : <Link2 size={18} />}<span>Скопировать ссылку</span>
          </button>
          <span role="status" className="copy-message">{message}</span>
        </div>
      </div>
    </header>
  );
}
