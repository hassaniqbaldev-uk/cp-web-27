import Header from "@/components/layout/Header";
import WhatsAppWidget from "@/components/layout/WhatsappWidget";
import { WhatsappChatProvider } from "@/components/layout/WhatsappChatContext";
import TouchActive from "@/components/ui/TouchActive";

export default function SiteLayout({ children }) {
  return (
    <WhatsappChatProvider>
      <Header />

      <main>{children}</main>

      <WhatsAppWidget showLauncherOnMobile />

      <TouchActive />
    </WhatsappChatProvider>
  );
}
