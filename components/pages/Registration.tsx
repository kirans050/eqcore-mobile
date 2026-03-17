import { useAppContext } from "@/lib/AppContext";
import { useEffect, useRef, useState } from "react";
import PhoneVerification from "../Registration/PhoneVerification";
import OtpVerification from "../Registration/OtpVerification";

const Registration = () => {
  const items = [
    { label: "Dubai", value: "dubai" },
    { label: "India", value: "india" },
    { label: "China", value: "china" },
    { label: "Russia", value: "russia" },
  ];

  const { setActiveTab } = useAppContext();
  const [countrySelected, setCountrySelected] = useState<string | null>(null);
  const [registrationStep, setRegistrationStep] = useState("phone");
  const [timeLeft, setTimeLeft] = useState(5);
  const intervalRef = useRef<any>(null);
  const [optValue, setOptValue] = useState<any>("");
  const [showVerifyLaterBtn, setShowVerifyLaterBtn] = useState(false);
  const [disableOtpContinueBtn, setDisableOtpContinueBtn] = useState(true);
  const [disablePhoneContinueBtn, setDisablePhoneContinueBtn] = useState(true);
  const [otpValueWrong, setOtpValueWrong] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const startTimer = () => {
    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setShowVerifyLaterBtn(true);
    // Reset to 30 seconds and start new countdown
    setTimeLeft(30);

    // Start new interval
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
  };

  // Start timer only once on mount
  useEffect(() => {
    setTimeLeft(5);
    if (registrationStep == "otp") {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [registrationStep]); // Empty dependency array - runs once

  useEffect(() => {
    if (optValue.length >= 6 && !otpValueWrong) {
      setDisableOtpContinueBtn(false);
    } else {
      setDisableOtpContinueBtn(true);
    }
  }, [optValue, otpValueWrong]);

  useEffect(() => {
    if (phoneNumber.length >= 1 && countrySelected) {
      setDisablePhoneContinueBtn(false);
    } else {
      setDisablePhoneContinueBtn(true);
    }
  }, [phoneNumber]);

  useEffect(() => {
    console.log("registrationStep", registrationStep);
  }, [registrationStep]);

  return (
    <>
      {registrationStep == "phone" ? (
        <PhoneVerification
          items={items}
          setActiveTab={setActiveTab}
          setRegistrationStep={setRegistrationStep}
          setCountrySelected={setCountrySelected}
          countrySelected={countrySelected}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          disablePhoneContinueBtn={disablePhoneContinueBtn}
          showVerifyLaterBtn={showVerifyLaterBtn}
        />
      ) : (
        <OtpVerification
          setActiveTab={setActiveTab}
          setRegistrationStep={setRegistrationStep}
          showVerifyLaterBtn={showVerifyLaterBtn}
          optValue={optValue}
          setOptValue={setOptValue}
          timeLeft={timeLeft}
          disableOtpContinueBtn={disableOtpContinueBtn}
          startTimer={startTimer}
        />
      )}
    </>
  );
};

export default Registration;
