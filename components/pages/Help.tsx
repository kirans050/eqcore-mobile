import React, { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import {
  ArrowLeft,
  ChevronRight,
  MessageCircleMore,
  MessageSquareCheck,
  MessagesSquare,
  Phone,
} from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import { Card, CardContent } from "../ui/card";

const Help = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { setActiveTab, language, setHideHeader, setHideNavBar } =
    useAppContext();

  const helpList = useMemo(() => {
    return [
      {
        label: language.Help["Live_Chat"],
        value: "Live Chat",
        icon: <MessageCircleMore size={18} />,
      },
      {
        label: language.Help["Call_us"],
        value: "Call us",
        icon: <Phone size={18} />,
      },
      {
        label: language.Help["Messenger"],
        value: "Messenger",
        icon: <MessagesSquare size={18} />,
      },
      {
        label: language.Help["Whatsapp"],
        value: "Whatsapp",
        icon: <MessagesSquare size={18} />,
      },
    ];
  }, [language]);
  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div
        className="flex flex-col px-4 py-4 gap-3 h-full"
        style={{
          backgroundColor: `var(--colorBackground)`,
        }}
      >
        <div className="relative">
          <ArrowLeft
            className="absolute"
            size={18}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setHideHeader(false);
                setHideNavBar(false);
                setActiveTab((value: any) => {
                  return { prev: value?.current, current: value?.prev };
                });
              }, 300);
            }}
          />
          <p className="font-bold text-xs text-center">
            {language.Help["Get_help"]}
          </p>
        </div>
        <div className="flex flex-col mt-2 gap-2">
          <p className="text-sm font-bold">
            {language.Help["Have_a_question"]}
          </p>
          <Card
            className="py-5"
            style={{
              border: 0,
              boxShadow: "none",
            }}
          >
            <CardContent className="px-5 flex flex-col gap-3">
              {helpList?.map((item: any) => {
                return (
                  <div
                    key={item?.value}
                    className="flex items-center gap-2 relative"
                  >
                    {item?.icon}
                    <p className="text-sm font-bold">{item?.label}</p>
                    <ChevronRight
                      size={18}
                      style={{
                        color: "var(--colorTextSecondary)",
                      }}
                      className="absolute right-0"
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>
          <p
            className="text-sm font-bold"
            style={{
              marginTop: 10,
            }}
          >
            {language.Help["Self_help"]}
          </p>
          <Card
            className="py-5"
            style={{
              border: 0,
              boxShadow: "none",
            }}
          >
            <CardContent className="px-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 relative">
                <div className="flex gap-2 items-center">
                  <MessageSquareCheck />
                  <div className="flex flex-col">
                    <p className="text-sm font-bold">
                      {language.Help["Knowledge_Base_and_FAQs"]}
                    </p>
                    <p
                      style={{
                        color: "var(--colorTextSecondary)",
                      }}
                    >
                      {language.Help["self_help_description"]}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  style={{
                    color: "var(--colorTextSecondary)",
                  }}
                  className=""
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimationView>
  );
};

export default Help;
