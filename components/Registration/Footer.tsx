import { useAppContext } from "@/lib/AppContext";
import { Button } from "../ui/button";

const ComponentFooter = ({
  disableContinueBtn,
  showVerifyLaterBtn,
  continueClickHandler,
}: any) => {
  const { language } = useAppContext();
  return (
    <div className="w-full flex flex-col gap-2">
      <Button
        variant="default"
        style={{
          backgroundColor: `var(--colorPrimary)`,
        }}
        className={"w-full"}
        disabled={disableContinueBtn}
        onClick={continueClickHandler}
      >
        {language.Registration["Continue"]}
      </Button>
      {showVerifyLaterBtn && (
        <Button variant="outline" className={"w-full"}>
          {language.Registration["Verify_later"]}
        </Button>
      )}
    </div>
  );
};

export default ComponentFooter;
