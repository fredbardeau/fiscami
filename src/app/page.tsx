import ChatInterface from "@/components/ChatInterface";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-white">
      <DisclaimerBanner />
      <ChatInterface />
    </div>
  );
}
