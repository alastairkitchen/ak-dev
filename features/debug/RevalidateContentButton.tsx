"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { revalidateContentAction } from "./revalidate-content-action";

export function RevalidateContentButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (process.env.NODE_ENV !== "development") return null;

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await revalidateContentAction();
          router.refresh();
        })
      }
    >
      {isPending ? "Refreshing..." : "Revalidate content (debug)"}
    </Button>
  );
}
