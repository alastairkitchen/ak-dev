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
import { ContentErrorBoundary } from "@/features/content/ContentErrorBoundary";
import { PagedDialogBody } from "./PagedDialogBody";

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
      {pages ? (
        <DialogContent
          aria-describedby={undefined}
          // xAK do not restore focus: avoids conflicts with game focus management
          onCloseAutoFocus={(e) => e.preventDefault()}
          overlayClassName="bg-black/70 backdrop-blur-sm"
          showCloseButton={false}
          className="top-[10vh] block translate-y-0 overflow-visible border-0 bg-transparent p-0 shadow-none sm:max-w-[800px]"
        >
          <PagedDialogBody title={title} pages={pages} />
        </DialogContent>
      ) : (
        <DialogContent
          aria-describedby={undefined}
          // xAK do not restore focus: avoids conflicts with game focus management
          onCloseAutoFocus={(e) => e.preventDefault()}
          overlayClassName="bg-black/70 backdrop-blur-sm"
          className="top-[10vh] max-h-[80vh] translate-y-0 overflow-y-auto sm:max-w-[800px]"
        >
          <DialogHeader>
            <DialogTitle className={title ? "text-yellow-500" : "sr-only"}>
              {title ?? "Dialog"}
            </DialogTitle>
          </DialogHeader>
          <div>
            <ContentErrorBoundary>{children}</ContentErrorBoundary>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-game-gold text-black hover:bg-game-gold/90">
                close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
};
