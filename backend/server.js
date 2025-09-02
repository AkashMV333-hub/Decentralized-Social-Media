import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { spawn } from "child_process"; // <-- add this

const app = express();
app.use(cors());
app.use(bodyParser.json());

console.log("CWD:", process.cwd());


// In-memory DB (replace with MongoDB/Postgres later)
let users = [];

app.post("/verify-aadhaar", async (req, res) => {
  try {
    const qrData = req.body.qrData; // scanned QR text data from frontend
    console.log(`backend qr ${qrData}`);

    // 🔹 Call Java decoder
   // 🔹 Call Java decoder
const javaProcess = spawn("java", [
  "-cp",
  "../aadhaar-decoder/src;../aadhaar-decoder/lib/json.jar", // go up 1 level from backend/
  "AadhaarDecoder",
  qrData,
]);


    let output = "";
    let errorOutput = "";

    javaProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    javaProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    javaProcess.on("close", (code) => {
      if (code !== 0 || errorOutput) {
        console.error("Java error:", errorOutput);
        return res
          .status(500)
          .json({ success: false, error: "Failed to decode Aadhaar QR" });
      }

      try {
        const aadhaarInfo = JSON.parse(output);

        // Create a unique identity using UIDAI reference number
        const referenceId = aadhaarInfo.uid || aadhaarInfo.referenceId;
        if (!referenceId) {
          return res
            .status(400)
            .json({ success: false, error: "Invalid Aadhaar QR" });
        }

        // Prevent duplicate accounts
        const existing = users.find((u) => u.referenceId === referenceId);
        if (existing) {
          return res.status(400).json({
            success: false,
            error: "Aadhaar already linked to another account.",
          });
        }

        // Save user
        const newUser = {
          id: users.length + 1,
          name: aadhaarInfo.name,
          dob: aadhaarInfo.dob || aadhaarInfo.yob,
          gender: aadhaarInfo.gender,
          aadhaarMasked: aadhaarInfo.uid
            ? aadhaarInfo.uid.slice(-4)
            : "XXXX",
          referenceId,
        };
        users.push(newUser);

        res.json({ success: true, user: newUser });
      } catch (e) {
        console.error("JSON parse error:", e, output);
        res
          .status(500)
          .json({ success: false, error: "Invalid Aadhaar decoder response" });
      }
    });
  } catch (err) {
    console.error(err);
    res
      .status(400)
      .json({ success: false, error: "Failed to verify Aadhaar QR" });
  }
});


app.listen(5000, () => console.log("Server running at http://localhost:5000"));

