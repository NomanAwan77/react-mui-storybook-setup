import { useEffect, useState } from "react";

const SCRIPT_ID = "sample-google-maps-script";

export default function useGoogleMapsScript(apiKey: string) {
  const [isLoaded, setIsLoaded] = useState<boolean>(!!window.google?.maps);

  useEffect(() => {
    if (!apiKey) {
      return;
    }

    if (window.google?.maps) {
      setIsLoaded(true);
      return;
    }

    const existingScript = document.getElementById(SCRIPT_ID) as
      | HTMLScriptElement
      | null;

    if (existingScript) {
      existingScript.addEventListener("load", () => setIsLoaded(true), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => setIsLoaded(true);
    document.head.appendChild(script);
  }, [apiKey]);

  return isLoaded;
}
