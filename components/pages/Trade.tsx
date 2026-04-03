import React, { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import {
  ArrowLeft,
  ArrowUp,
  BellPlus,
  BellRing,
  Bitcoin,
  ChevronRight,
  CirclePlay,
  Dot,
  Info,
  MoveDown,
  RotateCw,
  Settings,
  X,
} from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Image from "next/image";

const Trade = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { setHideNavHeaderBar, pageBackHandler, language } = useAppContext();
  const [priceRangeTabValue, setPriceRangeTabValue] = useState("Daily");

  const priceRangeList = useMemo(() => {
    return [
      {
        label: language.Trade["Daily"],
        value: "Daily",
      },
      {
        label: language.Trade["Weekly"],
        value: "Weekly",
      },
      {
        label: language.Trade["Monthly"],
        value: "Monthly",
      },
      {
        label: language.Trade["Yearly"],
        value: "Yearly",
      },
    ];
  }, [language]);
  const [alertTabValue, setAlertTabValue] = useState("Sell");
  const alertFilterList = useMemo(() => {
    return [
      {
        label: language.Trade["Sell"],
        value: "Sell",
      },
      {
        label: language.Trade["Buy"],
        value: "Buy",
      },
    ];
  }, [language]);
  const [alertPricePercentage, setAlertPricePercentage] = useState([
    "10%",
    "5%",
    "4%",
    "3%",
    "2%",
    "1%",
    "0.5%",
  ]);
  const [newsTabValue, setNewsTabValue] = useState("Headlines");
  const newsFilterList = useMemo(() => {
    return [
      {
        label: language.Trade["Headlines"],
        value: "Headlines",
      },
      {
        label: language.Trade["Reports"],
        value: "Reports",
      },
    ];
  }, [language]);
  const [newsList, setNewsList] = useState([
    {
      news: "Gold safe haven status questioned as selloff continues in precious metals",
      date: "26 Mar 2026, 12:51",
      image: "",
    },
    {
      news: "Additional central banks to buy gold on geopolitical risks, WGC says",
      date: "24 Mar 2026, 07:46",
      image: "",
    },
    {
      news: "Why aren't rising geoplitical risks driving gold prices higher?",
      date: "20 Mar 2026, 08:37",
      image: "",
    },
  ]);

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col px-4 py-4 gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0">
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
            <Bitcoin size={18} />
            <p>Gold</p>
          </div>
          <div className="flex items-center gap-2">
            <BellPlus size={18} />
            <Checkbox checked={true} className={"rounded-lg"} />
          </div>
        </div>
        <div className="h-[50vh] w-full"></div>
        <Card
          style={{
            boxShadow: "none",
          }}
        >
          <CardContent className="px-4 flex flex-col gap-3">
            <div className="flex w-full ">
              <div
                style={{
                  backgroundColor: `var(--colorError)`,
                  color: "var(--colorBackgroundPrimary)",
                }}
                className="w-1/2 flex flex-col gap-0 pl-5 py-2 rounded-l-4xl relative"
              >
                <p>{language.Trade["Sell"]}</p>
                <p>4731.20</p>

                <p
                  style={{
                    backgroundColor: "var(--colorBackground)",
                    color: "var(--colorText)",
                  }}
                  className="absolute -right-7 px-4 rounded-2xl text-sm top-5"
                >
                  0.5
                </p>
              </div>
              <div
                style={{
                  backgroundColor: `var(--colorPrimary)`,
                  color: "var(--colorBackgroundPrimary)",
                }}
                className="w-1/2 flex flex-col gap-1 items-end pr-5 py-2 rounded-r-4xl"
              >
                <p>{language.Trade["Buy"]}</p>
                <p>4731.70</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
              >
                {language.Trade["Troy_Ounces"]}
              </p>
              <div className="flex items-center gap-1">
                <Input
                  value={0.1}
                  style={{
                    backgroundColor: "var(--colorBackground)",
                  }}
                />
                <Settings
                  size={35}
                  style={{
                    backgroundColor: "var(--colorBackground)",
                  }}
                  className="p-1 rounded-lg"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1">
                <Info size={13} />
                <p className="text-xs font-bold">
                  {language.Trade["Margin_required"]}
                </p>
              </div>
              <div className="flex items-center gap-0">
                <p
                  style={{
                    color: "var(--colorError)",
                  }}
                >
                  $0
                </p>
                <Dot
                  style={{
                    color: "var(--colorTextSecondary)",
                  }}
                />
                <p
                  style={{
                    color: "var(--colorPrimary)",
                  }}
                >
                  $2.36
                </p>
                <p
                  style={{
                    color: "var(--colorTextSecondary)",
                    margin: "0px 8px",
                  }}
                >
                  /
                </p>
                <p
                  style={{
                    color: "var(--colorTextSecondary)",
                  }}
                >
                  $1942.10
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex items-center justify-between mx-3 mt-4">
          <p className="font-bold text-sm ">{language.Trade["Price_range"]}</p>
          <div className="flex items-center gap-2">
            <p
              className="text-sm"
              style={{
                color: "var(--colorPrimary)",
              }}
            >
              +1.40%
            </p>
            <div className="flex items-center">
              <ArrowUp
                size={15}
                style={{
                  color: "var(--colorPrimary)",
                }}
              />
              <p
                className="text-sm"
                style={{
                  color: "var(--colorTextSecondary)",
                }}
              >
                65.22
              </p>
            </div>
          </div>
        </div>
        <Card
          style={{
            boxShadow: "none",
          }}
        >
          <CardContent className="flex flex-col gap-3 px-4">
            <Tabs
              value={priceRangeTabValue}
              onValueChange={setPriceRangeTabValue}
              className={"w-full"}
            >
              <TabsList className="w-full">
                {priceRangeList?.map((item: any) => {
                  return (
                    <TabsTrigger
                      value={item?.value}
                      className="text-xs font-bold"
                      key={item?.value}
                    >
                      {item?.label}
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <p className="text-xs">4661.57</p>
                <p className="text-xs">4747.57</p>
              </div>
              <Progress value={80} className="w-full" />
              <div className="flex items-center justify-between">
                <p className="text-xs">{language.Trade["Low"]}</p>
                <p className="text-xs">{language.Trade["High"]}</p>
              </div>
            </div>
            <div className="flex flex-col gap-1 mt-5">
              <div className="flex items-center justify-between">
                <p
                  style={{
                    color: "var(--colorError)",
                  }}
                  className="text-[18px]"
                >
                  27%
                </p>
                <p
                  style={{
                    color: "var(--colorPrimary)",
                  }}
                  className="text-[18px]"
                >
                  73%
                </p>
              </div>
              <div className="flex gap-1">
                <div
                  className="w-[27%] h-1.5 rounded-xl"
                  style={{
                    backgroundColor: "var(--colorError)",
                  }}
                ></div>
                <div
                  className="w-[73%] h-1.5 rounded-xl"
                  style={{
                    backgroundColor: "var(--colorPrimary)",
                  }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">{language.Trade["Sellers"]}</p>
                <p className="text-xs">{language.Trade["Buyers"]}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Accordion
          multiple={false}
          className="max-w-lg"
          defaultValue={["shipping"]}
        >
          <AccordionItem value="shipping">
            <AccordionTrigger
              style={{
                textDecoration: "none",
              }}
              className="font-bold text-sm mx-3"
            >
              {language.Trade["Trades"]}
            </AccordionTrigger>
            <AccordionContent>
              <Card
                className="py-3"
                style={{
                  boxShadow: "none",
                }}
              >
                <CardContent className="flex items-center justify-between px-4">
                  <div className="flex flex-col">
                    <p
                      style={{
                        backgroundColor: "var(--colorPrimary)",
                        color: "white",
                      }}
                      className="px-1 text-sm w-fit rounded-xs"
                    >
                      +0.1
                    </p>
                    <div className="flex items-center">
                      <p className="text-xs">5177.85</p>
                      <Dot
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      />
                      <p className="flex items-center text-xs">
                        4732.31{" "}
                        <MoveDown
                          size={10}
                          style={{
                            color: "var(--colorError)",
                          }}
                        />
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <p
                      style={{
                        color: "var(--colorError)",
                      }}
                      className="text-sm"
                    >
                      -$44.55
                    </p>
                    <X size={16} />
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Accordion
          multiple={false}
          className="max-w-lg"
          defaultValue={["shipping"]}
        >
          <AccordionItem value="shipping">
            <AccordionTrigger
              style={{
                textDecoration: "none",
              }}
              className="font-bold text-sm mx-3"
            >
              {language.Trade["Alerts"]}
            </AccordionTrigger>
            <AccordionContent className={"flex flex-col gap-3"}>
              <Card
                className="py-3"
                style={{
                  boxShadow: "none",
                }}
              >
                <CardContent className="flex flex-col px-4">
                  <Tabs
                    value={alertTabValue}
                    onValueChange={setAlertTabValue}
                    className={"w-full"}
                  >
                    <TabsList className="w-full">
                      {alertFilterList?.map((item: any) => {
                        return (
                          <TabsTrigger
                            value={item?.value}
                            className="text-xs font-bold"
                            key={item?.value}
                          >
                            {item?.label}
                          </TabsTrigger>
                        );
                      })}
                    </TabsList>
                  </Tabs>

                  <Carousel
                    opts={{
                      align: "start",
                      startIndex: alertPricePercentage?.length - 2,
                    }}
                    className="w-full"
                  >
                    <CarouselContent className="px-5 flex items-center gap-3">
                      {alertPricePercentage?.map((item: any) => {
                        return (
                          <CarouselItem
                            key={`-${item}`}
                            className="basis-1/5 flex justify-center my-2 rounded-none p-0"
                            style={{
                              borderColor: "blue",
                            }}
                          >
                            <Card
                              className="py-3 w-full font-bold"
                              style={{
                                backgroundColor: "#ffd6e0",
                                boxShadow: "none",
                                color: "var(--colorError)",
                              }}
                            >
                              <CardContent className="px-4">
                                -{item}
                              </CardContent>
                            </Card>
                          </CarouselItem>
                        );
                      })}
                      <CarouselItem
                        className="basis-1/5 flex items-center p-0"
                        key={"bell"}
                      >
                        <div
                          style={{
                            backgroundColor: "var(--colorBackground)",
                          }}
                          className="w-full flex items-center justify-center h-fit py-2.5 rounded-lg"
                        >
                          <BellRing />
                        </div>
                      </CarouselItem>
                      {alertPricePercentage?.toReversed()?.map((item: any) => {
                        return (
                          <CarouselItem
                            key={`-${item}`}
                            className="basis-1/5 flex justify-center my-2 p-0"
                          >
                            <Card
                              className="py-3 w-full font-bold"
                              style={{
                                backgroundColor: "#f0f8ff",
                                boxShadow: "none",
                                color: "var(--colorPrimary)",
                              }}
                            >
                              <CardContent className="px-4">
                                +{item}
                              </CardContent>
                            </Card>
                          </CarouselItem>
                        );
                      })}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                </CardContent>
              </Card>
              <Card
                className="py-3"
                style={{
                  border: 0,
                  boxShadow: "none",
                }}
              >
                <CardContent className="px-4 flex items-center justify-between">
                  <div className="flex gap-2 items-center ">
                    <p
                      style={{
                        backgroundColor: "var(--colorPrimary)",
                        color: "white",
                      }}
                      className="px-2 text-sm w-fit rounded-md"
                    >
                      {language.Trade["Buy"]}
                    </p>
                    <div className="flex flex-col">
                      <p>2772.88</p>
                      <div className="flex items-center gap-1 text-xs">
                        <div
                          style={{
                            width: "10px",
                            height: "10px",
                            backgroundColor: "var(--colorSuccess)",
                          }}
                          className="rounded-sm"
                        ></div>
                        03 Feb 2025 09:07
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <RotateCw size={16} />
                    <X size={18} />
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion
          multiple={false}
          className="max-w-lg"
          defaultValue={["shipping"]}
        >
          <AccordionItem value="shipping">
            <AccordionTrigger
              style={{
                textDecoration: "none",
              }}
              className="font-bold text-sm mx-3"
            >
              {language.Trade["Market_info"]}
            </AccordionTrigger>
            <AccordionContent className={"flex flex-col gap-3"}>
              <Card
                className="py-3"
                style={{
                  boxShadow: "none",
                }}
              >
                <CardContent className="flex flex-col px-4 gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p>{language.Trade["Trading_hours"]}</p>
                      <p
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      >
                        (your local time)
                      </p>
                    </div>
                    <div className="flex flex-col items-end">
                      <p>
                        <span
                          style={{
                            color: "var(--colorTextSecondary)",
                          }}
                        >
                          Mon{" "}
                        </span>
                        03:30 - 00:00
                      </p>
                      <p>
                        <span
                          style={{
                            color: "var(--colorTextSecondary)",
                          }}
                        >
                          Tue-Fri{" "}
                        </span>
                        00:00 - 02:29
                      </p>
                      <p>03:30 - 00:00</p>
                      <p>
                        <span
                          style={{
                            color: "var(--colorTextSecondary)",
                          }}
                        >
                          Sat{" "}
                        </span>
                        00:00 - 02:29
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <p>{language.Trade["Minimum_size"]}</p>
                    <p>0.01</p>
                  </div>
                  <div className="flex items-start justify-between">
                    <p>{language.Trade["Currency"]}</p>
                    <p>USD</p>
                  </div>
                  <div className="flex items-start justify-between">
                    <p className="text-left leading-snug">
                      {language.Trade["Overnight_funding_adjustment"]}{" "}
                      <CirclePlay size={18} className="inline align-middle" />
                    </p>

                    <div className="flex flex-col items-end gap-8">
                      <div className="flex items-center gap-3">
                        <div>
                          <p
                            style={{
                              color: "var(--colorTextSecondary)",
                            }}
                          >
                            {language.Trade["Long"]}
                          </p>
                          <p
                            style={{
                              color: "var(--colorTextSecondary)",
                            }}
                          >
                            {language.Trade["Short"]}
                          </p>
                          <p
                            style={{
                              color: "var(--colorTextSecondary)",
                            }}
                          >
                            {language.Trade["Time"]}
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <p>-0.016%</p>
                          <p>+0.0077%</p>
                          <p>02:30</p>
                        </div>
                      </div>
                      <p
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                        className="text-xs text-end"
                      >
                        {language.Trade["funding_adjustment_disclaimer"]}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-1">
                      <p>{language.Trade["Leverage"]}</p>
                      <CirclePlay size={18} />
                    </div>
                    <div className="flex flex-col items-end">
                      <p>200:1</p>
                      <p
                        style={{
                          color: "var(--colorPrimary)",
                        }}
                      >
                        {language.Trade["How_to_change"]}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-1">
                      <p>{language.Trade["Dynamic_spread"]}</p>
                      <CirclePlay size={18} />
                    </div>
                    <p>0.5</p>
                  </div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-1">
                      <p>{language.Trade["Type"]}</p>
                      <CirclePlay size={18} />
                    </div>
                    <p>CFD</p>
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="flex items-center justify-between mx-3">
          <p className="font-bold text-sm ">{language.Trade["Latest_news"]}</p>
          <ChevronRight
            size={18}
            style={{
              color: "var(--colorTextSecondary)",
            }}
          />
        </div>
        <Card
          style={{
            boxShadow: "none",
          }}
        >
          <CardContent className="flex flex-col gap-3 px-4 ">
            <Tabs
              value={newsTabValue}
              onValueChange={setNewsTabValue}
              className={"w-full"}
            >
              <TabsList className="w-fit">
                {newsFilterList?.map((item: any) => {
                  return (
                    <TabsTrigger
                      value={item?.value}
                      className="text-xs font-bold"
                      key={item?.value}
                    >
                      {item?.label}
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>
            {newsList?.map((item: any, index: any) => {
              return (
                <div key={index} className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold">{item?.news}</p>
                    <p
                      style={{
                        color: "var(--colorTextSecondary)",
                      }}
                    >
                      {item?.date}
                    </p>
                  </div>
                  {item?.image && <Image src={item.image} alt="" />}
                </div>
              );
            })}
            <div className="flex justify-center">
              <Button
                variant={"link"}
                style={{
                  color: "var(--colorPrimary)",
                  textDecoration: "none",
                }}
                className={"w-fit"}
              >
                {language.Trade["Show_all"]}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2 mx-3">
          <p className="font-bold text-sm ">{language.Trade["About"]}</p>
          <p>
            China, Australia, the USA, South Africa, Russia, Peru and Indoesia
            are the world's largest producers of gold. India, China, the USA,
            Turkey, Saudi Arabia, Russia and the UAE are the top buyers of gold
            jewellery. Gold futures are traded on COMEX, one of the two
            divisions of the New York Mercantile Exchange (NYMEX). COMEX deals
            solely with metal trading. 50% of the above-ground gold is in
            jewellery, 40% is investments, 10% in industry. It is widely used in
            electronics and high technology. Gold is a good electrical
            conductor, has a high level of corrosion and chemical resistance.
          </p>
        </div>
      </div>
    </AnimationView>
  );
};

export default Trade;
