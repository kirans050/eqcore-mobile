import { ArrowLeft, MessageCircleMore, X } from "lucide-react";
import { memo } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { cn } from "@/lib/utils";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const DrawerComponent = memo(({ setActiveTab, setIsVisible }: any) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <X size={18} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>
            <div className="flex justify-center relative">
              <p className="text-center text-sm">Need a break?</p>
              <DrawerClose asChild>
                <X size={18} className="absolute right-0 top-0" />
              </DrawerClose>
            </div>
          </DrawerTitle>
          <DrawerDescription className={"text-xs text-center"}>
            No problem. You can pick up where you lefot off later.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              className={"w-full"}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setActiveTab("home");
                }, 300);
              }}
            >
              Save and exit
            </Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button
              variant="outline"
              className={"w-full"}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setActiveTab("home");
                }, 300);
              }}
            >
              Save and open demo
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
});

const ComponentHeader = memo(
  ({ setActiveTab, showBackArrow, goBack, setIsVisible }: any) => {
    return (
      <div
        className={cn(
          `flex items-center ${showBackArrow ? "justify-between" : "justify-end"}`,
        )}
      >
        {showBackArrow && <ArrowLeft size={18} onClick={goBack} />}
        <div className="flex items-center justify-end gap-3">
          <MessageCircleMore size={18} />
          <DrawerComponent
            setActiveTab={setActiveTab}
            setIsVisible={setIsVisible}
          />
        </div>
      </div>
    );
  },
);

export default ComponentHeader;
