
import React, { useMemo } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Printer, Copy, QrCode } from "lucide-react";

export default function BookQR({ book, size = 180 }) {
  const bookId = String(book?.id ?? "");

  const uniqueCode = useMemo(() => {
    if (!bookId) return "";
    return `NEXUS-BOOK-${bookId.padStart(3, "0")}`;
  }, [bookId]);

  const qrUrl = useMemo(() => {
    if (!bookId) return "";

    const baseUrl =
      import.meta.env.VITE_PUBLIC_APP_URL ||
      window.location.origin;

    return `${baseUrl.replace(/\/$/, "")}/book/${encodeURIComponent(bookId)}`;
  }, [bookId]);

  const printQR = () => {
    const qrElement = document.querySelector(
      `[data-book-id="${CSS.escape(bookId)}"] svg`
    );

    if (!qrElement) {
      alert("QR code not found.");
      return;
    }

    const svg = new XMLSerializer().serializeToString(qrElement);
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the QR code.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>NEXUS Book QR - ${book.title}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              text-align: center;
              padding: 35px;
            }
            .qr {
              margin: 25px auto;
            }
            h2 { margin-bottom: 8px; }
            p { color: #555; }
            @media print {
              body { padding: 10px; }
            }
          </style>
        </head>
        <body>
          <h2>${String(book.title || "Library Book").replace(/[<>]/g, "")}</h2>
          <p>${String(book.author || "").replace(/[<>]/g, "")}</p>
          <div class="qr">${svg}</div>
          <strong>${uniqueCode}</strong>
          <p>Scan to view this book in NEXUS Smart Library</p>
          <script>
            window.onload = () => {
              window.print();
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(uniqueCode);
      alert("Unique book code copied!");
    } catch {
      alert(uniqueCode);
    }
  };

  if (!bookId) {
    return <p>Book ID is missing. Please assign a unique ID.</p>;
  }

  return (
    <div
      data-book-id={bookId}
      className="nexus-book-qr"
      style={{
        background: "#ffffff",
        color: "#111827",
        borderRadius: 18,
        padding: 22,
        width: "fit-content",
        textAlign: "center",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <QrCode size={22} />
        <h3 style={{ margin: "8px 0 4px" }}>NEXUS BOOK QR</h3>
        <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>
          {book.title}
        </p>
      </div>

      <div style={{ padding: 10, background: "#fff" }}>
        <QRCodeSVG
          value={qrUrl}
          size={size}
          level="H"
          includeMargin
          title={`QR code for ${book.title}`}
        />
      </div>

      <strong style={{ display: "block", marginTop: 10 }}>
        {uniqueCode}
      </strong>

      <p style={{ fontSize: 11, color: "#64748b", wordBreak: "break-all" }}>
        {qrUrl}
      </p>

      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button type="button" onClick={printQR}>
          <Printer size={15} /> Print
        </button>
        <button type="button" onClick={copyCode}>
          <Copy size={15} /> Copy ID
        </button>
      </div>
    </div>
  );
}
