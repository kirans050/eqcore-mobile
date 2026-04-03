import {
  ArrowLeft,
  Flag,
  Globe,
  ListFilter,
  SearchIcon,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { useAppContext } from "@/lib/AppContext";
import AnimationView from "../common/AnimationView";

const RegionComponent = ({ checkBoxChange, countriesList, text }: any) => {
  if (countriesList?.length == 0) {
    return <></>;
  }
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px]">{text}</p>
      <div className="flex flex-col gap-2">
        {countriesList?.map((item: any, index: any) => {
          return (
            <Card className="py-3" key={index}>
              <CardContent className="px-4 flex justify-between">
                <div className="flex items-center gap-2">
                  <Flag size={15} />
                  <p className="font-bold text-xs">{item?.label}</p>
                </div>
                <Checkbox
                  checked={item?.checked}
                  onCheckedChange={(e) => checkBoxChange(e, item?.label, index)}
                />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const EconomicCalender = () => {
  const { pageBackHandler, language, setHideNavHeaderBar } = useAppContext();
  const [isVisible, setIsVisible] = useState(true);
  const [openFilters, setOpenFilters] = useState(false);
  const [filterTab, setFilterTab] = useState("Region");
  const advancedFilter = useMemo(() => {
    return [
      language.EconomicCalender["Impact"],
      language.EconomicCalender["Region"],
    ];
  }, [language]);
  const [impactFilters, setImpactFilters] = useState([
    {
      label: "All",
      checked: true,
    },
    {
      label: "Low",
      checked: true,
    },
    {
      label: "Medium",
      checked: true,
    },
    {
      label: "High",
      checked: true,
    },
    {
      label: "None",
      checked: true,
    },
  ]);
  const [impactFilterChanged, setImpactFilterChanged] = useState(false);
  const [regionFiltersChanged, setRegionFiltersChanged] = useState(false);
  const [countryInputSearch, setCountryInputSearch] = useState("");
  const [popularCountriesList, setPopularCountriesList] = useState<
    { label: string; checked: boolean }[]
  >([
    { label: "India", checked: true },
    { label: "United States", checked: true },
    { label: "United Kingdom", checked: true },
    { label: "Canada", checked: true },
    { label: "Australia", checked: true },
    { label: "Germany", checked: true },
  ]);
  const [otherCountriesList, setOtherCountriesList] = useState<
    { label: string; checked: boolean }[]
  >([
    { label: "France", checked: false },
    { label: "Singapore", checked: false },
    { label: "United Arab Emirates", checked: false },
    { label: "Japan", checked: false },
    { label: "India 1", checked: false },
    { label: "India 2", checked: false },
    { label: "India 3", checked: false },
    { label: "United States 1", checked: false },
    { label: "United Kingdom 1", checked: false },
    { label: "Canada 1", checked: false },
    { label: "Australia 1", checked: false },
    { label: "Germany 1", checked: false },
    { label: "France 1", checked: false },
    { label: "Singapore 1", checked: false },
    { label: "United Arab Emirates 1", checked: false },
    { label: "Japan 1", checked: false },
  ]);
  const [defaultRegionFilters, setDefaultRegionFilters] = useState({
    India: true,
    "United States": true,
    "United Kingdom": true,
    Canada: true,
    Australia: true,
    Germany: true,
  });
  const [otherRegionFilters, setOtherRegionFilters] = useState({
    France: false,
    Singapore: false,
    "United Arab Emirates": false,
    Japan: false,
    "India 1": false,
    "India 2": false,
    "India 3": false,
    "United States 1": false,
    "United Kingdom 1": false,
    "Canada 1": false,
    "Australia 1": false,
    "Germany 1": false,
    "France 1": false,
    "Singapore 1": false,
    "United Arab Emirates 1": false,
    "Japan 1": false,
  });
  const [allRegionSelected, setAllRegionSelected] = useState(false);

  const [searchedCountryList, setSearchedCountryList] = useState<any>({
    popular: [],
    other: [],
    show: false,
  });

  const impactCheckBoxChange = (e: any, type: string) => {
    if (type == "All") {
      setImpactFilters((prev: any) =>
        prev.map((item: any) => ({ ...item, checked: e })),
      );
      setImpactFilterChanged(!e);
    } else {
      let filtersChanged = false;
      setImpactFilters((prev: any) =>
        prev.map((item: any) => {
          if (item?.label == type) {
            if (e == false) {
              filtersChanged = true;
            }
            return { ...item, checked: e };
          }
          if (item?.checked == false) {
            filtersChanged = true;
          }
          return item;
        }),
      );
      setImpactFilterChanged(filtersChanged);
    }
  };

  const regionCheckBoxChange = (e: any, label: string, index: any) => {
    let defaultObj: any = { ...defaultRegionFilters };
    let otherRegionObj: any = { ...otherRegionFilters };
    let defaultFilterChanged = false;
    let otherRegionFilterChanged = false;
    setDefaultRegionFilters((prev: any) => {
      if (prev[label] == undefined) {
        return prev;
      } else {
        prev[label] = e;
        Object.keys(prev).map((item: any) => {
          if (!prev[item]) {
            defaultFilterChanged = true;
          }
        });
        return prev;
      }
    });
    setOtherRegionFilters((prev: any) => {
      if (prev[label] == undefined) {
        return prev;
      } else {
        prev[label] = e;
        Object.keys(prev).map((item: any) => {
          if (prev[item]) {
            otherRegionFilterChanged = true;
          }
        });
        return prev;
      }
    });
    setPopularCountriesList((prev: any) =>
      prev.map((item: any) => {
        if (item?.label == label) {
          if (e == false) {
            defaultFilterChanged = true;
          } else {
            defaultFilterChanged = false;
          }
          return { ...item, checked: e };
        }
        if (defaultObj[item?.label] != undefined && !item?.checked) {
          defaultFilterChanged = true;
        }
        return item;
      }),
    );
    setOtherCountriesList((prev: any) =>
      prev.map((item: any) => {
        if (item?.label == label) {
          if (e == true) {
            otherRegionFilterChanged = true;
          } else {
            otherRegionFilterChanged = false;
          }
          return { ...item, checked: e };
        }
        if (otherRegionObj[item?.label] != undefined && item?.checked) {
          otherRegionFilterChanged = true;
        }
        return item;
      }),
    );

    if (searchedCountryList?.show) {
      let popular: any = [...searchedCountryList?.popular];
      let other: any = searchedCountryList?.other;
      if (popular[index]?.label == label) {
        popular[index].checked = e;

        setSearchedCountryList({
          ...searchedCountryList,
          popular: [...popular],
        });
      } else if (other[index]?.label == label) {
        other[index].checked = e;
        setSearchedCountryList({ ...searchedCountryList, other: [...other] });
      }
    }
    setRegionFiltersChanged(defaultFilterChanged || otherRegionFilterChanged);
  };

  const resetRegionFilter = () => {
    let defaultObj: any = { ...defaultRegionFilters };
    let otherRegionObj: any = { ...otherRegionFilters };
    setDefaultRegionFilters((prev: any) => {
      let newObj: any = {};
      Object.keys(prev)?.forEach((item) => {
        newObj[item] = true;
      });
      return { ...newObj };
    });
    setOtherRegionFilters((prev: any) => {
      let newObj: any = {};
      Object.keys(prev)?.forEach((item) => {
        newObj[item] = false;
      });
      return { ...newObj };
    });
    setPopularCountriesList((prev: any) =>
      prev?.map((item: any) => {
        if (defaultObj[item?.label] != undefined) {
          return { ...item, checked: true };
        }
      }),
    );
    setOtherCountriesList((prev: any) =>
      prev?.map((item: any) => {
        if (otherRegionObj[item?.label] != undefined) {
          return { ...item, checked: false };
        }
      }),
    );
    setSearchedCountryList((prev: any) => {
      let popular = [...prev.popular];
      let other = [...prev.other];
      popular = popular?.map((item: any) => ({ ...item, checked: true }));
      other = other?.map((item: any) => ({ ...item, checked: false }));
      return {
        ...prev,
        popular,
        other,
      };
    });
    // setSearchedCountryList((prev: any) => {
    //   let popular = [...prev.popular];
    //   let other = [...prev.other];
    //   popular = popular?.map((item: any) => ({ ...item, checked: false }));
    //   other = other?.map((item: any) => ({ ...item, checked: false }));
    //   return {
    //     ...prev,
    //     popular,
    //     other,
    //   };
    // });
    setAllRegionSelected(false);
    setRegionFiltersChanged(false);
  };

  const countrySearchHandler = (e: any) => {
    let value = e.target.value;
    setCountryInputSearch(value);
    if (value == "") {
      setSearchedCountryList({
        popular: [],
        other: [],
        show: false,
      });
    } else {
      let popular = popularCountriesList.filter((item) => {
        if (item?.label?.toLowerCase()?.includes(value?.toLowerCase()))
          return true;
        return false;
      });
      let other = otherCountriesList.filter((item) => {
        if (item?.label?.toLowerCase()?.includes(value?.toLowerCase()))
          return true;
        return false;
      });
      setSearchedCountryList({
        popular: popular,
        other: other,
        show: true,
      });
    }
  };

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div className="flex flex-col px-4 py-4 gap-3">
        <div className="flex items-center justify-between">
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
          <p className="text-xs font-bold">
            {language.EconomicCalender["Economic_calender"]}
          </p>
          <ListFilter size={18} onClick={() => setOpenFilters(true)} />
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xs">March</p>
        </div>

        <Drawer
          open={openFilters}
          onOpenChange={(e) => {
            if (e == false) {
              setOpenFilters(e);
            }
          }}
        >
          <DrawerContent
            style={{
              backgroundColor: "var(--colorBackground)",
            }}
          >
            <DrawerHeader className="hidden">
              <DrawerTitle></DrawerTitle>
            </DrawerHeader>
            <div className="flex flex-col gap-3 overflow-hidden w-full  px-3 py-4">
              <div className="flex justify-center relative">
                <p className="font-bold text-sm">
                  {language.EconomicCalender["Advanced_filter"]}
                </p>
                <X
                  size={18}
                  className="absolute top-0 right-0"
                  onClick={() => setOpenFilters(false)}
                />
              </div>
              <Tabs value={filterTab} onValueChange={setFilterTab}>
                <TabsList
                  className="w-full"
                  style={{
                    background: `var(--form-backgroundColor)`,
                  }}
                >
                  {advancedFilter.map((region) => (
                    <TabsTrigger key={region} value={region} className="flex-1">
                      {region}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              <div>
                {filterTab == "Impact" ? (
                  <div>
                    <div className="flex flex-col gap-2">
                      {impactFilters?.map((item, index) => {
                        return (
                          <Card className="py-3" key={index}>
                            <CardContent className="px-4 flex justify-between">
                              <p className="font-bold text-xs">{item?.label}</p>
                              <Checkbox
                                checked={item?.checked}
                                onCheckedChange={(e) =>
                                  impactCheckBoxChange(e, item?.label)
                                }
                              />
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                    <div className="flex justify-between gap-2 mt-3 pr-2">
                      <Button
                        variant="outline"
                        className={"w-1/2"}
                        disabled={!impactFilterChanged}
                        onClick={() => impactCheckBoxChange(true, "All")}
                      >
                        {language.EconomicCalender["Reset_filters"]}
                      </Button>
                      <Button
                        variant="default"
                        className={"w-1/2"}
                        style={{
                          backgroundColor: `var(--colorPrimary)`,
                        }}
                      >
                        {language.EconomicCalender["Apply"]}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div
                      className="flex flex-col gap-5 px-2 pt-2"
                      style={{
                        height: "50vh",
                        overflow: "auto",
                        overflowX: "hidden",
                      }}
                    >
                      <InputGroup>
                        <InputGroupInput
                          placeholder="Search by keywords"
                          value={countryInputSearch}
                          onChange={countrySearchHandler}
                          style={{
                            background: `var(--form-backgroundColor)`,
                          }}
                          className="text-xs"
                        />
                        <InputGroupAddon
                          align="inline-start"
                          style={{
                            background: `var(--form-backgroundColor)`,
                          }}
                        >
                          <SearchIcon className="text-muted-foreground" />
                        </InputGroupAddon>
                      </InputGroup>
                      {!searchedCountryList?.show && (
                        <div className="flex justify-between">
                          <div className="flex items-center gap-2">
                            <Globe size={15} />
                            <p className="font-bold text-xs">
                              {language.EconomicCalender["All"]}
                            </p>
                          </div>
                          <Checkbox
                            checked={allRegionSelected}
                            onCheckedChange={(e) => {
                              setPopularCountriesList((prev: any) =>
                                prev?.map((item: any) => {
                                  return { ...item, checked: e };
                                }),
                              );
                              setOtherCountriesList((prev: any) =>
                                prev?.map((item: any) => {
                                  return { ...item, checked: e };
                                }),
                              );
                              setRegionFiltersChanged(true);
                              setAllRegionSelected(e);
                            }}
                            className={"mr-3"}
                          />
                        </div>
                      )}

                      <RegionComponent
                        text={
                          searchedCountryList?.show
                            ? searchedCountryList?.popular?.length &&
                              searchedCountryList?.other?.length
                              ? language.EconomicCalender["Popular_choices"]
                              : ""
                            : language.EconomicCalender["Popular_choices"]
                        }
                        checkBoxChange={regionCheckBoxChange}
                        countriesList={
                          searchedCountryList?.show
                            ? searchedCountryList?.popular
                            : popularCountriesList
                        }
                      />
                      <RegionComponent
                        text={
                          searchedCountryList?.show
                            ? searchedCountryList?.popular?.length &&
                              searchedCountryList?.other?.length
                              ? language.EconomicCalender["Other_regions"]
                              : ""
                            : language.EconomicCalender["Other_regions"]
                        }
                        checkBoxChange={regionCheckBoxChange}
                        countriesList={
                          searchedCountryList?.show
                            ? searchedCountryList?.other
                            : otherCountriesList
                        }
                      />
                    </div>

                    <div className="flex justify-between gap-2 mt-3 pr-2">
                      <Button
                        variant="outline"
                        className={"w-1/2"}
                        disabled={!regionFiltersChanged}
                        onClick={resetRegionFilter}
                      >
                        {language.EconomicCalender["Reset_filters"]}
                      </Button>
                      <Button
                        variant="default"
                        className={"w-1/2"}
                        style={{
                          backgroundColor: `var(--colorPrimary)`,
                        }}
                      >
                        {language.EconomicCalender["Apply"]}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </AnimationView>
  );
};

export default EconomicCalender;
