"use client"
import Userlist from "./components/userlist";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold my-5">todoList 일정관리</h1>
      <Userlist />
    </div>
  );
}
