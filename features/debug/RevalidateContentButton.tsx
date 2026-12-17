"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DEBUG_GAME } from "@/features/game-canvas/const";
import { revalidateContentAction } from "./revalidate-content-action";

export function RevalidateContentButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (!DEBUG_GAME) return null;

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
