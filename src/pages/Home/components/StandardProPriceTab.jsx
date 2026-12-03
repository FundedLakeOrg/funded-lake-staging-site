import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import TwoStepPriceCard from "./TwoStepPriceCard";
import PriceTableBtns from "../../../Components/PriceTableBtns";
import TwoStepsProCrad from "./TwoStepsProCrad";


function StandardProPriceTab() {
    return (
        <div>
            <Tabs>
                <TabList>
                    <Tab className="my-2 mx-2 lg:px-6 uppercase md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                      Standard
                    </Tab>
                    <Tab className="my-2 mx-2 lg:px-6 uppercase md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                      Pro
                    </Tab>
                </TabList>
                <TabPanel className="5K standard-price mt-12">
                    <Tabs>
                        <TabList>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $5K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $10K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $25K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $50K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full leading-4">
                                $100K
                                <br />
                                <span class="lg:text-[10px] text-[5px] text-[#fff608]">
                                    MOST POPULAR
                                </span>
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $250K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $400K
                            </Tab>
                        </TabList>
                        <TabPanel className="5K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$35" newAmount="$21" accountAmt="5K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=173" />
                        </TabPanel>
                        <TabPanel className="10K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$70" newAmount="$42" accountAmt="10K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=174" />
                        </TabPanel>
                        <TabPanel className="25K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$175" newAmount="$105" accountAmt="25K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=175" />
                        </TabPanel>
                        <TabPanel className="50K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$350" newAmount="$210" accountAmt="50K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=176" />
                        </TabPanel>
                        <TabPanel className="100K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$700" newAmount="$420" accountAmt="100K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=177" />
                        </TabPanel>
                        <TabPanel className="250K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$1,750" newAmount="$1,050" accountAmt="250K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=178" />
                        </TabPanel>
                        <TabPanel className="400K">
                            <TwoStepPriceCard />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$2,800" newAmount="$1,680" accountAmt="400K" getFundedLink="https://fundedlakedashboard.propaccount.com/en/challenges/purchase?planId=179" />
                        </TabPanel>
                    </Tabs>
                </TabPanel>
                <TabPanel className="10K pro-price mt-12">
                    <Tabs>
                        <TabList>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $5K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $10K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $25K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $50K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full leading-4">
                                $100K
                                <br />
                                <span class="lg:text-[10px] text-[5px] text-[#fff608]">
                                    MOST POPULAR
                                </span>
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $250K
                            </Tab>
                            <Tab className="my-2 mx-2 lg:px-6 md:px-2 md:py-3 px-4 hover:bg-[#032070] duration-200 hover:text-white rounded-full">
                                $400K
                            </Tab>
                        </TabList>
                        <TabPanel className="5K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$25" newAmount="$15" accountAmt="5K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=291" />
                        </TabPanel>
                        <TabPanel className="10K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$50" newAmount="$30" accountAmt="10K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=292" />
                        </TabPanel>
                        <TabPanel className="25K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$125" newAmount="$75" accountAmt="25K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=293" />
                        </TabPanel>
                        <TabPanel className="50K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$225" newAmount="$135" accountAmt="50K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=294" />
                        </TabPanel>
                        <TabPanel className="100K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$450" newAmount="$270" accountAmt="100K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=295" />
                        </TabPanel>
                        <TabPanel className="250K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$1,250" newAmount="$750" accountAmt="250K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=296" />
                        </TabPanel>
                        <TabPanel className="400K">
                            <TwoStepsProCrad />
                            <PriceTableBtns goalDiscount="40%" couponCode="WINTERGOLD26" oldAmount="$2,200" newAmount="$1,320" accountAmt="400K" getFundedLink="https://fundedlakedashboard.propaccount.com/challenges?planid=297" />
                        </TabPanel>
                    </Tabs>
                </TabPanel>
            </Tabs>
        </div>
    )
}

export default StandardProPriceTab