import { Smartphone } from "lucide-react";
import { InputGroup, InputGroupInput } from "../ui/input-group";
import { useState } from "react";
import { Button } from "../ui/button";
import AnimationView from "../common/AnimationView";
import ComponentHeader from "./Header";
import ComponentFooter from "./Footer";
import { useAppContext } from "@/lib/AppContext";

const OtpVerification = ({
  setRegistrationStep,
  showVerifyLaterBtn,
  optValue,
  setOptValue,
  timeLeft,
  disableOtpContinueBtn,
  startTimer,
}: any) => {
  const { language, pageBackHandler } = useAppContext();
  const [isVisible, setIsVisible] = useState(true);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col py-4 px-4 gap-5 h-full">
        <ComponentHeader
          pageBackHandler={pageBackHandler}
          showBackArrow={true}
          goBack={() => {
            setIsVisible(false);
            setRegistrationStep("phone");
          }}
          setIsVisible={setIsVisible}
        />
        <div className="flex flex-col items-center gap-1 justify-between grow">
          <div className="w-full flex flex-col items-center gap-1">
            <Smartphone size={40} />
            <p className="text-center text-sm font-semibold">
              {language.Registration["Enter_6-digit_code"]}
            </p>
            <p className="text-center text-xs">
              {language.Registration["one_time_code_sent_message"]} +971
              1111111111
            </p>
            <InputGroup>
              <InputGroupInput
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                onKeyDown={(e) => {
                  const allowedKeys = /[0-9]/;
                  const controlKeys = [
                    "Backspace",
                    "Delete",
                    "Tab",
                    "Enter",
                    "ArrowLeft",
                    "ArrowRight",
                    "ArrowUp",
                    "ArrowDown",
                  ];

                  if (
                    !allowedKeys.test(e.key) &&
                    !controlKeys.includes(e.key)
                  ) {
                    e.preventDefault();
                  }
                }}
                placeholder="Code"
                value={optValue}
                onChange={(e) => {
                  setOptValue(e.target.value);
                }}
              />
            </InputGroup>
            {timeLeft == 0 ? (
              <Button variant="secondary" onClick={() => startTimer()}>
                {language.Registration["Resend_code"]}
              </Button>
            ) : (
              <p className="text-center text-xs">
                {language.Registration["Resent_code_in"]} {formatTime(timeLeft)}
              </p>
            )}
          </div>
          <ComponentFooter
            disableContinueBtn={disableOtpContinueBtn}
            showVerifyLaterBtn={showVerifyLaterBtn}
            continueClickHandler={() => {}}
          />
        </div>
      </div>
    </AnimationView>
  );
};

export default OtpVerification;
