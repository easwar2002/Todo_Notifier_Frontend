import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AUTH_API } from "../services/api";

function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");

  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    try {
      await API.post("/auth/reset-password", {
        token,
        newPassword,
      });
      alert("Password updated ✅");
    } catch (err) {
      alert("Error resetting password");
    }
  };

  return (
    <div>
      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="New password"
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ResetPassword;