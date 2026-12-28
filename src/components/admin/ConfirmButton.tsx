"use client";

/**
 * Confirm-before-destroy wrapper for a server-action form button.
 * Intercepting in the capture phase cancels the click before it
 * ever reaches the submit button.
 */
export default function ConfirmButton({
  children,
  confirmMessage,
  className = "",
}: {
  children: React.ReactNode;
  confirmMessage: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      onClickCapture={(e: React.MouseEvent<HTMLDivElement>) => {
        if (!window.confirm(confirmMessage)) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      {children}
    </div>
  );
}
