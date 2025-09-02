import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";

export default function LoginPage() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
    scanner.render(
      async (decodedText) => {
        console.log("QR Data:", decodedText);

        try {
          const res = await axios.post("http://localhost:5000/verify-aadhaar", {
            qrData: decodedText,
          });

          if (res.data.success) {
            alert("User Verified: " + res.data.user.name);
          } else {
            alert("Error: " + res.data.error);
          }
        } catch (err) {
          alert("Verification failed");
        }
      },
      (err) => console.warn("QR scan error", err)
    );
  }, []);

  return (
    <div>
      <h1>Aadhaar QR Login</h1>
      <div id="reader" style={{ width: "300px" }}></div>
    </div>
  );
}