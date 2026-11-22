import { useEffect, useRef } from "react";

// One Christian Ad Network (CAN / CleanMedia) display ad: the littlelights.live site tag.
// The tag is an <ins class="CANBMDDisplayAD"> followed by the CAN loader script.
// The site is a single-page app (no full reload between pages), so we build the tag in the
// browser and add a fresh copy of the script each time, so every page view gets its own ad.

export const CAN_AD_UNIT = "1381246720261121T145414710A19BA7642303473081E6D0561B9A3B13";
const CAN_SCRIPT_SRC = "https://secureaddisplay.com/au/bmd/";

export default function AdUnit() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;

    const ins = document.createElement("ins");
    ins.className = "CANBMDDisplayAD";
    ins.setAttribute("data-bmd-ad-unit", CAN_AD_UNIT);
    ins.style.display = "block";

    const script = document.createElement("script");
    script.src = CAN_SCRIPT_SRC;

    el.appendChild(ins);
    el.appendChild(script);

    // Leaving the page: clear the ad so it doesn't stack up on the next visit.
    return () => {
      el.innerHTML = "";
    };
  }, []);

  return <div ref={box} style={{ width: "100%" }} />;
}
