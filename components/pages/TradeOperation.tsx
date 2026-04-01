import React, { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import { useAppContext } from "@/lib/AppContext";
import {
  ArrowLeft,
  Banknote,
  Bitcoin,
  Building,
  ChartCandlestick,
  Check,
  ChevronRight,
  CirclePile,
  FileChartColumn,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogHeader } from "../ui/dialog";
import { Button } from "../ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";

const TradeOperation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [leverageVisible, setLeverageVisible] = useState(false);
  const { language, setActiveTab } = useAppContext();
  const [modeType, setModeType] = useState("Normal");
  const [oneTapTrading, setOneTapTrading] = useState(false);
  const [oneClickModal, setOneClickModal] = useState(false);
  const leverageList = useMemo(() => {
    return [
      {
        name: language.Accounts["Currencies"],
        value: "Currencies",
        icon: <Banknote size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 30, 50, 100, 200, 300, 500],
      },
      {
        name: language.Accounts["Indices"],
        value: "Indices",
        icon: <ChartCandlestick size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 50, 100, 200, 300, 500],
      },
      {
        name: language.Accounts["Commodities"],
        value: "Commodities",
        icon: <CirclePile size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 50, 100, 200, 300, 500],
      },
      {
        name: language.Accounts["Shares"],
        value: "Shares",
        icon: <Building size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 33],
      },
      {
        name: language.Accounts["Cryptocurrencies"],
        value: "Cryptocurrencies",
        icon: <Bitcoin size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 50, 100],
      },
      {
        name: language.Accounts["Bonds"],
        value: "Bonds",
        icon: <FileChartColumn size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 30, 50, 100, 200],
      },
      {
        name: language.Accounts["Interest_rates"],
        value: "Interest rates",
        icon: <Banknote size={18} />,
        leverages: [1, 2, 3, 4, 5, 10, 20, 30, 50, 100, 200],
      },
    ];
  }, [language]);
  const [openLeverageDrawer, setOpenLeverageDrawer] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Currencies");
  const [defaultLeverageSelected, setDefaultLeverageSelected] = useState<any>({
    Currencies: 200,
    Indices: 200,
    Commodities: 200,
    Shares: 20,
    Cryptocurrencies: 20,
    Bonds: 200,
    "Interest rates": 200,
  });
  const [leverageValue, setLeverageValue] = useState(200);
  return (
    <>
      <AnimationView animation="rightToLeft" isVisible={isVisible}>
        <div
          className="flex flex-col px-4 py-4 gap-3"
          style={{
            backgroundColor: `var(--colorBackground)`,
            display: isVisible ? "flex" : "none",
          }}
        >
          <div className="relative">
            <ArrowLeft
              className="absolute"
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
            <p className="font-bold text-xs text-center">
              {language.Accounts["Trading_settings"]}
            </p>
          </div>
          <Card className="py-3 mt-2">
            <CardContent className="px-4">
              <RadioGroup value={modeType} onValueChange={setModeType}>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <p className="text-sm font-bold">
                        {language.Accounts["Normal_mode"]}
                      </p>
                      <p
                        className="text-xs"
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      >
                        {language.Accounts["Normal_mode_description"]}
                      </p>
                    </div>
                    <RadioGroupItem value="Normal" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <p className="text-sm font-bold">
                        {language.Accounts["Hedging_mode"]}
                      </p>
                      <p
                        className="text-xs"
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      >
                        {language.Accounts["Hedging_mode_description"]}
                      </p>
                    </div>
                    <RadioGroupItem value="Hedging" />
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          <Card className="py-3">
            <CardContent className="px-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-bold">
                      {language.Accounts["One_tap_trading"]}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--colorTextSecondary)",
                      }}
                    >
                      {language.Accounts["one_tap_trading_description"]}
                    </p>
                  </div>
                  <Switch
                    checked={oneTapTrading}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setOneClickModal(true);
                        return;
                      }

                      setOneTapTrading(false);
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="py-3">
            <CardContent
              className="px-4"
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setLeverageVisible(true);
                }, 300);
              }}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-bold">
                      {language.Accounts["Leverage"]}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--colorTextSecondary)",
                      }}
                    >
                      {language.Accounts["leverage_description"]}
                      <span
                        className="ml-1"
                        style={{
                          color: "var(--colorPrimary)",
                        }}
                      >
                        {language.Accounts["here"]}
                      </span>
                      .
                    </p>
                  </div>
                  <ChevronRight
                    style={{ color: "var(--colorTextSecondary)" }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AnimationView>

      <AnimationView animation="rightToLeft" isVisible={leverageVisible}>
        <div
          className="flex flex-col px-4 py-4 gap-3"
          style={{
            backgroundColor: `var(--colorBackground)`,
            display: leverageVisible ? "flex" : "none",
          }}
        >
          <div className="relative">
            <ArrowLeft
              className="absolute"
              size={18}
              onClick={() => {
                setLeverageVisible(false);
                setTimeout(() => {
                  setIsVisible(true);
                }, 300);
              }}
            />
            <p className="font-bold text-xs text-center">
              {language.Accounts["Leverage"]}
            </p>
          </div>
          <div className="flex flex-col gap-2 mt-2">
            {leverageList?.map((item: any) => {
              return (
                <Card
                  className="py-3"
                  key={item.value}
                  onClick={() => {
                    setLeverageValue(defaultLeverageSelected[item?.value]);
                    setSelectedCategory(item?.value);
                    setOpenLeverageDrawer(true);
                  }}
                >
                  <CardContent className="px-4 flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      {item?.icon}
                      <p className="font-bold">{item?.name}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <p
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                        className="text-xs"
                      >
                        {defaultLeverageSelected[item?.value]}:1
                      </p>
                      <ChevronRight
                        size={15}
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </AnimationView>

      <Dialog
        open={oneClickModal}
        onOpenChange={(e) => {
          if (e == false) {
            setOneClickModal(false);
          }
        }}
      >
        <DialogContent showCloseButton={false} className={""}>
          <div className="flex flex-col gap-2 items-center">
            <p className="text-base font-bold">
              {language.Accounts["Attention"]}
            </p>
            <p
              style={{
                color: "var(--colorTextSecondary)",
              }}
              className="text-sm text-center"
            >
              {language.Accounts["one_tap_trading_disclalimer"]}
            </p>
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              onClick={() => {
                setOneClickModal(false);
              }}
              className={"w-full"}
            >
              {language.Accounts["Cancel"]}
            </Button>
            <Button
              variant="outline"
              className={"w-full"}
              style={{
                borderColor: `var(--colorPrimary)`,
              }}
              onClick={() => {
                setOneTapTrading(true);
                setOneClickModal(false);
              }}
            >
              {language.Accounts["Enable"]}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Drawer
        open={openLeverageDrawer}
        onOpenChange={(e) => {
          if (e == false) {
            setOpenLeverageDrawer(e);
          }
        }}
      >
        <DrawerContent
          className="max-w-none w-screen h-[45vh] p-2 data-[vaul-drawer-direction=bottom]:max-h-[45vh] data-[vaul-drawer-direction=bottom]:h-[45vh] [&_[data-vaul-drawer-direction=bottom]/drawer-content]:hidden "
          style={{
            borderRadius: 0,
            background: "#e1dbdb",
            padding: "0px",
          }}
        >
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col h-full overflow-hidden">
            <div
              className="px-2 flex justify-end"
              style={{
                borderBottom: "1px solid #c2bebe",
              }}
            >
              <Button
                variant={"outline"}
                style={{
                  color: "var(--colorPrimary)",
                  background: "transparent",
                  borderWidth: 0,
                  boxShadow: "none",
                }}
                onClick={() => {
                  setDefaultLeverageSelected((prev: any) => ({
                    ...prev,
                    [selectedCategory]: leverageValue,
                  }));
                  setOpenLeverageDrawer(false);
                }}
              >
                {language.Accounts["Done"]}
              </Button>
            </div>
            <div className="flex flex-col gap-3 overflow-auto h-full py-3">
              {(
                (
                  leverageList?.find((item: any) => {
                    if (item?.value == selectedCategory) {
                      return item;
                    }
                  }) || {}
                )?.leverages || []
              )?.map((item: any) => {
                return (
                  <div
                    key={item}
                    style={{
                      color: item == leverageValue ? "var(--colorPrimary)" : "",
                    }}
                    className="flex items-center gap-1 justify-center"
                    onClick={() => setLeverageValue(item)}
                  >
                    <Check
                      size={15}
                      style={{
                        opacity: item == leverageValue ? 1 : 0,
                      }}
                    />
                    {item}:1
                  </div>
                );
              })}
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default TradeOperation;
