import React, { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import {
  ArrowLeft,
  Bitcoin,
  Calendar as CalendarIcon,
  CalendarRange,
  ChartCandlestick,
  ChevronDownIcon,
  ChevronRight,
  Info,
  ListFilter,
  X,
} from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent } from "../ui/card";
import { PieChart, Pie, Label } from "recharts";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

const TradeCards = () => {
  const { setHideNavHeaderBar, pageNextHandler } = useAppContext();
  return (
    <Card
      className="py-2 w-full"
      onClick={() => {
        setHideNavHeaderBar({
          navBar: true,
          header: true,
        });
        pageNextHandler("TradeDetails");
      }}
    >
      <CardContent className="px-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Bitcoin size={22} />
          <div className="flex flex-col">
            <p className="font-bold text-xs">Gold</p>
            <p
              className="text-[10px]"
              style={{ color: "var(--colorTextSecondary)" }}
            >
              10 Mar 2026 16:03
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <p
            className="font-bold text-xs"
            style={{
              color: "var(--colorError)",
            }}
          >
            -$0.75
          </p>
          <ChevronRight
            style={{ color: "var(--colorTextSecondary)" }}
            size={18}
          />
        </div>
      </CardContent>
    </Card>
  );
};

const SymbolCards = () => {
  return (
    <Card className="py-4 w-[30%]">
      <CardContent className="px-5 w-full flex flex-col items-center gap-1 relative">
        <Bitcoin size={20} />
        <p className="font-bold">Gold</p>
        <p
          className="text-xs"
          style={{
            color: "var(--colorError)",
          }}
        >
          -$0.75
        </p>
        <p
          className="absolute -top-2 right-2 flex h-4 w-4 items-center justify-center text-[10px] font-bold rounded-lg"
          style={{
            backgroundColor: "var(--colorPrimary)",
            color: "white",
          }}
        >
          1
        </p>
      </CardContent>
    </Card>
  );
};

const EmptyData = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-1 items-center">
      <ChartCandlestick size={45} strokeWidth={1} className="mt-3" />
      <p className="text-sm font-bold text-center">
        {language.TradingAnalytics["Nothing_here_yet"]}
      </p>
      <p
        className="text-xs text-center"
        style={{
          color: "var(--colorTextSecondary)",
        }}
      >
        {language.TradingAnalytics["profitable_trade_description"]}
      </p>
    </div>
  );
};

function PieChartInGrid({ label }: any) {
  return (
    <div
      className="flex justify-center"
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <PieChart
        responsive
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          aspectRatio: 1,
        }}
      >
        <Pie
          data={[
            {
              name: "",
              value: 100,
              fill: "var(--colorTextSecondary)",
            },
          ]}
          dataKey="value"
          nameKey="name"
          outerRadius="100%"
          innerRadius="80%"
          isAnimationActive={true}
        />

        <Label position="center" fill="#666">
          {label}
        </Label>
      </PieChart>
    </div>
  );
}

const Overview = ({ language, setToolTip, tooltip }: any) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-bold">{language.TradingAnalytics["Overview"]}</p>
      <div className="flex items-stretch gap-3 w-full">
        <div className="flex flex-col gap-3 w-1/2" style={{}}>
          <Card className="py-4 h-1/2 bg-transparent">
            <CardContent className="flex flex-col gap-0 px-3 justify-between h-full">
              <p className="text-xs font-bold">
                {language.TradingAnalytics["Profit_loss"]}
              </p>
              <p
                className="text-xs"
                style={{
                  color: "var(--colorError)",
                }}
              >
                -$0.22
              </p>
            </CardContent>
          </Card>
          <Card className="py-4 h-1/2 bg-transparent">
            <CardContent className="flex flex-col gap-0 px-3 justify-between h-full">
              <p className="text-xs font-bold">
                {language.TradingAnalytics["total_trades"]}
              </p>
              <p className="text-xs">1</p>
            </CardContent>
          </Card>
        </div>
        <Card className="w-1/2 py-3 bg-transparent">
          <CardContent
            className="flex flex-col w-full px-3"
            style={{
              height: "100%",
            }}
          >
            <p className="flex items-center gap-1 font-bold text-xs">
              {language.TradingAnalytics["Win_rate"]}
              <Info
                size={10}
                onClick={() => {
                  setToolTip({
                    isOpen: true,
                    content: `${language.TradingAnalytics["Profitable_trades"]} + ${language.TradingAnalytics["Total_trades"]}`,
                  });
                }}
              />
            </p>

            <PieChartInGrid label={"0%"} />
          </CardContent>
        </Card>
      </div>
      <Card className="py-4 h-1/2 bg-transparent">
        <CardContent className="flex flex-col gap-3 px-3 justify-between h-full">
          <p className="font-bold text-xs">
            {language.TradingAnalytics["Trade_sentiment"]}
          </p>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <p
                className="text-[10px]"
                style={{
                  color: "var(--colorTextSecondary)",
                }}
              >
                {language.TradingAnalytics["Short"]}
              </p>
              <p
                className="text-[10px]"
                style={{
                  color: "var(--colorTextSecondary)",
                }}
              >
                {language.TradingAnalytics["Long"]}
              </p>
            </div>
            <Progress
              value={100}
              className="w-full [&_[data-slot=progress-indicator]]:bg-blue-500"
            />
            <div className="flex justify-between items-center">
              <p
                style={{
                  color: "var(--colorError)",
                }}
              >
                0
              </p>
              <p
                style={{
                  color: "var(--colorPrimary)",
                }}
              >
                1
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const AverageHoldingTime = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-bold">
        {language.TradingAnalytics["Average_holding_time"]}
      </p>
      <Card className="py-0 h-1/2 bg-transparent">
        <CardContent className="flex px-3 justify-between h-full">
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Profitable"]}
            </p>
            <p className="font-bold text-xs">00s</p>
          </div>
          <Separator orientation="vertical" className="bg-gray-300" />
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Loss_making"]}
            </p>
            <p className="font-bold text-xs">01m</p>
          </div>
          <Separator orientation="vertical" className="bg-gray-300" />
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Combined"]}
            </p>
            <p className="font-bold text-xs">01m</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const AverageReturn = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-bold">{language.TradingAnalytics["Average_return"]}</p>
      <Card className="py-0 h-1/2 bg-transparent">
        <CardContent className="flex px-3 justify-between h-full">
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Profitable"]}
            </p>
            <p className="font-bold text-xs">$0</p>
          </div>
          <Separator orientation="vertical" className="bg-gray-300" />
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Loss_making"]}
            </p>
            <p
              className="font-bold text-xs"
              style={{
                color: "var(--colorError)",
              }}
            >
              -$0.22
            </p>
          </div>
          <Separator orientation="vertical" className="bg-gray-300" />
          <div className="flex flex-col gap-2 items-center w-1/3 py-3">
            <p
              className="text-xs"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.TradingAnalytics["Combined"]}
            </p>
            <p
              className="font-bold text-xs"
              style={{
                color: "var(--colorError)",
              }}
            >
              -$0.22
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const FundingAdjustments = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-1 font-bold">
        {language.TradingAnalytics["Funding_adjustments"]} <Info size={13} />
      </p>
      <Card className="py-3 h-1/2 bg-transparent">
        <CardContent className="flex px-3 justify-between h-full">
          <p
            className="text-xs"
            style={{
              color: "var(--colorTextSecondary)",
            }}
          >
            {language.TradingAnalytics["Profitable"]}
          </p>
          <p
            className="font-bold text-xs"
            style={{
              color: "var(--colorError)",
            }}
          >
            -$0.75
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

const TopTradesByProfit = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <p className="flex items-center gap-1 font-bold self-start">
        {language.TradingAnalytics["Top_trades_by_profit"]}
      </p>
      <EmptyData language={language} />
    </div>
    // <TradeCards />
  );
};

const TopTradesByLoss = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <p className="flex items-center gap-1 font-bold self-start">
        {language.TradingAnalytics["Top_trades_by_loss"]}
      </p>
      <div></div>
      <TradeCards />
      {/* <EmptyData language={language} /> */}
    </div>
  );
};

const MostPofitableMarkets = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <p className="flex items-center gap-1 font-bold self-start">
        {language.TradingAnalytics["Most_profitable_markets"]}
      </p>
      <EmptyData language={language} />
    </div>
    // <TradeCards />
  );
};

const LeastPofitableMarkets = ({ language }: any) => {
  return (
    <div className="flex flex-col gap-3 items-center">
      <p className="flex items-center gap-1 font-bold self-start">
        {language.TradingAnalytics["Least_profitable_markets"]}
      </p>
      {/* <EmptyData language={language} /> */}
      <div className="flex items-center w-full gap-3">
        <SymbolCards />
      </div>
    </div>
  );
};

const MostPopularWithOtherTraders = ({ language }: any) => {
  const filters = useMemo(() => {
    return [
      {
        label: language.TradingAnalytics["Trading_volume"],
        value: "Trading volume",
      },
      {
        label: language.TradingAnalytics["Number_of_trades"],
        value: "Number of trades",
      },
    ];
  }, [language]);

  const tradingVoume = useMemo(() => {
    return [
      {
        label: "Gold",
        value: "$90,000,000,000+",
      },
      {
        label: "US100",
        value: "$20,000,000,000+",
      },
      {
        label: "US30",
        value: "$10,000,000,000+",
      },
      {
        label: "Oil-crude",
        value: "$8,000,000,000+",
      },
      {
        label: "DE40",
        value: "$3,000,000,000+",
      },
    ];
  }, [language]);

  const NumberOfTrades = useMemo(() => {
    return [
      {
        label: "Gold",
        value: "6,000,000+",
      },
      {
        label: "Oil-crude",
        value: "1,000,000+",
      },
      {
        label: "US100",
        value: "800,000+",
      },
      {
        label: "Silver",
        value: "400,000+",
      },

      {
        label: "US30",
        value: "300,000+",
      },
    ];
  }, [language]);

  const [filterTab, setFilterTab] = useState(filters[0]?.value);

  const PopularTradesCard = ({ item }: any) => {
    return (
      <Card
        className="w-full py-3"
        style={{
          boxShadow: "none",
          border: 0,
        }}
      >
        <CardContent className="px-3 flex justify-between">
          <div className="flex items-center gap-1">
            <Bitcoin size={15} />
            <p className="">{item?.label}</p>{" "}
          </div>
          <div className="flex items-center gap-2">
            <p className="">{item?.value}</p>{" "}
            <Button
              variant="outline"
              style={{
                color: `var(--colorPrimary)`,
                backgroundColor: "#cfe5ff",
                border: 0,
              }}
            >
              {language.TradingAnalytics["Trade"]}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="flex items-center gap-1 font-bold">
        {language.TradingAnalytics["Most_popular_with_other_traders"]}{" "}
        <Info size={13} />
      </p>
      <Tabs value={filterTab} onValueChange={setFilterTab} className={"w-fit"}>
        <TabsList
          className="w-full"
          style={{
            background: `var(--form-backgroundColor)`,
          }}
        >
          {filters.map((item) => (
            <TabsTrigger
              key={item?.value}
              value={item?.value}
              className="flex-1"
            >
              {item?.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {filterTab == "Trading volume" ? (
        <div className="w-full flex flex-col gap-3">
          {tradingVoume.map((item, index) => (
            <PopularTradesCard key={index} item={item} />
          ))}
        </div>
      ) : (
        <div className="w-full flex flex-col gap-3">
          {NumberOfTrades.map((item, index) => (
            <PopularTradesCard key={index} item={item} />
          ))}
        </div>
      )}
      <p
        style={{
          color: "var(--colorTextSecondary)",
        }}
        className="text-xs text-center"
      >
        {language.TradingAnalytics["performance_disclaimer"]}
      </p>
    </div>
  );
};

const TradingAnalytics = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { language, accountsList, pageBackHandler, setHideNavHeaderBar } =
    useAppContext();
  const dateRange = [
    { label: "24H", value: "24H" },
    {
      label: "7D",
      value: "7D",
    },
    { label: "30D", value: "30D" },
    {
      label: "90D",
      value: "90D",
    },
    {
      label: "YTD",
      value: "YTD",
    },
    {
      label: "All",
      value: "All",
    },
    {
      label: "Calendar",
      value: <CalendarIcon size={18} />,
    },
  ];
  const [dateFilter, setDateFilter] = useState(dateRange[0]?.label);
  const [tooltip, setToolTip] = useState({
    isOpen: false,
    content: "",
  });
  const [openFilters, setOpenFilters] = useState(false);
  const filterTab = useMemo(() => {
    return [
      {
        label: language.TradingAnalytics["Live"],
        value: "Live",
      },
      {
        label: language.TradingAnalytics["Demo"],
        value: "Demo",
      },
    ];
  }, [language]);
  const [filterSelected, setFilterSelected] = useState(filterTab[0]?.value);
  const [filterAccSelected, setFilterAccSelected] = useState("All");
  const [calenderDrawer, setCalenderDrawer] = useState(false);
  const [dateSelected, setDateSelected] = useState({
    from: "20 Mar 2026",
    to: "03 Apr 2026",
  });

  const [openCalender, setOpenCalender] = useState(false);
  const [date, setDate] = React.useState<Date>();
  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col px-4 py-4 gap-3">
        <div className="flex items-center justify-between">
          <ArrowLeft
            size={18}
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
          />
          <div className="flex flex-col">
            <p className="text-xs font-bold">
              {language.TradingAnalytics["Analytics"]}
            </p>
            <p
              className="text-[10px]"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              10 - 30 Mar
            </p>
          </div>
          <ListFilter size={18} onClick={() => setOpenFilters(true)} />
        </div>
        <Tabs
          value={dateFilter}
          onValueChange={setDateFilter}
          className={"m-0"}
        >
          <TabsList className=" w-full">
            {dateRange.map((item, index) => (
              <TabsTrigger
                key={index}
                value={item?.label}
                className="flex-1"
                onClick={() => {
                  if (typeof item?.value == "object") setCalenderDrawer(true);
                }}
              >
                {item?.value}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex flex-col gap-7">
          {filterAccSelected?.includes("Live") ? (
            <EmptyData language={language} />
          ) : (
            <>
              <Overview
                language={language}
                setToolTip={setToolTip}
                tooltip={tooltip}
              />
              <AverageHoldingTime language={language} />
              <AverageReturn language={language} />
              <FundingAdjustments language={language} />
              <TopTradesByProfit language={language} />
              <TopTradesByLoss language={language} />
              <MostPofitableMarkets language={language} />
              <LeastPofitableMarkets language={language} />
            </>
          )}
          <MostPopularWithOtherTraders language={language} />
        </div>
      </div>

      <Drawer
        open={openFilters}
        onOpenChange={(e) => {
          if (e == false) {
            setOpenFilters(e);
          }
        }}
      >
        <DrawerContent className="data-[vaul-drawer-direction=bottom]:min-h-[50vh] data-[vaul-drawer-direction=bottom]:max-h-[50vh] ">
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div
            className="flex flex-col gap-3  w-full  px-3 py-4 h-[50vh]"
            style={{
              background: "var(--colorBackground)",
            }}
          >
            <div className="flex justify-center relative">
              <p className="font-bold text-sm">
                {language.TradingAnalytics["Filter"]}
              </p>
              <X
                size={18}
                className="absolute top-0 right-0"
                onClick={() => setOpenFilters(false)}
              />
            </div>
            <Tabs value={filterSelected} onValueChange={setFilterSelected}>
              <TabsList
                className="w-full"
                style={{
                  background: `var(--form-backgroundColor)`,
                }}
              >
                {filterTab.map((item) => (
                  <TabsTrigger
                    key={item?.value}
                    value={item?.value}
                    className="flex-1"
                  >
                    {item?.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="overflow-y-hidden h-full">
              <RadioGroup
                value={filterAccSelected}
                onValueChange={(val) => {
                  setFilterAccSelected(val);
                  setOpenFilters(false);
                }}
                className={"overflow-y-auto h-full"}
              >
                <div className="flex flex-col gap-3">
                  {(accountsList[filterSelected] || [])?.map(
                    (item: any, index: any) => {
                      return (
                        <Card
                          key={index}
                          className="py-2"
                          style={{
                            boxShadow: "none",
                            background:
                              filterAccSelected ==
                              `${filterSelected}-${item?.login}`
                                ? ""
                                : "transparent",
                          }}
                        >
                          <CardContent className="flex items-center justify-between px-4">
                            <div className="flex flex-col">
                              <p className="font-bold text-sm">{item?.name}</p>
                              <p
                                className="text-xs"
                                style={{
                                  color: "var(--colorTextSecondary)",
                                }}
                              >
                                {item?.type}
                              </p>
                            </div>
                            <RadioGroupItem
                              value={`${filterSelected}-${item?.login}`}
                            />
                          </CardContent>
                        </Card>
                      );
                    },
                  )}
                </div>
              </RadioGroup>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer
        open={calenderDrawer}
        onOpenChange={(e) => {
          if (e == false) {
            setCalenderDrawer(e);
          }
        }}
      >
        <DrawerContent className="data-[vaul-drawer-direction=bottom]:min-h-[50vh] data-[vaul-drawer-direction=bottom]:max-h-[50vh] ">
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div
            className="flex flex-col gap-4  w-full  px-3 py-4 h-[50vh]"
            style={{
              background: "var(--colorBackground)",
            }}
          >
            <div className="flex justify-end">
              <Button
                variant={"outline"}
                style={{
                  backgroundColor: "transparent",
                  boxShadow: "none",
                }}
              >
                {language.TradingAnalytics["Done"]}
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <p>{language.TradingAnalytics["From"]}</p>
                <div className="flex items-center gap-2">
                  <p>{dateSelected?.from}</p>
                  <ChevronRight size={18} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>{language.TradingAnalytics["To"]}</p>
                <div className="flex items-center gap-2">
                  <p>{dateSelected?.to}</p>
                  <ChevronRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <Tooltip
        open={tooltip?.isOpen}
        // onOpenChange={(e) => setToolTip({ ...tooltip, isOpen: e })}
      >
        <TooltipContent>
          <p>{tooltip?.content}</p>
        </TooltipContent>
      </Tooltip>
    </AnimationView>
  );
};

export default TradingAnalytics;
