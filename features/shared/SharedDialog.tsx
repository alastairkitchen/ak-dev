"use client";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SharedDialogProps {
  open: boolean;
  title?: string;
  children?: ReactNode;
  onClose: () => void;
}

export const SharedDialog: React.FC<SharedDialogProps> = ({
  open,
  onClose,
  title,
  children,
}) => {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        overlayClassName="bg-black"
        aria-describedby={undefined}
        // xAK don't restore focus: avoids conflicts with game focus management
        onCloseAutoFocus={(e) => e.preventDefault()}
        className="max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle className={title ? undefined : "sr-only"}>
            {title ?? "Dialog"}
          </DialogTitle>
        </DialogHeader>
        <div>{children}</div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
