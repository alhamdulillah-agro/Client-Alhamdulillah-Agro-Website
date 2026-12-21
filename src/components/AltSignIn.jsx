"use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { t } from "@/lib/i18n";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

export default function AltSignIn({ redirect = "/dashboard" }) {
  // const router = useRouter();
  // const [phone, setPhone] = useState("");
  // const [code, setCode] = useState("");
  // const [sent, setSent] = useState(false);
  // const [busy, setBusy] = useState(false);
  // const fullNumber = "+88" + phone.replace(/[\s-]/g, "").replace(/^(\+?88)/, "");

  async function social(provider) {
    clearToken();
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: redirect,
    });
    if (error) toast.error(t(error.message || "Sign in failed"));
  }

  // async function submit(e) {
  //   e.preventDefault();
  //   if (!/^\+8801[3-9]\d{8}$/.test(fullNumber)) return toast.error(t("Enter a valid mobile number"));
  //   setBusy(true);
  //   const { error } = sent
  //     ? await authClient.phoneNumber.verify({ phoneNumber: fullNumber, code })
  //     : await authClient.phoneNumber.sendOtp({ phoneNumber: fullNumber });
  //   setBusy(false);
  //   if (error) return toast.error(t(error.message || "Sign in failed"));
  //   if (!sent) return setSent(true);
  //   clearToken();
  //   router.push(redirect);
  //   router.refresh();
  // }

  return (
    <div className="space-y-3">
      <div className="divider">{t("or")}</div>
      <button
        type="button"
        className="btn btn-outline w-full"
        onClick={() => social("google")}>
        {t("Continue with Google")}
      </button>
      {/* <button
        type="button"
        className="btn btn-outline w-full"
        onClick={() => social("facebook")}>
        {t("Continue with Facebook")}
      </button> */}
      {/* <form onSubmit={submit} className="space-y-3">
        <input
          className="input w-full"
          type="tel"
          placeholder={t("Mobile number (01XXXXXXXXX)")}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setSent(false);
          }}
        />
        {sent && (
          <input
            className="input w-full"
            inputMode="numeric"
            placeholder={t("6-digit code")}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        )}
        <button disabled={busy} className="btn btn-brand w-full">
          {sent ? t("Verify and sign in") : t("Send code")}
        </button>
      </form> */}
    </div>
  );
}
