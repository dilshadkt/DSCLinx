"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FORM } from "./content";

export default function ThankYou() {
  const params = useSearchParams();
  const name = (params.get("name") || "").slice(0, 40);
  return (
    <div className="mx-auto max-w-[560px] text-center text-white">
      <CheckCircle2 className="mx-auto h-16 w-16" />
      <h1 className="mt-6 text-[36px] font-semibold leading-[120%] max-sm:text-[27px]">
        {name ? `Thanks, ${name}.` : "Thank you."}
      </h1>
      <p className="mt-3 text-[18px] leading-[150%] text-gray-200 max-sm:text-[16px]">
        We&apos;ve received your enquiry.
        {FORM.responseTime ? ` ${FORM.responseTime}` : " We'll be in touch shortly."}
      </p>
      <Link href="/" className="mt-8 inline-block">
        <Button className="bg-white text-black rounded-none text-lg px-8 py-6 cont hover:bg-transparent hover:text-white border-2 border-white">
          <span>Go to home page</span>
        </Button>
      </Link>
    </div>
  );
}
