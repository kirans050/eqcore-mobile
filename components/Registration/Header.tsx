import { ArrowLeft, MessageCircleMore, X } from "lucide-react";
import { memo } from "react";
import { Button } from "../ui/button";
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
import { useAppContext } from "@/lib/AppContext";

const DrawerComponent = memo(({ pageBackHandler, setIsVisible }: any) => {
  const { language, setHideNavHeaderBar } = useAppContext();
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <X size={18} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>
            <div className="flex justify-center relative">
              <p className="text-center text-sm">
                {language.Registration["Need_a_break"]}
              </p>
              <DrawerClose asChild>
                <X size={18} className="absolute right-0 top-0" />
              </DrawerClose>
            </div>
          </DrawerTitle>
          <DrawerDescription className={"text-xs text-center"}>
            {language.Registration["drawer_discription"]}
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
                  setHideNavHeaderBar({
                    navBar: false,
                    header: false,
                  });
                  pageBackHandler();
                }, 300);
              }}
            >
              {language.Registration["Save_and_exit"]}
            </Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button
              variant="outline"
              className={"w-full"}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setHideNavHeaderBar({
                    navBar: false,
                    header: false,
                  });
                  pageBackHandler();
                }, 300);
              }}
            >
              {language.Registration["Save_and_open_demo"]}
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
});

const ComponentHeader = memo(
  ({ pageBackHandler, showBackArrow, goBack, setIsVisible }: any) => {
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
            pageBackHandler={pageBackHandler}
            setIsVisible={setIsVisible}
          />
        </div>
      </div>
    );
  },
);

export default ComponentHeader;
