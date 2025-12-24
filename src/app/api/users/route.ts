import { NextResponse } from "next/server";

export async function GET() {
  const users = {
    message: "success",
    users: [
      { name: "ahmed", age: 20, id: 111 },
      { name: "ali", age: 30, id: 121 },
      { name: "nancy", age: 40, id: 222 },
    ],
  };

  return NextResponse.json(users);
}
