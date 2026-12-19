"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";

const Modal = dynamic(() => import("./modal"));
const ConfirmationModal = dynamic(() => import("./confirmation"));

export default function ContactDialogs({ children }: { children: ReactNode }) {
  // Mount on first use and retain drafts and exit animations on close.
  const [modalOpen, setModalOpen] = useState<boolean | null>(null);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState<boolean | null>(null);

  const handleSubmit = async (topic: string, email:string,
                              body:string, phone:string | undefined,
                              agreed:boolean, token:string) => {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({topic, email, body, phone, agreed, token}),
    });
    await response.json();
    setModalOpen(false);
  };

  return (
    <div onClick={event => {
      if (event.target instanceof Element && event.target.closest('[data-modal="#emailModal"]')) {
        setModalOpen(true);
      }
    }}>
      {children}
      {modalOpen !== null && (
        <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onSend={e => {
              handleSubmit(e.topic, e.email, e.body, e.phone, e.agreed, e.token);
              setConfirmationModalOpen(true)
            }}
        />
      )}
      {confirmationModalOpen !== null && (
        <ConfirmationModal isOpen={confirmationModalOpen}
                           onClose={() => setConfirmationModalOpen(false)}
                           message={"Ваше сообщение успешно отправлено. Мы свяжемся с вами в самое ближайшее время."} />
      )}
    </div>
  );
}
