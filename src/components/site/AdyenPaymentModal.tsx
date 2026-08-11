import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import {
  AdyenCheckout,
  Dropin,
} from "@adyen/adyen-web/auto";

import "@adyen/adyen-web/styles/adyen.css";


/* ============================================================
   TYPES
============================================================ */

export type AdyenSessionPayload = {
  session: {
    id: string;
    sessionData: string;
  };

  client_key: string;

  environment?: "test" | "live";

  amount?: string | number;

  currency?: string;

  booking_reference?: string;
};


type AdyenPaymentResult = {
  resultCode?: string;
  [key: string]: unknown;
};


/* ============================================================
   PAYMENT MODAL
============================================================ */

export function AdyenPaymentModal({
  payload,
  onClose,
}: {
  payload: AdyenSessionPayload | null;
  onClose: () => void;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const dropinRef = useRef<{
    unmount?: () => void;
  } | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);


  /* ==========================================================
     INITIALIZE ADYEN
  ========================================================== */

  useEffect(() => {
    if (!payload) {
      return;
    }

    let cancelled = false;

    setLoading(true);
    setError(null);


    const initializeAdyen = async () => {
      try {
        /* ----------------------------------------------------
           Remove previous Drop-in
        ---------------------------------------------------- */

        try {
          dropinRef.current?.unmount?.();
        } catch {
          // Ignore cleanup errors
        }

        dropinRef.current = null;


        /* ----------------------------------------------------
           Check mount element
        ---------------------------------------------------- */

        if (!mountRef.current) {
          throw new Error(
            "Payment form container is not available.",
          );
        }


        /* ----------------------------------------------------
           Validate client key
        ---------------------------------------------------- */

        if (!payload.client_key) {
          throw new Error(
            "Adyen client key is missing.",
          );
        }


        /* ----------------------------------------------------
           Validate session
        ---------------------------------------------------- */

        if (
          !payload.session?.id ||
          !payload.session?.sessionData
        ) {
          throw new Error(
            "Adyen payment session is invalid.",
          );
        }


        /* ----------------------------------------------------
           Create Adyen Checkout
        ---------------------------------------------------- */

        const checkout = await AdyenCheckout({
          environment: payload.environment ?? "test",

          clientKey: payload.client_key,

          session: payload.session,

          countryCode: "AE",


          /* --------------------------------------------------
             Payment completed
          -------------------------------------------------- */

          onPaymentCompleted: (
            result: AdyenPaymentResult,
          ) => {
            if (cancelled) {
              return;
            }

            const reference =
              payload.booking_reference ?? "";

            const resultCode =
              result?.resultCode ?? "";

            const returnUrl =
              `/payment/return?ref=${encodeURIComponent(
                reference,
              )}&resultCode=${encodeURIComponent(
                resultCode,
              )}`;

            window.location.href = returnUrl;
          },


          /* --------------------------------------------------
             Payment error
          -------------------------------------------------- */

          onError: (errorObject: unknown) => {
            if (cancelled) {
              return;
            }

            console.error(
              "Adyen payment error:",
              errorObject,
            );

            let message =
              "Payment failed. Please try again.";

            if (errorObject instanceof Error) {
              message = errorObject.message;
            } else if (
              typeof errorObject === "object" &&
              errorObject !== null &&
              "message" in errorObject
            ) {
              const errorMessage =
                (errorObject as {
                  message?: unknown;
                }).message;

              if (typeof errorMessage === "string") {
                message = errorMessage;
              }
            }

            setError(message);
            setLoading(false);
          },
        });


        /* ----------------------------------------------------
           Component may have been closed while loading
        ---------------------------------------------------- */

        if (
          cancelled ||
          !mountRef.current
        ) {
          return;
        }


        /* ----------------------------------------------------
           Create Drop-in
        ---------------------------------------------------- */

        const dropin = new Dropin(
          checkout,
          {
            showPayButton: true,
          },
        );


        /* ----------------------------------------------------
           Store Drop-in reference
        ---------------------------------------------------- */

        dropinRef.current = dropin;


        /* ----------------------------------------------------
           Mount Drop-in
        ---------------------------------------------------- */

        dropin.mount(mountRef.current);


        if (!cancelled) {
          setLoading(false);
        }
      } catch (errorObject) {
        if (cancelled) {
          return;
        }

        console.error(
          "Adyen initialization error:",
          errorObject,
        );

        let message =
          "Could not load the payment form.";

        if (errorObject instanceof Error) {
          message = errorObject.message;
        } else if (
          typeof errorObject === "object" &&
          errorObject !== null &&
          "message" in errorObject
        ) {
          const errorMessage =
            (errorObject as {
              message?: unknown;
            }).message;

          if (typeof errorMessage === "string") {
            message = errorMessage;
          }
        }

        setError(message);
        setLoading(false);
      }
    };


    initializeAdyen();


    /* ========================================================
       CLEANUP
    ======================================================== */

    return () => {
      cancelled = true;

      try {
        dropinRef.current?.unmount?.();
      } catch {
        // Ignore cleanup errors
      }

      dropinRef.current = null;
    };
  }, [payload]);


  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="fixed inset-0 z-[140] grid place-items-center bg-foreground/70 p-3 backdrop-blur-sm sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 16,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
            }}
            onClick={(event) => {
              event.stopPropagation();
            }}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-card p-5 shadow-2xl sm:p-6"
          >

            {/* ==================================================
                CLOSE BUTTON
            ================================================== */}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close payment"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-secondary text-foreground transition hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>


            {/* ==================================================
                HEADER
            ================================================== */}

            <div className="pr-10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-sunset" />

                <h2 className="font-display text-lg font-bold text-ocean-deep">
                  Secure payment
                </h2>
              </div>


              {/* Booking reference */}

              {payload.booking_reference ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  Booking{" "}
                  <span className="font-semibold">
                    {payload.booking_reference}
                  </span>
                </p>
              ) : null}


              {/* Amount */}

              <p className="mt-1 text-sm font-semibold text-ocean-deep">
                {payload.currency ?? "AED"}{" "}
                {payload.amount ?? ""}
              </p>
            </div>


            {/* ==================================================
                ERROR
            ================================================== */}

            {error ? (
              <div className="mt-5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            ) : null}


            {/* ==================================================
                LOADING
            ================================================== */}

            {loading && !error ? (
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />

                <span>
                  Loading payment methods…
                </span>
              </div>
            ) : null}


            {/* ==================================================
                ADYEN DROP-IN
            ================================================== */}

            <div
              ref={mountRef}
              className="mt-4"
            />

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}