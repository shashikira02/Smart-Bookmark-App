import LoginButton from "@/components/auth/LoginButton";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-3xl font-bold mb-6">
        Smart Bookmark App
      </h1>
      <LoginButton />
    </div>
  );
}
