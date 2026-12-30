"use client";
import Lost from "@/components/pages/Lost";
export default function ErrorPage({ reset }) {
  return <Lost title="A wave knocked that over" text="Something went wrong on this page. Your bag is safe."><button className="btn btn-ink" onClick={() => reset()}>Try again</button></Lost>;
}
