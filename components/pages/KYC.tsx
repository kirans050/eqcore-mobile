import {
  ChevronDown,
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
            Take a photo of your {type} document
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
              Make sure that all the information on the document is visible and
              easy to read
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
              Confirm and continue
            </Button>
            <Button
              variant="outline"
              style={{}}
              className={"w-full"}
              onClick={() => takePhoto(type)}
            >
              Retake photo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const KYC = () => {
  const { setActiveTab } = useAppContext();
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
    { value: "SG", label: "Singapore 1" },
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
                setActiveTab("home");
              }, 300);
            }}
          />
          <div className="flex h-full grow flex-col gap-3 justify-between">
            <div className="flex flex-col">
              <p className="text-base font-bold text-center">Verify it's you</p>
              <p
                className="text-xs text-center"
                style={{ color: `var(--colorTextSecondary)` }}
              >
                in just a few minutes
              </p>
              <div className="flex flex-col gap-5 mt-2">
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">Upload ID</p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      Share a photo of your document
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">Upload your second ID</p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      Share a photo of your second document
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-start">
                  <IdCard size={20} />
                  <div>
                    <p className="text-sm font-bold">Selfie</p>
                    <p
                      className="text-xs"
                      style={{ color: `var(--colorTextSecondary)` }}
                    >
                      it only takes a minute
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
              Continue
            </Button>
          </div>
        </div>
      ) : kycStep == 1 ? (
        <div className="flex flex-col py-4 px-4 gap-5 h-full">
          <X size={18} onClick={() => setKycStep((prev: number) => prev - 1)} />
          <div className="flex h-full grow flex-col gap-3 justify-between">
            <div className="flex flex-col gap-3">
              <p className="text-base font-bold text-center">
                Select document type and issuing country
              </p>

              <div className="flex flex-col gap-2 mt-2">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--colorTextSecondary)`,
                  }}
                >
                  issuing country
                </p>
                <Card className="mx-0 py-2">
                  <CardContent
                    className="flex items-center justify-between"
                    onClick={() => setOpenCountryDrawer(true)}
                  >
                    <p className="text-sm font-bold flex items-center gap-2">
                      <Flag size={18} /> {countrySelected}
                    </p>
                    <ChevronDown
                      className="h-4 w-4 -rotate-90"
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
                  Sorry we do not accept documents issued by the seleced
                  country.
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <p
                  className="text-sm"
                  style={{
                    color: `var(--colorTextSecondary)`,
                  }}
                >
                  Document type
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
                Can't find your document type or country? Contact{" "}
                <span style={{ color: `var(--colorPrimary)` }}>support</span>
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
                Continue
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
                Take a photo of your document
              </p>
              <p
                className="text-xs text-center"
                style={{ color: `var(--colorTextSecondary)` }}
              >
                Make sure the whole document is clear and easy to read.
              </p>
              <div className="flex flex-col gap-3 mt-4">
                <Card className="">
                  <CardContent className="flex items-center gap-3">
                    <Focus size={50} />
                    <div className="flex flex-col">
                      <p className="text-green-500">Do</p>
                      <ul className="list-disc [&>li] ml-5">
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          Capture all 4 corners
                        </li>
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          Keep text and details visible
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                <Card className="">
                  <CardContent className="flex items-center gap-3">
                    <Focus size={50} />
                    <div className="flex flex-col">
                      <p className="text-red-500">Do not</p>
                      <ul className="list-disc [&>li] ml-5">
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          Capture only section of the document
                        </li>
                        <li
                          className="text-xs"
                          style={{
                            color: `var(--colorTextSecondary)`,
                          }}
                        >
                          Photograph screenshots or copies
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
              Take photo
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
            <InputGroup>
              <InputGroupInput
                id="inline-start-input"
                placeholder="Search..."
                value={countryInputSearch}
                onChange={(e) => setCountryInputSearch(e.target.value)}
              />
              <InputGroupAddon align="inline-start">
                <SearchIcon className="text-muted-foreground" />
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
