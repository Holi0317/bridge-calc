import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { showToastAction } from "../toast-singleton/actions/show-toast";
import { useAppDispatch } from "../hooks";

export function SWReg() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const showToast = (msg: string) => dispatch(showToastAction(t(msg)));

  useEffect(() => {
    if (
      import.meta.env.MODE !== "production" ||
      !("serviceWorker" in navigator)
    ) {
      return;
    }

    const install = async () => {
      try {
        const scriptURL = `${document.baseURI || "/"}sw.js`;
        const registration = await navigator.serviceWorker.register(scriptURL);
        if (!registration) {
          // WTF no registration????
          return;
        }

        // New installation notify logic
        const sw = registration.installing || registration.waiting;
        if (sw) {
          sw.addEventListener("statechange", () => {
            if (sw.state === "activated") {
              showToast("This app is now available offline");
            }
          });
        }

        // Update notification logic
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed") {
                showToast("App will update after page reload");
              }
            });
          }
        });
      } catch (err) {
        console.error("Error when registering service worker", err);
      }
    };

    install();
    // Registration is a mount-once side effect; toast helpers are stable for the
    // lifetime of the page because this component never remounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
