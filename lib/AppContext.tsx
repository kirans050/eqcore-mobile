"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { useTheme, ThemeMode, ThemeColors } from "@/lib/useTheme";
import en from "@/messages/en.json";

interface AppContextValue {
  // Theme
  mode: ThemeMode;
  themeColors: ThemeColors;
  toggleTheme: () => void;
  // Header scroll state
  headerCollapsed: boolean;
  setHeaderCollapsed: (v: boolean) => void;
  // Scroll container ref — attach to <main> so header can detect scroll
  scrollRef: React.RefObject<HTMLDivElement | null>;
  activeTab: any;
  setActiveTab: (tab: any) => void;
  openSidebar: boolean;
  setOpenSidebar: (tab: boolean) => void;
  language: any;
  setLanguage: (tab: boolean) => void;
  accountsList: any;
  setAccountsList: (tab: any) => void;
  accountTab: string;
  setAccountTab: (tab: any) => void;
  accountSelected: 0;
  setAccountSelected: (tab: any) => void;
  KycVerified: boolean;
  setKycVerified: (tab: any) => void;
  openAccountModal: boolean;
  setOpenAccountModal: (tab: any) => void;
  selectedAccount: any;
  setSelectedAccount: (tab: any) => void;
  pageBackHandler: () => void;
  pageNextHandler: (page: string) => void;
  hideNavHeaderBar: any;
  setHideNavHeaderBar: (val: any) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { mode, themeColors, toggleTheme } = useTheme();
  const [headerCollapsed, setHeaderCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<any>(["TradingAnalytics"]);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [language, setLanguage] = useState<any>({
    ...en,
  });
  const [accountsList, setAccountsList] = useState<any>({
    Live: [
      {
        name: "Account 1",
        type: "CFD",
        login: 5006040,
        balance: 0,
        equity: 0,
        pl: 0,
        margin: 0,
        free_margin: 0,
      },
    ],
    Demo: [
      {
        name: "Account 1",
        type: "CFD",
        login: 5007038,
        balance: 1051.71,
        equity: 1059.16,
        pl: 59.54,
        margin: 7.45,
        free_margin: 14215.68,
      },
      {
        name: "Account 2",
        type: "CFD",
        login: 5007039,
        balance: 1351.71,
        equity: 1269.16,
        pl: -39.74,
        margin: 8.45,
        free_margin: 10215.68,
      },
    ],
  });
  const [accountTab, setAccountTab] = useState<string>("Demo");
  const [accountSelected, setAccountSelected] = useState<any>(5007038);
  const [KycVerified, setKycVerified] = useState(false);
  const [openAccountModal, setOpenAccountModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>({});
  const [hideNavHeaderBar, setHideNavHeaderBar] = useState({
    navBar: true,
    header: true,
  });

  const pageBackHandler = useCallback(() => {
    setActiveTab((value: any) => {
      let arr = [...value];
      arr.pop();
      if (arr?.length == 0) {
        return ["home"];
      }
      return [...arr];
    });
  }, [setAccountTab]);

  const pageNextHandler = useCallback(
    (page: string) => {
      setActiveTab((value: any) => {
        return [...value, page];
      });
    },
    [setActiveTab],
  );

  useEffect(() => {
    let arr = accountsList[accountTab] || [];
    let acc = arr?.find((item: any) => item?.login == accountSelected) || {};
    if (Object?.keys(acc)?.length) {
      setSelectedAccount(acc);
    }
  }, [accountSelected, accountsList, accountTab]);

  return (
    <AppContext.Provider
      value={{
        mode,
        themeColors,
        toggleTheme,
        headerCollapsed,
        setHeaderCollapsed,
        scrollRef,
        activeTab,
        setActiveTab,
        openSidebar,
        setOpenSidebar,
        language,
        setLanguage,
        accountsList,
        setAccountsList,
        accountTab,
        setAccountTab,
        accountSelected,
        setAccountSelected,
        KycVerified,
        setKycVerified,
        openAccountModal,
        setOpenAccountModal,
        selectedAccount,
        setSelectedAccount,
        pageBackHandler,
        pageNextHandler,
        hideNavHeaderBar,
        setHideNavHeaderBar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
