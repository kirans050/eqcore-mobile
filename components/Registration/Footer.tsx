import { Button } from "../ui/button";

const ComponentFooter = ({
  disableContinueBtn,
  showVerifyLaterBtn,
  continueClickHandler,
}: any) => {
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
        Continue
      </Button>
      {showVerifyLaterBtn && (
        <Button variant="outline" className={"w-full"}>
          Verify later
        </Button>
      )}
    </div>
  );
};

export default ComponentFooter;
