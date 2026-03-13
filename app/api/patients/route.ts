import { NextResponse } from "next/server";
import patients from "@/data/patients.json";

export async function GET() {
  return NextResponse.json(patients);
}