import { Loader } from "lucide-react";
import React from "react";

export default function Loading() {
  return (
    <>
      <div className="min-h-screen flex justify-center items-center">
        <div className=" flex flex-col gap-5 items-center">
          <Loader className="animate-ping text-purple-600"/>
          <h1>Loading... Please, wait</h1>
        </div>
      </div>
    </>
  );
}
