import React, { useEffect, useState } from "react";
import AnimationView from "../common/AnimationView";
import {
  ArrowLeft,
  ChartCandlestick,
  CircleCheck,
  Eye,
  EyeOff,
  Globe,
  MessageCircleMore,
  Pencil,
  X,
} from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import { Card, CardContent } from "../ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";

const AccountType = ({
  language,
  setIsVisible,
  setHideNavHeaderBar,
  isVisible,
  setOpenCreateAccountModal,
  setIsVisible1,
  accType,
  setAccType,
}: any) => {
  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div
        className="flex flex-col px-4 py-4 gap-3 h-full"
        style={{
          backgroundColor: "var(--colorBackgroundPrimary)",
          display: isVisible ? "flex" : "none",
        }}
      >
        <div className="flex items-center justify-end gap-2">
          <MessageCircleMore size={18} />
          <X
            size={18}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setHideNavHeaderBar({
                  navBar: false,
                  header: true,
                });
                setOpenCreateAccountModal(false);
              }, 300);
            }}
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <p className="font-bold text-2xl">
            {language.Accounts["Choose_account_type"]}
          </p>
          <RadioGroup value={accType} onValueChange={setAccType}>
            <div className="flex flex-col gap-2">
              <Card
                style={{
                  backgroundColor: "var(--colorBackground)",
                  boxShadow: "none",
                }}
                onClick={() => setAccType("CFD")}
              >
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ChartCandlestick size={28} />
                    <div>
                      <p className="font-bold text-sm">
                        {language.Accounts["CFD"]}
                      </p>
                      <p
                        className="text-xs"
                        style={{
                          color: "var(--colorTextSecondary)",
                        }}
                      >
                        {language.Accounts["Amplify_returns_with_leverage"]}
                      </p>
                    </div>
                  </div>
                  <RadioGroupItem value="CFD" />
                </CardContent>
              </Card>
              <div className="flex flex-col items-stretch gap-2">
                <p
                  className="text-sm text-center"
                  style={{
                    color: "var(--colorTextSecondary)",
                  }}
                >
                  {language.Accounts["MetaTrader"]}
                </p>
                <Card
                  style={{
                    backgroundColor: "var(--colorBackground)",
                    boxShadow: "none",
                  }}
                  onClick={() => setAccType("MT4")}
                >
                  <CardContent className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ChartCandlestick size={28} />
                      <div>
                        <p className="font-bold text-sm">
                          {language.Accounts["MetaTrader_4_cfd"]}
                        </p>
                        <p
                          className="text-xs"
                          style={{
                            color: "var(--colorTextSecondary)",
                          }}
                        >
                          {
                            language.Accounts[
                              "Get_advanced_charts_and_algorithmic_trading"
                            ]
                          }
                        </p>
                      </div>
                    </div>
                    <RadioGroupItem value="MT4" />
                  </CardContent>
                </Card>
                <Card
                  style={{
                    backgroundColor: "var(--colorBackground)",
                    boxShadow: "none",
                  }}
                  onClick={() => setAccType("MT5")}
                >
                  <CardContent className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ChartCandlestick size={28} />
                      <div>
                        <p className="font-bold text-sm">
                          {language.Accounts["MetaTrader_5_cfd"]}
                        </p>
                        <p
                          className="text-xs"
                          style={{
                            color: "var(--colorTextSecondary)",
                          }}
                        >
                          {
                            language.Accounts[
                              "Get_more_tools_and_sharper_interface"
                            ]
                          }
                        </p>
                      </div>
                    </div>
                    <RadioGroupItem value="MT5" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </RadioGroup>
        </div>
        <Button
          variant="default"
          style={{
            backgroundColor: `var(--colorPrimary)`,
          }}
          className={"w-full"}
          disabled={!accType}
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => {
              setHideNavHeaderBar({
                navBar: true,
                header: true,
              });
              setIsVisible1(true);
            }, 300);
          }}
        >
          {language.Accounts["Continue"]}
        </Button>
      </div>
    </AnimationView>
  );
};

const AccountCurrency = ({
  isVisible1,
  language,
  currencyCountry,
  setCurrencyCountry,
  setIsVisible1,
  setIsVisible,
  setIsVisible2,
  setIsVisible3,
  accType,
  setAccountsList,
  accountsList,
  accountTab,
  setAccountSelected,
}: any) => {
  const [currencyList, setCurrencyList] = useState([
    {
      name: "Australian Dollar",
      currency: "AUD",
    },
    {
      name: "Euro",
      currency: "EUR",
    },
    {
      name: "Pound sterking",
      currency: "GBP",
    },
    {
      name: "Swiss Franc",
      currency: "CHF",
    },
    {
      name: "UAE Dhiram",
      currency: "AED",
    },
    {
      name: "US Dollar",
      currency: "USD",
    },
    {
      name: "Zioty",
      currency: "PLN",
    },
  ]);

  const accountCreateHandler = () => {
    setIsVisible1(false);
    if (accType == "CFD") {
      let arr = accountsList[accountTab] || [];
      let login = arr?.length ? (arr[arr?.length - 1]?.login || 0) + 1 : 1;
      let newAcc = {
        name: `Account ${(arr || 0)?.length + 1}`,
        type: "CFD",
        login: login,
        balance: 1000,
        equity: 1000,
        pl: 0,
        margin: 0,
        free_margin: 0,
      };
      arr.push(newAcc);
      setAccountSelected(login);
      setAccountsList({ ...accountsList, [accountTab]: [...arr] });
    }
    setTimeout(() => {
      if (accType == "CFD") {
        setIsVisible3(true);
      } else {
        setIsVisible2(true);
      }
    }, 300);
  };

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible1}>
      <div
        className="flex flex-col px-4 py-4 gap-3 h-full"
        style={{
          backgroundColor: "var(--colorBackgroundPrimary)",
          display: isVisible1 ? "flex" : "none",
        }}
      >
        <div className="flex items-center justify-between">
          <ArrowLeft
            size={18}
            onClick={() => {
              setIsVisible1(false);
              setTimeout(() => {
                setIsVisible(true);
              }, 300);
            }}
          />
          <MessageCircleMore size={18} />
        </div>
        <div className="flex-1 flex flex-col justify-between overflow-auto">
          <div className="flex flex-col gap-3">
            <p className="font-bold text-2xl">
              {language.Accounts["Choose_account_currency"]}
            </p>
            <div>
              <RadioGroup
                value={currencyCountry}
                onValueChange={setCurrencyCountry}
              >
                {currencyList?.map((item: any) => {
                  return (
                    <Card
                      style={{
                        backgroundColor: "var(--colorBackground)",
                        boxShadow: "none",
                      }}
                      key={item?.name}
                      onClick={() => {
                        setCurrencyCountry(item?.currency);
                      }}
                    >
                      <CardContent className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Globe size={28} />
                          <div>
                            <p className="font-bold text-sm">{item?.name}</p>
                            <p
                              className="text-xs"
                              style={{
                                color: "var(--colorTextSecondary)",
                              }}
                            >
                              {item?.currency}
                            </p>
                          </div>
                        </div>
                        <RadioGroupItem value={item?.currency} />
                      </CardContent>
                    </Card>
                  );
                })}
              </RadioGroup>
            </div>
          </div>
        </div>
        <Button
          variant="default"
          style={{
            backgroundColor: `var(--colorPrimary)`,
          }}
          className={"w-full"}
          disabled={!currencyCountry}
          onClick={accountCreateHandler}
        >
          {language.Accounts["Create_account"]}
        </Button>
      </div>
    </AnimationView>
  );
};

const AccountPassword = ({
  isVisible2,
  language,
  setIsVisible2,
  accType,
  setOpenForgotPass,
  setIsVisible1,
  setHideNavHeaderBar,
  setOpenCreateAccountModal,
}: any) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible2}>
      <div
        className="flex flex-col px-4 py-4 gap-3 h-full"
        style={{
          backgroundColor: "var(--colorBackground)",
          display: isVisible2 ? "flex" : "none",
        }}
      >
        <div className="flex items-center justify-between">
          <ArrowLeft
            size={18}
            onClick={() => {
              setIsVisible2(false);
              setTimeout(() => {
                setIsVisible1(true);
              }, 300);
            }}
          />
          <p className="font-bold">{language.Accounts["New_account"]}</p>
          <div className="flex items-center gap-2">
            <MessageCircleMore size={18} />
            <X
              size={18}
              onClick={() => {
                setIsVisible2(false);
                setTimeout(() => {
                  setHideNavHeaderBar({
                    navBar: false,
                    header: true,
                  });
                  setOpenCreateAccountModal(false);
                }, 300);
              }}
            />
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-bold text-2xl text-center">
              {language.Accounts["Enter_your_password"]}
            </p>
            <p
              className="text-sm text-center"
              style={{
                color: "var(--colorTextSecondary)",
              }}
            >
              {language.Accounts["password_description"]}
              {` ${accType} `}
              {language.Accounts["account"] + "."}{" "}
              {language.Accounts["password_access"]}
              {` ${accType} `}
              {language.Accounts["account"] + "."}
            </p>
            <div className="relative">
              <Input
                type={!showPassword ? "password" : "text"}
                placeholder={language.Accounts["Password"]}
                style={{
                  backgroundColor: "var(--colorBackgroundPrimary)",
                }}
                value={password}
                onChange={(e) => {
                  const newPassword = e.target.value;
                  setPassword(newPassword);

                  // Validate immediately
                  const isValid = passwordRegex.test(newPassword);
                  setIsPasswordValid(isValid);
                }}
              />
              {showPassword ? (
                <Eye
                  size={18}
                  className="absolute right-2 bottom-2"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <EyeOff
                  size={18}
                  className="absolute right-2 bottom-2"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
            <p
              className="text-xs font-bold text-end"
              style={{
                color: "var(--colorPrimary)",
              }}
              onClick={() => setOpenForgotPass(true)}
            >
              {language.Accounts["Forgot_password"]}
            </p>
          </div>
          <Button
            variant="default"
            style={{
              backgroundColor: `var(--colorPrimary)`,
            }}
            className={"w-full"}
            disabled={!isPasswordValid}
          >
            {language.Accounts["Create"]} {accType}{" "}
            {language.Accounts["account"]}
          </Button>
        </div>
      </div>
    </AnimationView>
  );
};

const CFDAccountResult = ({
  isVisible3,
  language,
  accType,
  currencyCountry,
  accountTab,
  setIsVisible3,
  setHideNavHeaderBar,
  setOpenCreateAccountModal,
  accountsList,
  accountSelected,
}: any) => {
  let [account, setAccount] = useState<any>({});
  useEffect(() => {
    let arr = accountsList[accountTab] || [];
    let acc: any =
      arr.find((item: any) => item?.login == accountSelected) || {};
    setAccount(acc);
  }, [accountsList, accountTab, accountSelected]);
  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible3}>
      <div
        className="flex flex-col px-4 py-4 gap-3 h-full"
        style={{
          backgroundColor: "var(--colorBackgroundPrimary)",
          display: isVisible3 ? "flex" : "none",
        }}
      >
        <div className="flex items-center justify-end gap-2">
          <MessageCircleMore size={18} />
          <X
            size={18}
            onClick={() => {
              setIsVisible3(false);
              setTimeout(() => {
                setHideNavHeaderBar({
                  navBar: false,
                  header: true,
                });
                setOpenCreateAccountModal(false);
              }, 300);
            }}
          />
        </div>
        <div className="flex flex-col gap-1 h-dvh justify-center items-center relative">
          <CircleCheck
            size={70}
            strokeWidth={"1px"}
            color={"var(--colorSuccess)"}
          />
          <p className="text-base font-bold">
            {language.Accounts["Account_created"]}
          </p>
          <div
            className="flex flex-col w-full gap-2 p-3 rounded-xl mt-2"
            style={{
              backgroundColor: "var(--colorBackground)",
            }}
          >
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.Accounts["Type"]}
              </p>
              <p className="text-xs font-bold">{accType}</p>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.Accounts["Currency"]}
              </p>
              <div className="flex gap-1 items-center">
                <Globe size={15} />
                <p className="text-xs font-bold">{currencyCountry}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.Accounts["Name"]}
              </p>
              <p className="font-bold text-xs flex gap-1 items-center">
                <span
                  style={{
                    color: "var(--colorTextSecondary)",
                  }}
                  className="font-normal"
                >
                  {accountTab} -{" "}
                </span>
                {account?.name} <Pencil size={11} />
              </p>
            </div>
          </div>
          <Button
            variant="default"
            style={{
              backgroundColor: `var(--colorPrimary)`,
            }}
            className={"w-full absolute bottom-2"}
            onClick={() => {
              setIsVisible3(false);
              setTimeout(() => {
                setHideNavHeaderBar({
                  navBar: false,
                  header: true,
                });
                setOpenCreateAccountModal(false);
              }, 300);
            }}
          >
            {language.Accounts["OK"]}
          </Button>
        </div>
      </div>
    </AnimationView>
  );
};

const CreateAccount = ({ setOpenCreateAccountModal }: any) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isVisible1, setIsVisible1] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);
  const [isVisible3, setIsVisible3] = useState(false);
  const {
    language,
    setHideNavHeaderBar,
    accountTab,
    setAccountsList,
    accountsList,
    setAccountSelected,
    accountSelected,
  } = useAppContext();
  const [accType, setAccType] = useState("");
  const [currencyCountry, setCurrencyCountry] = useState("");
  const [openForgotPass, setOpenForgotPass] = useState(false);
  return (
    <>
      <AccountType
        language={language}
        setIsVisible={setIsVisible}
        setHideNavHeaderBar={setHideNavHeaderBar}
        isVisible={isVisible}
        setOpenCreateAccountModal={setOpenCreateAccountModal}
        setIsVisible1={setIsVisible1}
        accType={accType}
        setAccType={setAccType}
      />

      <AccountCurrency
        isVisible1={isVisible1}
        language={language}
        currencyCountry={currencyCountry}
        setCurrencyCountry={setCurrencyCountry}
        setIsVisible1={setIsVisible1}
        setIsVisible={setIsVisible}
        setIsVisible2={setIsVisible2}
        setIsVisible3={setIsVisible3}
        accType={accType}
        setAccountsList={setAccountsList}
        accountsList={accountsList}
        accountTab={accountTab}
        setAccountSelected={setAccountSelected}
      />

      <AccountPassword
        isVisible2={isVisible2}
        language={language}
        setIsVisible2={setIsVisible2}
        setIsVisible1={setIsVisible1}
        accType={accType}
        setOpenForgotPass={setOpenForgotPass}
        setHideNavHeaderBar={setHideNavHeaderBar}
        setOpenCreateAccountModal={setOpenCreateAccountModal}
      />

      <CFDAccountResult
        isVisible3={isVisible3}
        language={language}
        accType={accType}
        currencyCountry={currencyCountry}
        accountTab={accountTab}
        setIsVisible3={setIsVisible3}
        setHideNavHeaderBar={setHideNavHeaderBar}
        setOpenCreateAccountModal={setOpenCreateAccountModal}
        accountsList={accountsList}
        accountSelected={accountSelected}
      />

      <Drawer
        open={openForgotPass}
        onOpenChange={(e) => {
          if (e == false) {
            setOpenForgotPass(e);
          }
        }}
        dismissible={false}
      >
        <DrawerContent
          className="max-w-none w-screen h-dvh p-2 data-[vaul-drawer-direction=bottom]:max-h-screen data-[vaul-drawer-direction=bottom]:h-dvh [&_[data-vaul-drawer-direction=bottom]/drawer-content]:hidden "
          style={{
            borderRadius: 0,
          }}
        >
          <DrawerHeader className="hidden">
            <DrawerTitle></DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col gap-1 h-dvh justify-center items-center relative">
            <CircleCheck
              size={70}
              strokeWidth={"1px"}
              color={"var(--colorSuccess)"}
            />
            <p className="text-base font-bold">
              {language.Accounts["Check_your_email"]}
            </p>
            <p
              style={{
                color: "var(--colorTextSecondary)",
              }}
              className="text-center"
            >
              {language.Accounts["forgot_password_email_instructions"]}
            </p>
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              className={"w-full absolute bottom-2"}
              onClick={() => setOpenForgotPass(false)}
            >
              {language.Accounts["Continue"]}
            </Button>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default CreateAccount;
