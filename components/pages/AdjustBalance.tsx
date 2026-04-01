import React, { useEffect, useState } from "react";
import AnimationView from "../common/AnimationView";
import { useAppContext } from "@/lib/AppContext";
import { DollarSign, MessageCircleMore, X } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";

const AdjustBalance = () => {
  const [isVisible, setIsVisible] = useState(true);
  const {
    language,
    selectedAccount,
    accountsList,
    setAccountsList,
    setActiveTab,
    accountTab,
  } = useAppContext();
  const [balance, setBalance] = useState("0");

  const clickHandler = () => {
    let arr = accountsList[accountTab] || [];
    arr = arr.map((item: any) => {
      if (item?.login == selectedAccount?.login) {
        return { ...item, balance: Number(balance) };
      }
      return item;
    });
    setAccountsList({ ...accountsList, [accountTab]: [...arr] });
    setIsVisible(false);
    setTimeout(() => {
      setActiveTab((value: any) => {
        return { prev: value?.current, current: value?.prev };
      });
    }, 300);
  };

  useEffect(() => {
    if (selectedAccount?.balance) {
      setBalance(`${selectedAccount?.balance}`);
    }
  }, []);

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col py-4 px-4 gap-5 h-full">
        <div className=" relative">
          <p className="text-center font-bold text-sm">
            {language.Accounts["Adjust_balance"]}
          </p>
          <div className="flex items-center justify-end gap-2 absolute right-0 top-0">
            <MessageCircleMore size={18} />
            <X
              size={18}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setActiveTab((value: any) => {
                    return { prev: value?.current, current: value?.prev };
                  });
                }, 300);
              }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2 flex-1 justify-center">
          <Card className="py-0">
            <CardContent className="px-0 flex flex-col">
              <p className="px-3 py-2 bg-blue-300 text-center text-xs">
                {language.Accounts["adjust_balance_message"]}
              </p>
              <div className="px-3 py-2 flex flex-col items-center gap-2">
                <p className="font-bold">
                  {language.Accounts["Available_funds"]}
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
                    value={balance}
                    onChange={(e) => {
                      setBalance(e.target.value);
                    }}
                  />
                  <InputGroupAddon>
                    <DollarSign />
                  </InputGroupAddon>
                </InputGroup>
                <Slider
                  max={100000}
                  step={1}
                  onValueChange={(e) => setBalance(`${e}`)}
                  className="w-full my-2 [&_[data-slot=slider-range]]:bg-blue-500"
                  style={{
                    backgroundColor: "red",
                    color: "red",
                  }}
                  value={[Number(balance)]}
                />
              </div>
            </CardContent>
          </Card>
          <Button
            variant="default"
            style={{
              backgroundColor: `var(--colorPrimary)`,
            }}
            className={"w-full"}
            onClick={clickHandler}
          >
            {language.Accounts["Continue"]}
          </Button>
        </div>
      </div>
    </AnimationView>
  );
};

export default AdjustBalance;
