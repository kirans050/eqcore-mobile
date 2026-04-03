import { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import { useAppContext } from "@/lib/AppContext";
import {
  ArrowLeft,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Pen,
  Settings2,
  Trash,
  WalletMinimal,
  Warehouse,
  X,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import CreateAccount from "../accounts/CreateAccount";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { Input } from "../ui/input";

const AccountDetailsCard = ({
  item,
  language,
  tabSelected,
  KycVerified,
  setHideNavHeaderBar,
  pageNextHandler,
}: any) => {
  const userDetails = useMemo(() => {
    return [
      {
        label: language.Accounts["Available"],
        value: `$${item?.balance}`,
      },
      {
        label: language.Accounts["Equity"],
        value: `$${item?.equity}`,
      },
      {
        label: language.Accounts["pl"],
        value: `${item?.pl == 0 ? "" : item?.pl > 0 ? "+" : "-"}$${Math.abs(item?.pl)}`,
        color:
          item?.pl == 0
            ? "var(--colorText)"
            : item?.pl > 0
              ? "var(--colorPrimary)"
              : "var(--colorError)",
      },
      {
        label: language.Accounts["Margin"],
        value: `$${item?.margin}`,
      },
      {
        label: "free_margin",
        value: `(${item?.free_margin}%)`,
        color: `var(--colorTextSecondary)`,
      },
    ];
  }, [language, item]);
  return (
    <div
      className="pl-7 pr-4 py-4"
      style={{
        backgroundColor: "var(--colorBackground)",
      }}
    >
      {tabSelected == "Demo" || (tabSelected == "Live" && KycVerified) ? (
        <div className="flex flex-col gap-2">
          {userDetails?.map((item, index) => {
            return (
              <div
                className={`flex items-center ${item?.label == "free_margin" ? "justify-end" : "justify-between"}`}
                key={index}
              >
                {item?.label == "free_margin" ? null : <p>{item?.label}</p>}

                <p style={{ ...(item?.color ? { color: item?.color } : {}) }}>
                  {item?.value}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-3 pl-3 py-1">
          <div className={`flex items-center justify-between`}>
            <p>{language.Accounts["Available"]}</p>
            <p>$0</p>
          </div>
          <div
            className="flex items-center justify-between py-2 px-3 rounded-lg"
            style={{
              backgroundColor: "var(--form-backgroundColor)",
            }}
          >
            <p className="text-xs">{language.Accounts["Not_verified"]}</p>
            <Button
              variant="default"
              size={"xs"}
              onClick={() => {
                setHideNavHeaderBar({
                  navBar: true,
                  header: true,
                });
                pageNextHandler("kyc");
              }}
            >
              {language.Accounts["Verify_now"]}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

const AccountOperations = ({
  language,
  tabSelected,
  currentAccount,
  KycVerified,
  setRenameDetails,
  item,
  setRenameDrawer,
  deleteAccountHandler,
  setHideNavHeaderBar,
  pageNextHandler,
}: any) => {
  return (
    <>
      {tabSelected == "Demo" ? (
        <div
          className="flex items-center px-3 py-4 gap-5 justify-between"
          style={{
            width: "100%",
            overflowX: "auto",
          }}
        >
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              setHideNavHeaderBar({
                navBar: true,
                header: true,
              });
              pageNextHandler("AdjustBalance");
            }}
          >
            <WalletMinimal size={18} />
            <p className="text-[10px]">{language.Accounts["Adjust_balance"]}</p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              setHideNavHeaderBar({
                navBar: false,
                header: true,
              });
              pageNextHandler("TradeOperation");
            }}
          >
            <Settings2 size={18} />
            <p className="text-[10px]">{language.Accounts["Trade_options"]}</p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              setRenameDetails({
                login: item?.login,
                name: item?.name,
                type: tabSelected,
              });
              setRenameDrawer(true);
            }}
          >
            <Pen size={18} />
            <p className="text-[10px]">{language.Accounts["Rename"]}</p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              if (!currentAccount) {
                deleteAccountHandler(item?.login, tabSelected);
              }
            }}
          >
            <Trash
              size={18}
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            />
            <p
              className="text-[10px]"
              style={{
                color: currentAccount ? "var(--colorTextSecondary)" : "",
              }}
            >
              {language.Accounts["Close_Account"]}
            </p>
          </div>
        </div>
      ) : (
        <div
          className="flex items-center px-3 py-4 gap-5 justify-between"
          style={{
            width: "100%",
            overflowX: "auto",
          }}
        >
          <div className="flex flex-col items-center min-w-fit">
            <Warehouse
              size={18}
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            />
            <p
              className="text-[10px]"
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            >
              {language.Accounts["Deposit"]}
            </p>
          </div>
          <div className="flex flex-col items-center min-w-fit">
            <ArrowLeftRight
              size={18}
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            />
            <p
              className="text-[10px]"
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            >
              {language.Accounts["Transfer"]}
            </p>
          </div>
          <div className="flex flex-col items-center min-w-fit">
            <WalletMinimal
              size={18}
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            />
            <p
              className="text-[10px]"
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            >
              {language.Accounts["Withdraw"]}
            </p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              setHideNavHeaderBar({
                navBar: false,
                header: true,
              });
              pageNextHandler("TradeOperation");
            }}
          >
            <Settings2 size={18} />
            <p className="text-[10px]">{language.Accounts["Trade_options"]}</p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              setRenameDetails({
                login: item?.login,
                name: item?.name,
                type: tabSelected,
              });
              setRenameDrawer(true);
            }}
          >
            <Pen size={18} />
            <p className="text-[10px]">{language.Accounts["Rename"]}</p>
          </div>
          <div
            className="flex flex-col items-center min-w-fit"
            onClick={() => {
              if (!currentAccount) {
                deleteAccountHandler(item?.login, tabSelected);
              }
            }}
          >
            <Trash
              size={18}
              style={{
                color: !KycVerified ? "var(--colorTextSecondary)" : "",
              }}
            />
            <p
              className="text-[10px]"
              style={{
                color: currentAccount ? "var(--colorTextSecondary)" : "",
              }}
              onClick={() => {}}
            >
              {language.Accounts["Close_Account"]}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

const MyAccounts = () => {
  const {
    language,
    accountsList,
    accountTab,
    setAccountTab,
    accountSelected,
    setAccountSelected,
    KycVerified,
    setHideNavHeaderBar,
    setAccountsList,
    pageBackHandler,
    pageNextHandler,
  } = useAppContext();
  const [isVisible, setIsVisible] = useState(true);
  const accountType = useMemo(() => {
    return [
      {
        label: language.Accounts["Live"],
        value: "Live",
      },
      {
        label: language.Accounts["Demo"],
        value: "Demo",
      },
    ];
  }, [language]);

  const [accordianSelected, setAccordianSelected] = useState<any>({
    Live: [],
    Demo: [],
  });
  const [tabSelected, setTabSelected] = useState(accountTab);
  const [openCreateAccountModal, setOpenCreateAccountModal] = useState(false);

  const [showCompleteRegistrationDrawer, setShowCompleteRegistrationDrawer] =
    useState(false);
  const [renameDrawer, setRenameDrawer] = useState(false);
  const [renameDetails, setRenameDetails] = useState<any>({
    login: 0,
    name: "",
    type: "",
  });
  const renameSaveHandler = () => {
    let arr = accountsList[renameDetails?.type];
    arr = arr.map((item: any) => {
      if (item?.login == renameDetails?.login) {
        return { ...item, name: renameDetails?.name };
      }
      return item;
    });
    setAccountsList((prev: any) => ({
      ...prev,
      [renameDetails?.type]: [...arr],
    }));
    setRenameDrawer(false);
  };
  const deleteAccountHandler = (login: any, type: any) => {
    let arr = accountsList[type];
    arr = arr.filter((item: any) => item?.login != login);
    setAccountsList((prev: any) => ({ ...prev, [type]: [...arr] }));
  };

  return (
    <>
      {!openCreateAccountModal ? (
        <AnimationView animation="rightToLeft" isVisible={isVisible}>
          <div
            className="flex flex-col px-4 py-4 gap-3"
            style={{
              backgroundColor: `var(--colorBackground)`,
            }}
          >
            <div className="flex items-center justify-center relative">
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
                className="absolute left-0 top-0"
              />
              <p className="text-xs font-bold">
                {language.Accounts["My_accounts"]}
              </p>
            </div>
            <div>
              <Tabs value={tabSelected} onValueChange={setTabSelected}>
                <TabsList
                  className="mx-4 mt-3 mb-3 w-[calc(100%-32px)]"
                  style={{
                    background: `var(--form-backgroundColor)`,
                  }}
                >
                  {accountType.map((item) => (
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
              <Accordion
                multiple={false}
                className="max-w-lg"
                onValueChange={(e) => {
                  let tab = tabSelected;
                  setAccordianSelected((prev: any) => {
                    return {
                      Live: [],
                      Demo: [],
                      [tab]: e,
                    };
                  });
                }}
                value={accordianSelected[tabSelected]}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  rowGap: 10,
                }}
              >
                {(accountsList[tabSelected] || [])?.map(
                  (item: any, index: any) => {
                    return (
                      <Card key={index} className="py-0">
                        <CardContent className="px-0">
                          <AccordionItem value={`${item?.login}`}>
                            <AccordionTrigger
                              style={{
                                textDecoration: "none",
                              }}
                              className={"AccordionTrigger px-3"}
                            >
                              <div className="flex items-center justify-between w-full">
                                <div className="flex gap-2 items-center">
                                  {accordianSelected[tabSelected][0] ==
                                  item?.login ? (
                                    <ChevronUp
                                      className=" shrink-0 group-data-[state=closed]:hidden group-data-[state=open]:block"
                                      size={22}
                                    />
                                  ) : (
                                    <ChevronDown
                                      className=" shrink-0 group-data-[state=closed]:block group-data-[state=open]:hidden"
                                      size={22}
                                    />
                                  )}

                                  <div className="flex flex-col">
                                    <p
                                      style={{
                                        color: `var(--colorTextSecondary)`,
                                      }}
                                    >
                                      {tabSelected == "Live"
                                        ? language.Accounts["Live"]
                                        : language.Accounts["Demo"]}
                                      :{" "}
                                      <span
                                        className="font-bold"
                                        style={{
                                          color: `var(--colorText)`,
                                        }}
                                      >
                                        {item?.name}
                                      </span>
                                    </p>
                                    <p
                                      style={{
                                        color: `var(--colorTextSecondary)`,
                                      }}
                                    >
                                      {item?.type}
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  {accordianSelected[tabSelected][0] ==
                                  item?.login ? (
                                    <>
                                      {item?.login == accountSelected ? (
                                        <span
                                          className="p-0.5 px-1 rounded-sm text-xs"
                                          style={{
                                            backgroundColor:
                                              "var(--colorBadgeDemo)",
                                            color: "#fff",
                                          }}
                                        >
                                          {language.Accounts["Active"]}
                                        </span>
                                      ) : (
                                        <span
                                          className="p-0.5 px-1 rounded-sm text-xs"
                                          style={{
                                            backgroundColor:
                                              "var(--colorPrimary)",
                                            color: "#fff",
                                          }}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setAccountSelected(item?.login);
                                            setAccountTab(tabSelected);
                                          }}
                                        >
                                          {language.Accounts["Switch_to"]}
                                        </span>
                                      )}
                                    </>
                                  ) : (
                                    <>
                                      {accountSelected == item?.login ? (
                                        <div className="flex flex-col items-end">
                                          <p>
                                            {item?.balance == 0
                                              ? `$0`
                                              : `$${item?.balance?.toFixed(2)}`}
                                          </p>
                                          <span
                                            className="p-0.5 px-1 rounded-sm text-xs"
                                            style={{
                                              backgroundColor:
                                                "var(--colorBadgeDemo)",
                                              color: "#fff",
                                            }}
                                          >
                                            {language.Accounts["Active"]}
                                          </span>
                                        </div>
                                      ) : (
                                        <div>
                                          <p>
                                            {item?.balance == 0
                                              ? `$0`
                                              : `$${item?.balance?.toFixed(2)}`}
                                          </p>
                                        </div>
                                      )}
                                    </>
                                  )}
                                </div>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className={"py-0"}>
                              <AccountDetailsCard
                                item={item}
                                language={language}
                                KycVerified={KycVerified}
                                tabSelected={tabSelected}
                                setHideNavHeaderBar={setHideNavHeaderBar}
                                pageNextHandler={pageNextHandler}
                              />
                              <AccountOperations
                                tabSelected={tabSelected}
                                language={language}
                                currentAccount={item?.login == accountSelected}
                                KycVerified={KycVerified}
                                setRenameDetails={setRenameDetails}
                                item={item}
                                setRenameDrawer={setRenameDrawer}
                                deleteAccountHandler={deleteAccountHandler}
                                pageNextHandler={pageNextHandler}
                                setHideNavHeaderBar={setHideNavHeaderBar}
                              />
                            </AccordionContent>
                          </AccordionItem>
                        </CardContent>
                      </Card>
                    );
                  },
                )}
              </Accordion>
              <Button
                variant="outline"
                style={{
                  backgroundColor: `var(--colorBackground)`,
                  borderColor: `var(--colorPrimary)`,
                  color: `var(--colorPrimary)`,
                }}
                className={"w-full mt-3"}
                onClick={() => {
                  if (tabSelected == "Live") {
                    setShowCompleteRegistrationDrawer(true);
                  } else {
                    setHideNavHeaderBar({
                      navBar: true,
                      header: true,
                    });
                    setOpenCreateAccountModal(true);
                  }
                }}
              >
                {tabSelected == "Live"
                  ? language.Accounts["Add_Live_account"]
                  : language.Accounts["Add_Demo_account"]}
              </Button>
            </div>
          </div>
        </AnimationView>
      ) : (
        <CreateAccount setOpenCreateAccountModal={setOpenCreateAccountModal} />
      )}

      <Drawer
        open={showCompleteRegistrationDrawer}
        onOpenChange={(e) => {
          if (e == false) {
            setShowCompleteRegistrationDrawer(e);
          }
        }}
        dismissible={false}
        modal={false}
      >
        <DrawerContent
          className="max-w-none w-screen h-dvh p-2 data-[vaul-drawer-direction=bottom]:max-h-screen data-[vaul-drawer-direction=bottom]:h-dvh [&_[data-vaul-drawer-direction=bottom]/drawer-content]:hidden "
          style={{
            borderRadius: 0,
            background: "transparent",
          }}
        >
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col gap-1 h-dvh justify-center items-center relative">
            <Card
              style={{
                border: 0,
                boxShadow: "none",
              }}
            >
              <CardContent className="flex flex-col gap-2">
                <p className="text-base font-bold text-center">
                  {language.Accounts["Complete_registration"]}
                </p>
                <p className="text-sm font-medium text-center">
                  {language.Accounts["registration_description"]}
                </p>
                <div className="w-full flex flex-col gap-2">
                  <Button
                    variant="default"
                    style={{
                      backgroundColor: `var(--colorPrimary)`,
                    }}
                    className={"w-full"}
                    onClick={() => {
                      setHideNavHeaderBar({
                        navBar: true,
                        header: true,
                      });
                      pageNextHandler("kyc");
                    }}
                  >
                    {language.Accounts["Complete_registration"]}
                  </Button>
                  <Button
                    variant="outline"
                    className={"w-full"}
                    onClick={() => setShowCompleteRegistrationDrawer(false)}
                  >
                    {language.Accounts["Later"]}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer
        open={renameDrawer}
        onOpenChange={(e) => {
          if (e == false) {
            setRenameDrawer(e);
          }
        }}
      >
        <DrawerContent className="max-w-none w-screen h-fit p-2 data-[vaul-drawer-direction=bottom]:max-h-fit data-[vaul-drawer-direction=bottom]:h-fit [&_[data-vaul-drawer-direction=bottom]/drawer-content]:hidden ">
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col gap-3 relative pt-2">
            <p className="font-bold text-center">
              {language.Accounts["Edit_account_name"]}
            </p>
            <Input
              type="text"
              onChange={(e) =>
                setRenameDetails((prev: any) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              value={renameDetails?.name}
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                className={"flex-1"}
                onClick={() => setRenameDrawer(false)}
              >
                {language.Accounts["Cancel"]}
              </Button>
              <Button
                variant="default"
                style={{
                  backgroundColor: `var(--colorPrimary)`,
                }}
                className={"flex-1"}
                onClick={renameSaveHandler}
              >
                {language.Accounts["Save"]}
              </Button>
            </div>
            <X
              size={18}
              className="absolute right-0"
              onClick={() => setRenameDrawer(false)}
            />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default MyAccounts;
