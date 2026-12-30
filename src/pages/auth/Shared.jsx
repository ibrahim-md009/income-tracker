import { useState } from "react";
import Brand from "../../components/Brand";
import Input from "../../components/ui/Input";
import { Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";

export const AuthLayout = ({ title, subtitle, footer, handleSubmit, children }) => (
  <main className="bg-page text-fg-body relative grid min-h-screen place-items-center font-sans">
    <div className="absolute top-4 right-4">
      <Brand />
    </div>

    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
      <h1 className="font-voice text-fg text-[2.25rem] leading-snug">{title}</h1>

      <p className="text-fg-muted mt-2">{subtitle}</p>

      <form className="mt-8 flex flex-col gap-5" onSubmit={(e) => handleSubmit(e)} noValidate>
        {children}
      </form>

      <p className="text-fg-muted text-body-s mt-8 text-center">{footer}</p>
    </div>
  </main>
);

export const AuthField = ({ label, icon: Icon, value, type = "text", error, className = "", ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const id = props.id ?? props.name;

  return (
    <div className={className}>
      <label htmlFor={id} className="text-fg text-body-s mb-1.5 block font-medium">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon size={18} className="text-fg-muted pointer-events-none absolute inset-s-3.5 top-1/2 -translate-y-1/2" />
        )}

        <Input
          id={id}
          type={isPassword && show ? "text" : type}
          value={value}
          aria-invalid={!!error}
          className={`${Icon ? "ps-11" : "ps-3.5"} ${isPassword ? "pe-11" : "pe-3.5"} ${
            error
              ? "border-money-out focus:ring-money-out/20"
              : "border-line-strong focus:border-action focus:ring-action/20"
          }`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            className="text-fg-muted hover:text-fg absolute inset-e-3 top-1/2 -translate-y-1/2 transition-colors"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="text-money-out text-caption mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
};

export const ErrorBanner = ({ message }) =>
  message ? (
    <div
      role="alert"
      className="bg-money-out-soft text-money-out rounded-control text-body-s flex items-start gap-2 p-3"
    >
      <AlertCircle size={18} className="mt-0.5 flex-none" />
      <span>{message}</span>
    </div>
  ) : null;

export const SubmitButton = ({ loading = false, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="bg-action hover:bg-action-hover rounded-control flex h-12 w-full items-center justify-center gap-2 font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60"
  >
    {loading && <Loader2 size={18} className="animate-spin" />}
    {children}
  </button>
);
