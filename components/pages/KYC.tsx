import {
  ChevronDown,
  ChevronRight,
  Flag,
  Focus,
  House,
  IdCard,
  RotateCcw,
  RotateCw,
  SearchIcon,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import AnimationView from "../common/AnimationView";
import { useAppContext } from "@/lib/AppContext";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Separator } from "../ui/separator";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Camera,
  CameraDirection,
  CameraResultType,
  CameraSource,
} from "@capacitor/camera";

const KycDocumentPhoto = ({
  document,
  type,
  takePhoto,
  setKycStep,
  photoRulesShown,
  setDocument,
}: any) => {
  const [rotateAngle, setRotateAngle] = useState(0);
  const { language } = useAppContext();

  return (
    <div className="flex flex-col py-4 px-4 gap-5 h-full">
      <X
        size={18}
        onClick={() => {
          if (photoRulesShown) {
            setKycStep((prev: number) => 1);
          } else {
            setKycStep((prev: number) => prev - 1);
          }
          setDocument({
            front: "",
            back: "",
          });
        }}
      />
      <div className="flex flex-1 grow flex-col gap-3 justify-between">
        <div className="flex flex-col flex-1">
          <p className="text-base font-bold text-center">
            {type == "front"
              ? language.KYC["front_document_photo"]
              : language.KYC["back_document_photo"]}
          </p>
          <div className="flex-1 w-full h-[300px]">
            {document[type] && (
              <img
                alt={"Document Identity"}
                src={document[type]}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                  transform: `rotate(${rotateAngle}deg)`,
                  transition: "transform 0.3s ease",
                }}
              />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-2">
            <RotateCw
              size={18}
              onClick={() => setRotateAngle((prev) => prev + 90)}
            />
            <RotateCcw
              size={18}
              onClick={() => setRotateAngle((prev) => prev - 90)}
            />
          </div>
          <div className="flex flex-col gap-1 px-10">
            <p className="font-bold text-base text-center">
              Residence permit/Emirates ID
            </p>
            <p className="text-xs text-center">
              {language.KYC["kyc_document_visible_info"]}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              className={"w-full"}
              onClick={async () => {
                if (type == "front" && document?.front) {
                  await takePhoto("back");
                  setKycStep(4);
                } else {
                }
              }}
            >
              {language.KYC["Confirm_and_continue"]}
            </Button>
            <Button
              variant="outline"
              style={{}}
              className={"w-full"}
              onClick={() => takePhoto(type)}
            >
              {language.KYC["Retake_photo"]}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const KYC = () => {
  const { pageBackHandler, language, setHideNavHeaderBar, activeTab } =
    useAppContext();
  const [isVisible, setIsVisible] = useState(true);
  const [kycStep, setKycStep] = useState(0);
  const dialogRef = useRef<any>(null);
  const kycCountries: { value: string; label: string }[] = [
    { value: "IN", label: "India" },
    { value: "US", label: "United States" },
    { value: "GB", label: "United Kingdom" },
    { value: "CA", label: "Canada" },
    { value: "AU", label: "Australia" },
    { value: "DE", label: "Germany" },
    { value: "FR", label: "France" },
    { value: "SG", label: "Singapore" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "JP", label: "Japan" },
    { value: "IN", label: "India" },
    { value: "US", label: "United States" },
    { value: "GB", label: "United Kingdom" },
    { value: "CA", label: "Canada" },
    { value: "AU", label: "Australia" },
    { value: "DE", label: "Germany" },
    { value: "FR", label: "France" },
    { value: "SG", label: "Singapore" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "JP", label: "Japan" },
  ];
  const [countryInputSearch, setCountryInputSearch] = useState("");
  const [openCountryDrawer, setOpenCountryDrawer] = useState(false);
  const [countrySelected, setCountrySelected] = useState("India");
  const [document, setDocument] = useState({
    front: "",
    back: "",
  });
  const [photoRulesShown, setPhotoRulesShown] = useState(false);

  const takePhoto = async (type: string) => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64, // or Base64, DataUrl
        source: CameraSource.Camera, // opens native camera,
        direction: CameraDirection.Front,
      });
      const dataUri = `data:image/jpeg;base64,${image?.base64String}`;
      setDocument((prev: any) => ({ ...prev, [type]: dataUri }));
    } catch (err) {
      console.error("Camera error:", err);
    } finally {
    }
  };

  useEffect(() => {
    if (kycStep == 2) {
      setPhotoRulesShown(true);
    }
  }, [kycStep]);

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      {kycStep == 0 ? (
        <div className="flex flex-col py-4 px-4 gap-5 h-full">
          <X
            size={18}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                if (activeTab[activeTab?.length - 2] == "MyAccounts") {
                  setHideNavHeaderBar({
                    navBar: false,
                    header: true,
                  });
                } else {
                  setHideNavHeaderBar({
                    navBar: false,
                    header: false,
                  });
                }
                pageBackHandler();
              }, 300);
            }}
          />
          <div className="flex h-full grow flex-col gap-3 justify-between">
            <div className="flex flex-col">
              <p className="text-base font-bold text-center">
                {language.KYC["Verify_it's_you"]}
              </p>
              <p
                className="text-xs text-center"
                style={{ color: `var(--colorTextSecondary)` }}
              >
                {language.KYC["in_just_a_few_minutes"]}
              </p>
              <div className="flex flex-col gap-5 mt-2">
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">
                      {language.KYC["Upload_ID"]}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      {language.KYC["Share_a_photo_of_your_document"]}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">
                      {language.KYC["Upload_your_second_ID"]}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      {language.KYC["Share_a_photo_of_your_second_document"]}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">
                      {language.KYC["Selfie"]}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      {language.KYC["it_only_takes_a_minute"]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              className={"w-full"}
              onClick={() => setKycStep(1)}
            >
              {language.KYC["Continue"]}
            </Button>
          </div>
        </div>
      ) : kycStep == 1 ? (
        <div className="flex flex-col py-4 px-4 gap-5 h-full">
          <X size={18} onClick={() => setKycStep((prev: number) => prev - 1)} />
          <div className="flex h-full grow flex-col gap-3 justify-between">
            <div className="flex flex-col gap-3">
              <p className="text-base font-bold text-center">
                {language.KYC["Select_document_type_and_issuing_country"]}
              </p>

              <div className="flex flex-col gap-2 mt-2">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--colorTextSecondary)`,
                  }}
                >
                  {language.KYC["issuing_country"]}
                </p>
                <Card className="mx-0 py-2">
                  <CardContent
                    className="flex items-center justify-between"
                    onClick={() => setOpenCountryDrawer(true)}
                  >
                    <p className="text-sm font-bold flex items-center gap-2">
                      <Flag size={18} /> {countrySelected}
                    </p>
                    <ChevronRight
                      className="h-4 w-4"
                      style={{ color: "var(--colorTextSecondary)" }}
                    />
                  </CardContent>
                </Card>
                <p
                  className="text-xs"
                  style={{
                    color: `var(--colorTextSecondary)`,
                  }}
                >
                  {
                    language.KYC[
                      "do_not_accept_documents_issued_by_seleced_country."
                    ]
                  }
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--colorTextSecondary)`,
                  }}
                >
                  {language.KYC["Document_type"]}
                </p>
                <Card className="mx-0 py-2">
                  <CardContent className="flex items-center justify-between">
                    <p className="text-sm font-bold flex items-center gap-2">
                      <House size={18} />
                      Residence permit/Emirated ID
                    </p>
                    <RadioGroup defaultValue="proof" className={"w-fit"}>
                      <RadioGroupItem value={"proof"} />
                    </RadioGroup>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p
                className="text-xs text-center"
                style={{
                  color: `var(--colorTextSecondary)`,
                }}
              >
                {
                  language.KYC[
                    "Can't_find_your_document_type_or_country_Contact"
                  ]
                }{" "}
                <span style={{ color: `var(--colorPrimary)` }}>
                  {language.KYC["support"]}
                </span>
              </p>
              <Button
                variant="default"
                style={{
                  backgroundColor: `var(--colorPrimary)`,
                }}
                className={"w-full"}
                onClick={async () => {
                  if (photoRulesShown) {
                    await takePhoto("front");
                    setKycStep(3);
                  } else {
                    setKycStep(2);
                  }
                }}
              >
                {language.KYC["Continue"]}
              </Button>
            </div>
          </div>
        </div>
      ) : kycStep == 2 ? (
        <div className="flex flex-col py-4 px-4 gap-5 h-full">
          <X size={18} onClick={() => setKycStep((prev: number) => prev - 1)} />
          <div className="flex h-full grow flex-col gap-3 justify-between">
            <div className="flex flex-col">
              <p className="text-base font-bold text-center">
                {language.KYC["Take_a_photo_of_your_document"]}
              </p>
              <p
                className="text-xs text-center"
                style={{ color: `var(--colorTextSecondary)` }}
              >
                {
                  language.KYC[
                    "Make_sure_the_whole_document_is_clear_and_easy_to_read"
                  ]
                }
              </p>
              <div className="flex flex-col gap-3 mt-4">
                <Card className="">
                  <CardContent className="flex items-center gap-3">
                    <Focus size={50} />
                    <div className="flex flex-col">
                      <p className="text-green-500">{language.KYC["Do"]}</p>
                      <ul className="list-disc [&>li] ml-5">
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          {language.KYC["Capture_all_4_corners"]}
                        </li>
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          {language.KYC["Keep text and details visible"]}
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                <Card className="">
                  <CardContent className="flex items-center gap-3">
                    <Focus size={50} />
                    <div className="flex flex-col">
                      <p className="text-red-500">{language.KYC["Do_not"]}</p>
                      <ul className="list-disc [&>li] ml-5">
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          {language.KYC["Capture_only_section_of_the_document"]}
                        </li>
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          {language.KYC["Photograph_screenshots_or_copies"]}
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <Button
              variant="default"
              style={{
                backgroundColor: `var(--colorPrimary)`,
              }}
              className={"w-full"}
              onClick={async () => {
                await takePhoto("front");
                setKycStep(3);
              }}
            >
              {language.KYC["Take_photo"]}
            </Button>
          </div>
        </div>
      ) : kycStep == 3 ? (
        <KycDocumentPhoto
          document={document}
          setDocument={setDocument}
          takePhoto={takePhoto}
          type={"front"}
          setKycStep={setKycStep}
          photoRulesShown={photoRulesShown}
        />
      ) : (
        <KycDocumentPhoto
          document={document}
          setDocument={setDocument}
          takePhoto={takePhoto}
          type={"back"}
          setKycStep={setKycStep}
          photoRulesShown={photoRulesShown}
        />
      )}

      <Drawer
        open={openCountryDrawer}
        onOpenChange={(e) => {
          if (e == false) {
            setOpenCountryDrawer(e);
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
          <div className="flex flex-col gap-3 h-dvh overflow-hidden mt-3">
            <X
              size={18}
              onClick={() => {
                setOpenCountryDrawer(false);
              }}
            />
            <InputGroup
              style={{
                background: `var(--form-backgroundColor)`,
              }}
            >
              <InputGroupInput
                id="inline-start-input"
                placeholder="Search..."
                value={countryInputSearch}
                onChange={(e) => setCountryInputSearch(e.target.value)}
                style={{
                  background: `var(--form-backgroundColor)`,
                }}
              />
              <InputGroupAddon
                align="inline-start"
                style={{
                  background: `var(--form-backgroundColor)`,
                  height: "100%",
                }}
              >
                <SearchIcon className="text-muted-foreground h-full" />
              </InputGroupAddon>
            </InputGroup>
            <div className="flex-1 min-h-0 overflow-auto">
              <div className="flex flex-col gap-2">
                {(countryInputSearch
                  ? kycCountries.filter((country) =>
                      country?.label
                        ?.toLowerCase()
                        ?.includes(countryInputSearch?.toLowerCase()),
                    )
                  : kycCountries
                )?.map((country, index) => {
                  return (
                    <div key={index}>
                      <div
                        className="p-2"
                        onClick={() => {
                          setCountrySelected(country?.label);
                          setOpenCountryDrawer(false);
                        }}
                      >
                        <p>{country?.label}</p>
                      </div>
                      <Separator />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </AnimationView>
  );
};

export default KYC;
