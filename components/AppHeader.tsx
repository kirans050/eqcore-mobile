"use client";

import {
  Mail,
  ChevronDown,
  CircleUserRound,
  ArrowLeft,
  ChevronRight,
  CircleDollarSign,
  Calendar,
  UsersRound,
  CircleUser,
  ChartPie,
  WalletMinimal,
  Settings,
  FolderDown,
  FileChartColumn,
  LockKeyhole,
  MessageSquareHeart,
  Info,
  User,
  Sheet,
  ReceiptText,
  Handshake,
  History,
} from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useMemo, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const SectionComponent = ({ item }: any) => {
  return (
    <div
      className="flex justify-between items-center"
      onClick={() => {
        if (item?.onClick) {
          item?.onClick();
        }
      }}
    >
      <div className="flex items-center gap-2 w-3/5">
        {item?.icon}
        <p className="text-xs font-bold">{item?.mainLabel}</p>
      </div>
      <div
        className={`flex items-center w-2/5 ${item?.descriptionLabel ? "justify-end" : "justify-end"}`}
      >
        {item?.descriptionLabel && (
          <p
            className="text-[9px] truncate"
            style={{ color: "var(--colorTextSecondary)" }}
          >
            {item?.descriptionLabel}
          </p>
        )}
        <ChevronRight
          size={18}
          style={{ color: "var(--colorTextSecondary)" }}
          className="flex-shrink-0"
        />
      </div>
    </div>
  );
};

export default function AppHeader() {
  const {
    headerCollapsed,
    openSidebar,
    setOpenSidebar,
    language,
    setAccountSelected,
    accountsList,
    accountTab,
    setAccountTab,
    openAccountModal,
    setOpenAccountModal,
    selectedAccount,
    pageNextHandler,
    setHideNavHeaderBar,
  } = useAppContext();

  const firstSection = useMemo(() => {
    return [
      {
        icon: <CircleDollarSign size={18} />,
        mainLabel: `${accountTab == "Live" ? language.Header["Switch_to_demo"] : language.Header["Switch_to_real_money"]}`,
        descriptionLabel: "",
        onClick: () => {
          if (accountTab == "Live") {
            let acc = accountsList["Demo"][0] || {};
            if (acc != undefined && Object?.keys(acc)?.length) {
              setAccountSelected(acc?.login);
              setAccountTab("Demo");
            }
          } else {
            let acc = accountsList["Live"][0] || {};
            if (acc != undefined && Object?.keys(acc)?.length) {
              setAccountSelected(acc?.login);
              setAccountTab("Live");
            }
          }
        },
      },
      {
        icon: <Calendar size={18} />,
        mainLabel: language.Header[`Economic_calendar`],
        descriptionLabel: "",
        onClick: () => {
          setHideNavHeaderBar({
            navBar: true,
            header: true,
          });
          pageNextHandler("EconomicCalender");
        },
      },
    ];
  }, [
    pageNextHandler,
    language,
    setAccountTab,
    setAccountSelected,
    accountsList,
    accountTab,
    setHideNavHeaderBar,
  ]);

  const secondSection = useMemo(() => {
    let arr = [];
    if (accountTab == "Live") {
      arr.push(
        {
          icon: (
            <div className="relative">
              <User size={18} />
              <Info
                size={14}
                style={{
                  color: `var(--colorError)`,
                }}
                className="absolute -top-1 -right-1.5"
              />
            </div>
          ),
          mainLabel: language.Header[`account_status`],
          descriptionLabel: "",
        },
        {
          icon: <UsersRound size={18} />,
          mainLabel: language.Header[`My_accounts`],
          descriptionLabel: "Account (CFD)",
          onClick: () => {
            setHideNavHeaderBar({
              navBar: false,
              header: true,
            });
            pageNextHandler("MyAccounts");
          },
        },
      );
    } else {
      arr.push({
        icon: <UsersRound size={18} />,
        mainLabel: language.Header[`My_accounts`],
        descriptionLabel: "Demo - Account 1",
        onClick: () => {
          setHideNavHeaderBar({
            navBar: false,
            header: true,
          });
          pageNextHandler("MyAccounts");
        },
      });
    }

    arr.push(
      {
        icon: <CircleUser size={18} />,
        mainLabel: language.Header[`Personal_details`],
        descriptionLabel: "",
        onClick: () => {
          setHideNavHeaderBar({
            navBar: false,
            header: true,
          });
          pageNextHandler("PersonalDetails");
        },
      },
      {
        icon: <ChartPie size={18} />,
        mainLabel: language.Header[`Trading_analytics`],
        descriptionLabel: "",
        onClick: () => {
          setHideNavHeaderBar({
            navBar: false,
            header: true,
          });
          pageNextHandler("TradingAnalytics");
        },
      },
      {
        icon: <WalletMinimal size={18} />,
        mainLabel: language.Header[`Payments`],
        descriptionLabel: "",
      },
      {
        icon: <Settings size={18} />,
        mainLabel: language.Header[`Settings`],
        descriptionLabel: "",
      },
    );
    return arr;
  }, [accountTab, pageNextHandler, setHideNavHeaderBar]);

  const thirdSection = useMemo(() => {
    let arr = [
      {
        icon: <FolderDown size={18} />,
        mainLabel: language.Header[`My_requests`],
        descriptionLabel: "",
      },
      {
        icon: <FileChartColumn size={18} />,
        mainLabel: language.Header[`Reports`],
        descriptionLabel: "",
      },
    ];

    if (accountTab == "Live") {
      arr.splice(1, 0, {
        icon: <Sheet size={18} />,
        mainLabel: language.Header[`Statements`],
        descriptionLabel: "",
      });

      arr.push(
        {
          icon: <ReceiptText size={18} />,
          mainLabel: language.Header[`Terms_and_Policies`],
          descriptionLabel: "",
        },
        {
          icon: <Handshake size={18} />,
          mainLabel: language.Header[`My_rebates`],
          descriptionLabel: "",
        },
      );
    }
    return arr;
  }, [accountTab]);

  const [fourthSection, setFourthSection] = useState([
    {
      icon: <LockKeyhole size={18} />,
      mainLabel: language.Header[`Privacy_information`],
      descriptionLabel: "",
    },
    {
      icon: <MessageSquareHeart size={18} />,
      mainLabel: language.Header[`Leave_feedback`],
      descriptionLabel: "",
    },
    {
      icon: <Info size={18} />,
      mainLabel: language.Header[`About_us`],
      descriptionLabel: "",
    },
  ]);

  return (
    <header
      className="flex h-15 shrink-0 items-center justify-between px-4"
      style={{
        backgroundColor: "var(--colorHeaderBg)",
        boxShadow: "var(--colorShadow)",
        borderBottom: "1px solid var(--colorBorder)",
      }}
    >
      <div className="flex items-center gap-2">
        <div className="relative" onClick={() => setOpenSidebar(true)}>
          <CircleUserRound size={20} />
          {accountTab == "Demo" && (
            <span
              className="absolute -bottom-2.5 -left-1.5 rounded-full px-1.5 py-0.5 text-[8px] font-bold"
              style={{
                backgroundColor: "var(--colorBadgeDemo)",
                color: "#fff",
              }}
            >
              {language.Header["Demo"]}
            </span>
          )}
        </div>

        {headerCollapsed && (
          <div
            className="flex items-center gap-1"
            onClick={() => setOpenAccountModal(true)}
          >
            <ChevronDown
              className="h-4 w-4"
              style={{ color: "var(--colorTextSecondary)" }}
            />
            <div>
              <div className="text-sm font-semibold">$1,019.18</div>
              <div
                className="text-[10px]"
                style={{ color: "var(--colorPrimary)" }}
              >
                +$19.21
              </div>
            </div>
          </div>
        )}
      </div>

      <Mail size={20} />

      <Drawer direction={"left"} open={openSidebar} modal={false}>
        <DrawerContent
          style={{
            borderRadius: 0,
            height: "calc(100dvh - 47.5px)",
            backgroundColor: "var(--colorBackground)",
          }}
        >
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col gap-2 px-2 pt-4 h-full overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowLeft size={17} onClick={() => setOpenSidebar(false)} />
                <p className="font-bold text-[11px]">
                  Prakash Kumar{" "}
                  {accountTab == "Demo" && (
                    <span
                      className="p-0.5 px-1 rounded-sm"
                      style={{
                        backgroundColor: "var(--colorBadgeDemo)",
                        color: "#fff",
                      }}
                    >
                      {language.Header["Demo"]}
                    </span>
                  )}
                </p>
              </div>
              <p
                className="text-[11px] font-bold"
                style={{ color: `var(--colorPrimary)` }}
              >
                {language.Header["Log_out"]}
              </p>
            </div>
            <div className="flex-1 overflow-auto px-2">
              <div className="flex w-full gap-4">
                <Card className="w-1/2 py-4">
                  <CardContent className="px-4 flex flex-col justify-between  gap-3">
                    <Mail size={15} />
                    <p className="text-xs font-bold">
                      {language.Header["Inbox"]}
                    </p>
                  </CardContent>
                </Card>
                <Card className="w-1/2 py-4">
                  <CardContent className="px-4 flex flex-col justify-between gap-3">
                    <Mail size={15} />
                    <p className="text-xs font-bold">
                      {language.Header["Get_help"]}
                    </p>
                  </CardContent>
                </Card>
              </div>
              <Card className="py-4 mt-3">
                <CardContent className="px-4 flex flex-col gap-4">
                  {firstSection?.map((item, index) => {
                    return <SectionComponent item={item} key={index} />;
                  })}
                </CardContent>
              </Card>
              <Card className="py-4 mt-3">
                <CardContent className="px-4 flex flex-col gap-4">
                  {secondSection?.map((item, index) => {
                    return <SectionComponent item={item} key={index} />;
                  })}
                </CardContent>
              </Card>
              <Card className="py-4 mt-3">
                <CardContent className="px-4 flex flex-col gap-4">
                  {thirdSection?.map((item, index) => {
                    return <SectionComponent item={item} key={index} />;
                  })}
                </CardContent>
              </Card>
              <Card className="py-4 mt-3">
                <CardContent className="px-4 flex flex-col gap-4">
                  {fourthSection?.map((item, index) => {
                    return <SectionComponent item={item} key={index} />;
                  })}
                </CardContent>
              </Card>
              <p
                className="text-center text-xs mt-3"
                style={{ color: "var(--colorTextSecondary)" }}
              >
                {language.Header["Version"]} 3.25.0
              </p>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer
        direction={"top"}
        open={openAccountModal}
        onOpenChange={(e) => {
          if (e == false) {
            setOpenAccountModal(e);
          }
        }}
      >
        <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-fit data-[vaul-drawer-direction=top]:max-h-fit">
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div
            className="flex flex-col gap-2 px-2 py-4 h-full overflow-hidden rounded-b-2xl"
            style={{
              backgroundColor: "var(--colorBackground)",
            }}
          >
            <div className="flex items-center flex-col relative">
              <p className="text-[10px]">{language.Accounts["Available"]}</p>
              <p className="font-bold text-base">${selectedAccount?.balance}</p>
              <History className="absolute right-0 top-2" size={18} />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <p className="text-xs">{language.Accounts["Equity"]}</p>
                <p className="text-xs">{selectedAccount?.equity}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs">{language.Accounts["pl"]}</p>
                <p
                  className="text-xs"
                  style={{
                    color:
                      selectedAccount?.pl == 0
                        ? "var(--colorText)"
                        : selectedAccount?.pl > 0
                          ? "var(--colorPrimary)"
                          : "var(--colorError)",
                  }}
                >
                  {`${selectedAccount?.pl == 0 ? "" : selectedAccount?.pl > 0 ? "+" : "-"}$${Math.abs(selectedAccount?.pl)}`}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <p className="text-xs">{language.Accounts["Margin"]}</p>
                  <Info size={10} />
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-xs">${selectedAccount?.margin}</p>
                  <p className="text-xs">{selectedAccount?.free_margin}%</p>
                </div>
              </div>
            </div>
            {accountTab == "Demo" ? (
              <div className="flex flex-col gap-2">
                <Button
                  variant="default"
                  style={{
                    backgroundColor: `var(--colorPrimary)`,
                  }}
                  className={"w-full"}
                >
                  {language.Accounts["Switch_to_real_money"]}
                </Button>
                <Button
                  variant="outline"
                  className={"w-full bg-transparent"}
                  onClick={() => {
                    setHideNavHeaderBar({
                      navBar: true,
                      header: true,
                    });
                    pageNextHandler("AdjustBalance");
                  }}
                >
                  {language.Accounts["Adjust_balance"]}
                </Button>
                <Button
                  variant="outline"
                  className={"w-full bg-transparent"}
                  onClick={() => {
                    setHideNavHeaderBar({
                      navBar: false,
                      header: true,
                    });
                    pageNextHandler("MyAccounts");
                    setOpenAccountModal(false);
                  }}
                >
                  {language.Accounts["Switch_accounts"]}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {/* <Button
                  variant="default"
                  style={{
                    backgroundColor: `var(--colorPrimary)`,
                  }}
                  className={"w-full"}
                >
                  {language.Accounts["Switch_to_real_money"]}
                </Button> */}
                <div
                  className="flex items-center gap-1 px-2 py-1 rounded-lg"
                  style={{
                    background: "var(--form-backgroundColor)",
                  }}
                >
                  <Info size={12} />
                  <p className="text-xs">
                    {
                      language.Accounts[
                        "Please_complete_your_identity_verification"
                      ]
                    }
                  </p>
                </div>
                <Button
                  variant="outline"
                  className={"w-full bg-transparent"}
                  style={{
                    borderColor: "var(--colorPrimary)",
                  }}
                  onClick={() => {
                    setHideNavHeaderBar({
                      navBar: true,
                      header: true,
                    });
                    pageNextHandler("kyc");
                    setOpenAccountModal(false);
                  }}
                >
                  {language.Accounts["Upload"]}
                </Button>
                <Button
                  variant="outline"
                  className={"w-full bg-transparent"}
                  onClick={() => {
                    setHideNavHeaderBar({
                      navBar: false,
                      header: true,
                    });
                    pageNextHandler("MyAccounts");
                    setOpenAccountModal(false);
                  }}
                >
                  {language.Accounts["Switch_accounts"]}
                </Button>
              </div>
            )}
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  );
}
