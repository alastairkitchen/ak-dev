"use client";
import { ReactNode } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PagedDialogBody } from "./PagedDialogBody";
import { GAME_ROOT_ID } from "@/features/game-canvas/const";

interface SharedDialogProps {
  open: boolean;
  title?: string;
  children?: ReactNode;
  pages?: ReactNode[];
  onClose: () => void;
}

export const SharedDialog: React.FC<SharedDialogProps> = ({
  open,
  onClose,
  title,
  children,
  pages,
}) => {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        // xAK do not restore focus: avoids conflicts with game focus management
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          document.getElementById(GAME_ROOT_ID)?.focus({ preventScroll: true });
        }}
        overlayClassName="bg-black/70 backdrop-blur-sm"
        showCloseButton={false}
        className="top-[10vh] block translate-y-0 overflow-visible border-0 bg-transparent p-0 shadow-none sm:max-w-[800px]"
      >
        <PagedDialogBody title={title} pages={pages ?? [children]} />
      </DialogContent>
    </Dialog>
  );
};
