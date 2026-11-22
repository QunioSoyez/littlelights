import { useEffect, useState } from "react";
import { View } from "react-native";
import { usePathname } from "expo-router";
import AdUnit from "./AdUnit.web";

// Christian Ad Network site tag, placed at the end of a page's content (all screen sizes).
// Add <BottomAd /> as the last item inside a page's scroll content.
// Temporary spot until ad placement is settled with the CAN account rep.

export default function BottomAd() {
  const pathname = usePathname();

  // Pages are pre-built, so wait until we're in the browser before rendering the ad.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <View style={{ width: "100%", maxWidth: 728, alignSelf: "center", marginTop: 24 }}>
      {/* key = pathname so each page gets its own ad request */}
      <AdUnit key={pathname} />
    </View>
  );
}
