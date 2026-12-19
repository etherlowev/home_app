"use client";

import { useState, type ReactNode } from "react";
import styles from "./about.module.css";

export default function Accordion({ id, children }: { id: "ac-0" | "ac-1"; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const section = id === "ac-0" ? styles.ac0 : styles.ac1;

  return (
    <div
      id={id}
      className={`${styles.ac} ${section} ${open ? styles.isActive : ""}`}
      onClick={() => setOpen(value => !value)}
    >
      {children}
    </div>
  );
}
