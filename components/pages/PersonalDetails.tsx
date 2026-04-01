import React, { useMemo, useState } from "react";
import AnimationView from "../common/AnimationView";
import { Card, CardContent } from "../ui/card";
import { ArrowLeft } from "lucide-react";
import { useAppContext } from "@/lib/AppContext";
import { Button } from "../ui/button";

const PersonalDetails = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { setActiveTab, language, setHideHeader, setHideNavBar } =
    useAppContext();
  const personlDetailsArr = useMemo(() => {
    return [
      {
        label: language.PersonalDetails["Email"],
        value: "prkayy@gmail.com",
      },
      {
        label: language.PersonalDetails["date_of_birth"],
        value: "7 september 1984",
      },
      {
        label: language.PersonalDetails["Address"],
        value: "18b Street 3 vila, mirdit, United Arab Emirates",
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
                setActiveTab((value: any) => {
                  return { prev: value?.current, current: value?.prev };
                });
              }, 300);
            }}
          />
          <p className="font-bold text-xs text-center">
            {language.PersonalDetails["Personal_details"]}
          </p>
        </div>
        <div className="flex flex-col gap-3 mt-2 flex-1 relative items-center">
          <p
            style={{
              color: "var(--colorTextSecondary)",
            }}
            className="text-sm text-center"
          >
            {language.PersonalDetails["Personl_details_disclaimer"]}
          </p>
          {personlDetailsArr?.map((item: any) => {
            return (
              <Card
                className="py-2 w-full"
                style={{
                  backgroundColor: "var(--form-backgroundColor)",
                  color: "var(--colorTextSecondary)",
                }}
                key={item.value}
              >
                <CardContent className="px-4">
                  <p className="text-[10px]">{item?.label}</p>
                  <p>{item?.value}</p>
                </CardContent>
              </Card>
            );
          })}
          <Button
            variant="outline"
            style={{
              backgroundColor: `var(--colorBackground)`,
              boxShadow: "none",
              border: "0",
              color: "var(--colorPrimary)",
            }}
            className={"absolute bottom-0"}
            onClick={() => {
              setHideNavBar(true);
              setHideHeader(true);
              setActiveTab((value: any) => ({
                prev: value?.current,
                current: "Help",
              }));
            }}
          >
            {language.PersonalDetails["Contact_us"]}
          </Button>
        </div>
      </div>
    </AnimationView>
  );
};

export default PersonalDetails;
