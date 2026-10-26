import { Navbar } from "@/components/Navbar";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
      <Navbar />
      <div className="pt-24 text-center">
        <h2 className="text-xl">Navbar Test Page</h2>
      </div>
    </div>
  );
}
