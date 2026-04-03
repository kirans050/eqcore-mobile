import React, { useState } from "react";
import AnimationView from "../common/AnimationView";
import ComponentHeader from "./Header";
import { Smartphone } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import ComponentFooter from "./Footer";
import { useAppContext } from "@/lib/AppContext";

const PhoneVerification = ({
  items,
  setRegistrationStep,
  setCountrySelected,
  countrySelected,
  phoneNumber,
  setPhoneNumber,
  disablePhoneContinueBtn,
  showVerifyLaterBtn,
}: any) => {
  const [isVisible, setIsVisible] = useState(true);
  const { language, pageBackHandler } = useAppContext();
  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col py-4 px-4 gap-5 h-full">
        <ComponentHeader
          pageBackHandler={pageBackHandler}
          showBackArrow={false}
          goBack={() => {}}
          setIsVisible={setIsVisible}
        />
        <div className="flex flex-col items-center gap-1 justify-between grow">
          <div className="w-full flex flex-col items-center gap-1">
            <Smartphone size={40} />
            <p className="text-center text-sm font-semibold">
              {language.Registration["Enter_your_phone_number"]}
            </p>
            <p className="text-center text-xs">
              {language.Registration["one_time_passcode_message"]}
            </p>
            <div className="flex items-center gap-1 justify-start w-full">
              <Select
                items={items}
                onValueChange={(value: string | null) =>
                  setCountrySelected(value)
                }
                value={countrySelected}
              >
                <SelectTrigger className="w-full max-w-25">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {items.map((item: any) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <InputGroup>
                <InputGroupInput
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  onKeyDown={(e) => {
                    if (!countrySelected) {
                      e.preventDefault();
                      return;
                    }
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
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                  }}
                />
                <InputGroupAddon>
                  {countrySelected && <p>+971</p>}
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
          <ComponentFooter
            continueClickHandler={() => setRegistrationStep("otp")}
            disableContinueBtn={disablePhoneContinueBtn}
            showVerifyLaterBtn={showVerifyLaterBtn}
          />
        </div>
      </div>
    </AnimationView>
  );
};

export default PhoneVerification;
